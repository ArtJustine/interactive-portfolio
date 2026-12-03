export interface Post {
  slug: string
  title: string
  description: string
  /** YYYY-MM-DD */
  date: string
  /** Path under /public, e.g. /blog/my-post.jpg */
  cover?: string
  /** Blank line between blocks. Supports ## , ### , - lists, 1. lists, > quote, **bold**, [text](url) */
  body: string
}

// Newest first.
export const POSTS: Post[] = []

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
