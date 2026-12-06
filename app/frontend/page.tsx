"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"
import JsonLd from "@/components/json-ld"
import { SECTION_PAGES, sectionJsonLd } from "@/lib/seo"

const sectionPage = SECTION_PAGES.find((p) => p.path === "/frontend")!

export default function FrontendPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const frontendProjects: Project[] = [
    {
      id: 6,
      title: "Smarter Home PH",
      description: "",
      image: "/images/cards/web-smarterhome.jpg",
      category: "Web Developer",
      externalUrl: "https://smarterhomeph.vercel.app",
      internalHref: "/frontend/smarterhomeph",
    },
    {
      id: 1,
      title: "Few Macs Latr",
      description: "Fully responsive online store with cart functionality and payment integration",
      image: "/images/cards/web-fewmacs.jpg",
      category: "Founder & Developer",
      externalUrl: "https://fewmacslatr-phi.vercel.app/",
      internalHref: "/frontend/fewmacslatr",
    },
    {
      id: 2,
      title: "SaaS Order POS",
      description: "Interactive admin dashboard with data visualization and real-time updates",
      image: "/images/cards/web-pos.jpg",
      category: "React & TypeScript",
      externalUrl: "https://order-pos.vercel.app/",
      internalHref: "/frontend/saas-order-pos",
    },
    {
      id: 3,
      title: "Blog Website",
      description: "Creative portfolio with advanced animations and interactive elements",
      image: "/images/cards/web-blog.jpg",
      category: "Next.js & Framer Motion",
      externalUrl: "https://youtube-indol-two.vercel.app/",
      internalHref: "/frontend/blog-website",
    },
    {
      id: 4,
      title: "Chiyu Social",
      description: "Progressive web app with offline capabilities and native-like experience",
      image: "/images/cards/web-chiyu.jpg",
      category: "Founder & Developer",
      externalUrl: "https://chiyusocial.com",
      internalHref: "/frontend/chiyu-social",
    },
    {
      id: 5,
      title: "PetCareLand",
      description: "Pet e-commerce store with a native-app experience and smooth, responsive design",
      image: "/images/cards/web-petcare.jpg",
      category: "Shopify Developer",
      externalUrl: "https://petcareland.com/",
      internalHref: "/frontend/petcareland",
    },
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white">
      <JsonLd data={sectionJsonLd(sectionPage)} />
      <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/100"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,_rgba(255,255,255,0.05)_1px,_transparent_1px),_linear-gradient(to_bottom,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_theme(colors.blue.500/30)_0,_transparent_70%)]"></div>
      </motion.div>

      <div className="relative z-10 pt-24">
        <PageHeader
          title="Freelance Web Developer in the Philippines"
          subtitle="Next.js, React and Shopify websites that load fast and are easy to find."
          intro="I've been building websites since 2019, from local business sites and news blogs to web apps. You get a mobile-friendly site with clean page structure and on-page SEO, so it looks good and gives Google clear pages to show."
        />
        {/* Icon row */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-8">
          <Image 
            src="/images/icons8-nextjs.svg" 
            alt="NextJS" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-typescript.svg" 
            alt="TypeScript" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-tailwind-css.svg" 
            alt="Tailwind CSS" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-javascript.svg" 
            alt="JavaScript" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-shopify (1).svg" 
            alt="Shopify" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-wordpress (1).svg" 
            alt="WordPress" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-webflow.svg" 
            alt="Webflow" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-wix.svg" 
            alt="Wix" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
        </div>

        <ProjectsGrid projects={frontendProjects} />
      </div>
    </div>
  )
}
