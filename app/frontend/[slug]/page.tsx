import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, Check } from "lucide-react"
import JsonLd from "@/components/json-ld"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, projectJsonLd } from "@/lib/seo"
import { PROJECT_PAGES, getProject } from "@/lib/projects"

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECT_PAGES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  const path = `/frontend/${project.slug}`
  return {
    title: { absolute: `${project.metaTitle} | ${SITE_NAME}` },
    description: project.metaDescription,
    keywords: project.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_NAME,
      title: `${project.metaTitle} | ${SITE_NAME}`,
      description: project.metaDescription,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.metaTitle} | ${SITE_NAME}`,
      description: project.metaDescription,
      images: [project.image || DEFAULT_OG_IMAGE],
    },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const related = project.related.map((s) => getProject(s)).filter(Boolean)

  const facts: { label: string; value: string }[] = [
    { label: "My role", value: project.role },
    { label: "Project type", value: project.projectType },
    ...(project.timeline ? [{ label: "How long", value: project.timeline }] : []),
    { label: "Built with", value: project.stack.join(", ") },
  ]

  return (
    <article className="relative min-h-screen bg-black text-white">
      <JsonLd data={projectJsonLd(project)} />

      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,_rgba(255,255,255,0.05)_1px,_transparent_1px),_linear-gradient(to_bottom,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_theme(colors.blue.500/25)_0,_transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-32">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/frontend" className="hover:text-white">Web Development</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-gray-200">{project.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="mb-12">
          <p className="mb-4 inline-block rounded-full bg-white/10 px-3 py-1 text-sm text-gray-200">
            {project.projectType}
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight md:text-5xl">{project.h1}</h1>
          <p className="max-w-3xl text-lg text-gray-300 md:text-xl">{project.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200"
            >
              {project.liveLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border-2 border-white px-6 py-3 font-medium transition hover:bg-white/10"
            >
              Hire me for a project like this
            </Link>
          </div>
        </header>

        {/* Screenshot */}
        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-xl border border-white/10">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover"
          />
        </div>

        {/* Quick facts */}
        <section aria-labelledby="facts" className="mb-16">
          <h2 id="facts" className="sr-only">Project facts</h2>
          <dl className="grid gap-4 rounded-xl border border-white/10 bg-white/5 p-6 md:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm uppercase tracking-wide text-gray-400">{f.label}</dt>
                <dd className="mt-1 text-gray-100">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* What I did */}
        <section aria-labelledby="what-i-did" className="mb-16">
          <h2 id="what-i-did" className="mb-8 text-2xl font-bold md:text-3xl">What I did for {project.name}</h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {project.whatIDid.map((item) => (
              <li key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-2 flex items-start gap-2 text-lg font-semibold">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  {item.title}
                </h3>
                <p className="text-gray-300">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services and how long */}
        <section aria-labelledby="services" className="mb-16">
          <h2 id="services" className="mb-3 text-2xl font-bold md:text-3xl">Services I offer for projects like this</h2>
          <p className="mb-8 max-w-3xl text-gray-300">
            Here is what I can do for you and how long I have been doing it.
          </p>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left">
              <caption className="sr-only">Services and years of experience</caption>
              <thead className="bg-white/10 text-sm uppercase tracking-wide text-gray-300">
                <tr>
                  <th scope="col" className="px-6 py-3">Service</th>
                  <th scope="col" className="px-6 py-3">Experience</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {project.services.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" className="px-6 py-4 font-medium text-gray-100">{s.name}</th>
                    <td className="px-6 py-4 text-gray-300">{s.experience}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Search intent block */}
        <section aria-labelledby="looking-for" className="mb-16 rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 p-8">
          <h2 id="looking-for" className="mb-4 text-2xl font-bold md:text-3xl">{project.lookingFor.heading}</h2>
          <p className="mb-6 max-w-3xl text-gray-200">{project.lookingFor.body}</p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200"
          >
            Tell me about your project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        {/* FAQs */}
        <section aria-labelledby="faqs" className="mb-16">
          <h2 id="faqs" className="mb-8 text-2xl font-bold md:text-3xl">Frequently asked questions</h2>
          <div className="space-y-3">
            {project.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-white/10 bg-white/5 p-5 open:bg-white/10">
                <summary className="cursor-pointer list-none text-lg font-medium marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="mt-1 text-gray-400 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-gray-300">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related */}
        <section aria-labelledby="more-work">
          <h2 id="more-work" className="mb-6 text-2xl font-bold md:text-3xl">More web development work</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r!.slug}>
                <Link
                  href={`/frontend/${r!.slug}`}
                  className="block h-full rounded-xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
                >
                  <span className="block text-sm text-gray-400">{r!.projectType}</span>
                  <span className="mt-1 block text-lg font-semibold">{r!.name}</span>
                  <span className="mt-2 block text-sm text-gray-300">{r!.role}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-gray-300">
            See every project on the <Link href="/frontend" className="underline hover:text-white">web development page</Link>, or
            browse my <Link href="/e-commerce" className="underline hover:text-white">e-commerce</Link> and{" "}
            <Link href="/marketing" className="underline hover:text-white">digital marketing</Link> work.
          </p>
        </section>
      </div>
    </article>
  )
}
