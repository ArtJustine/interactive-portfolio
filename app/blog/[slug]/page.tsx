import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import JsonLd from "@/components/json-ld"
import PostBody from "@/components/post-body"
import { POSTS, getPost, formatDate } from "@/lib/posts"
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const image = post.cover ?? DEFAULT_OG_IMAGE
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", url: `/blog/${post.slug}`, title: post.title, description: post.description, images: [image] },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [image] },
  }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return (
    <article className="min-h-screen bg-black px-6 pb-24 pt-32 text-white md:pt-40">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
          image: `${SITE_URL}${post.cover ?? DEFAULT_OG_IMAGE}`,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
        }}
      />
      <div className="mx-auto max-w-2xl">
        <Link href="/blog" className="text-sm text-gray-400 hover:text-white">
          Back to blog
        </Link>
        <h1 className="mt-6 text-3xl font-bold md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-gray-500">
          {SITE_NAME} · {formatDate(post.date)}
        </p>
        {post.cover && <Image src={post.cover} alt="" width={1400} height={788} priority className="mt-8 aspect-video w-full rounded-2xl object-cover" />}
        <div className="mt-10">
          <PostBody body={post.body} />
        </div>
      </div>
    </article>
  )
}
