"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"

export default function DesignPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const designProjects: Project[] = [
    {
      id: 4,
      title: "Aspire Express",
      description: "",
      image: "/images/cards/ds-aspire.jpg",
      category: "Web Designer",
      externalUrl: "https://aspire-express.vercel.app",
    },
    {
      id: 1,
      title: "Mobile App UI Design",
      description: "Complete user interface design for a fitness tracking mobile application",
      image: "/images/cards/ds-mobile.jpg",
      category: "Mobile App Design",
      externalUrl: "https://dribbble.com/shots/25847898-Focus-Assistant-App",
    },
    {
      id: 2,
      title: "Website Redesign",
      description: "Modern redesign of an e-commerce platform focusing on user experience",
      image: "/images/cards/ds-redesign.jpg",
      category: "Web Design",
      externalUrl: "https://dribbble.com/shots/25847571-Smarter-Home",
    },
    {
      id: 3,
      title: "Brand Identity System",
      description: "Comprehensive brand identity including logo, color palette, and guidelines",
      image: "/images/cards/ds-brand.jpg",
      category: "Branding",
      externalUrl: "https://dribbble.com/shots/25847576-Clark-Air-Base-School",
    },/*
    {
      id: 4,
      title: "Dashboard Interface",
      description: "Data visualization dashboard with intuitive controls and clear information hierarchy",
      image: "/images/design-project4.jpg",
      category: "UI Design",
      externalUrl: "https://dribbble.com/shots/example4",
    },/*
    {
      id: 5,
      title: "User Experience Research",
      description: "In-depth UX research and user journey mapping for a financial service",
      image: "/images/design-project5.jpg",
      category: "UX Research",
      externalUrl: "https://dribbble.com/shots/example5",
    },
    {
      id: 6,
      title: "Design System",
      description: "Scalable design system with component library and documentation",
      image: "/images/design-project6.jpg",
      category: "Design Systems",
      externalUrl: "https://dribbble.com/shots/example6",
    },*/
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white">
      <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/100"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_theme(colors.purple.500/30)_0,_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_theme(colors.pink.500/20)_0,_transparent_50%)]"></div>
      </motion.div>

      <div className="relative z-10 pt-24">
        <PageHeader
          title="Freelance UI/UX Designer for Websites and Apps"
          subtitle="Clear layouts for websites, mobile apps and brands that people can use right away."
          intro="I design with the build in mind, since I'm also a web developer. You get screens that are easy to follow on phones and desktops, consistent visuals and a smoother handoff from design to a working site."
        />
        {/* Icon row */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-8">
          <img src="/images/icons8-figma (2).svg" alt="Figma" className="h-10 w-10" />
          <img src="/images/icons8-photoshop.svg" alt="Adobe Photoshop" className="h-10 w-10" />
          <img src="/images/icons8-illustrator.svg" alt="Adobe Illustrator" className="h-10 w-10" />
          <img src="/images/icons8-behance.svg" alt="Behance" className="h-10 w-10" />
        </div>

        <ProjectsGrid projects={designProjects} />
      </div>
    </div>
  )
}

