import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProjectCaseStudy from "@/components/project-case-study"
import { projectMetadata } from "@/lib/seo"
import { PROJECT_PAGES, getProject } from "@/lib/projects"

const SECTION = "e-commerce" as const

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECT_PAGES.filter((p) => p.section === SECTION).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug, SECTION)
  return project ? projectMetadata(project) : {}
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug, SECTION)
  if (!project) notFound()
  return <ProjectCaseStudy project={project} />
}
