import type { MetadataRoute } from "next"
import { SECTION_PAGES, SITE_URL } from "@/lib/seo"
import { PROJECT_PAGES } from "@/lib/projects"
import { POSTS } from "@/lib/posts"

export default function sitemap(): MetadataRoute.Sitemap {
  // Static date so crawlers only see a change when content actually changes. Update when you edit pages.
  const now = new Date("2026-11-28")
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...SECTION_PAGES.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...PROJECT_PAGES.map((project) => ({
      url: `${SITE_URL}/${project.section}/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
