import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { pageMeta } from "@/lib/page-meta"
import { getPost, getPosts } from "@/lib/blog"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return pageMeta(`/blog/${post.slug}`, post.title, post.summary || post.title)
}

/** One blog post. The body comes from the Markdown file in content/blog. */
export default async function BlogPost({ params }: Params) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  return (
    <main>
      <section className="lx-hero">
        <div className="lx-wrap bg-narrow">
          <p className="lx-eyebrow" data-rise="0">
            <Link href="/blog" className="bg-crumb">Blog</Link>
            <span className="bg-sep" aria-hidden>·</span>
            <time dateTime={post.date}>{post.dateLabel}</time>
            {post.draft ? " · Draft" : ""}
          </p>
          <h1 className="lx-display lx-h1 bg-title" data-rise="1">{post.title}</h1>
          <p className="bg-byline" data-rise="2">By {post.author}</p>
        </div>
      </section>

      <article className="lx-wrap bg-narrow bg-article">
        <div className="bg-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        <Link className="bg-back" href="/blog">
          <span className="lx-arrow" aria-hidden>←</span> All posts
        </Link>
      </article>
    </main>
  )
}
