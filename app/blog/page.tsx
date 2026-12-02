import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/lib/page-meta"
import { getPosts } from "@/lib/blog"

export const metadata: Metadata = pageMeta("/blog", "Blog", "Short notes on company memory, from the people building LongStrider.")

/** The blog: every published post, newest first. Posts live in content/blog. */
export default function BlogIndex() {
  const posts = getPosts()
  return (
    <main>
      <section className="lx-hero">
        <div className="lx-wrap bg-narrow">
          <p className="lx-eyebrow" data-rise="0">Blog</p>
          <h1 className="lx-display lx-h1" data-rise="1">
            Notes from the people <em>building it</em>.
          </h1>
          <p className="lx-lead" data-rise="2">Short notes on company memory: what we are building, what we are learning, and why.</p>
        </div>
      </section>

      <section className="bg-body">
        <div className="lx-wrap bg-narrow">
          {posts.length === 0 ? (
            <p className="bg-empty">The first post is on its way.</p>
          ) : (
            <ol className="bg-list">
              {posts.map((p) => (
                <li key={p.slug} className="bg-item" data-reveal>
                  <p className="bg-date">
                    <time dateTime={p.date}>{p.dateLabel}</time>
                    {p.draft ? " · Draft" : ""}
                  </p>
                  <h2 className="lx-display bg-h2">
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                  </h2>
                  {p.summary ? <p className="bg-summary">{p.summary}</p> : null}
                  <Link className="bg-more" href={`/blog/${p.slug}`}>
                    Read the post <span className="lx-arrow" aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </main>
  )
}
