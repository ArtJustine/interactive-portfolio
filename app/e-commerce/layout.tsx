import type React from "react"
import { SECTION_PAGES, sectionMetadata } from "@/lib/seo"

const page = SECTION_PAGES.find((p) => p.path === "/e-commerce")!

export const metadata = sectionMetadata(page)

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
