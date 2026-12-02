import { readdirSync, readFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { marked } from "marked"

/**
 * Blog posts are plain text files in content/blog, one file per post.
 * The file name is the web address: content/blog/why-memory.md → /blog/why-memory.
 * The lines between the two `---` marks at the top are the post's details.
 * Everything under them is the post, written in Markdown.
 * content/blog/README.md explains it for whoever writes posts.
 */

export type Post = {
  slug: string
  title: string
  date: string
  dateLabel: string
  author: string
  summary: string
  draft: boolean
  html: string
}

const DIR = join(process.cwd(), "content", "blog")
const SKIP = new Set(["README.md"])

function parseFront(raw: string): { front: Record<string, string>; body: string } {
  const front: Record<string, string> = {}
  if (!raw.startsWith("---")) return { front, body: raw }
  const end = raw.indexOf("\n---", 3)
  if (end === -1) return { front, body: raw }
  for (const line of raw.slice(3, end).split("\n")) {
    const i = line.indexOf(":")
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    const value = line.slice(i + 1).trim().replace(/^["']|["']$/g, "")
    if (key) front[key] = value
  }
  return { front, body: raw.slice(end + 4).replace(/^\n+/, "") }
}

function dateLabel(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
}

function readPost(file: string): Post {
  const raw = readFileSync(join(DIR, file), "utf8")
  const { front, body } = parseFront(raw)
  const slug = file.replace(/\.md$/, "")
  return {
    slug,
    title: front.title || slug,
    date: front.date || "",
    dateLabel: dateLabel(front.date || ""),
    author: front.author || "LongStrider",
    summary: front.summary || "",
    draft: front.draft === "true",
    html: marked.parse(body, { gfm: true, async: false }) as string,
  }
}

/** Published posts, newest first. Drafts show only on a dev machine. */
export function getPosts(): Post[] {
  if (!existsSync(DIR)) return []
  const showDrafts = process.env.NODE_ENV === "development"
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !SKIP.has(f))
    .map(readPost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug)
}
