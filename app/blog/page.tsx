import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import PageHeader from "@/components/page-header"
import { POSTS, formatDate } from "@/lib/posts"
import { SECTION_PAGES, sectionMetadata } from "@/lib/seo"

const page = SECTION_PAGES.find((p) => p.path === "/blog")!

export const metadata: Metadata = sectionMetadata(page)

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <PageHeader title="Blog" subtitle="Plain advice on websites, SEO and content for small businesses." />
      <section className="mx-auto max-w-5xl px-6 pb-24">
        {POSTS.length === 0 ? (
          <p className="text-center text-gray-400">The first posts are on the way.</p>
        ) : (
          <ul className="grid gap-8 md:grid-cols-2">
            {POSTS.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-2xl border border-white/10 hover:border-white/30">
                  {post.cover && (
                    <Image src={post.cover} alt="" width={1400} height={788} className="aspect-video w-full object-cover" />
                  )}
                  <div className="p-6">
                    <p className="text-sm text-gray-500">{formatDate(post.date)}</p>
                    <h2 className="mt-2 text-2xl font-bold group-hover:text-pink-400">{post.title}</h2>
                    <p className="mt-3 text-gray-400">{post.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
