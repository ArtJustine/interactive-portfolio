"use client"
import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"

export default function MarketingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  
  const marketingProjects: Project[] = [
    {
      id: 7,
      title: "DeWalls Acoustic Specialties",
      description: "SEO work including a site audit and audience research for an acoustics company.",
      image: "/images/cards/mk-dewalls.jpg",
      category: "SEO Specialist",
      externalUrl: "https://www.de-walls.com",
    },
    {
      id: 6,
      title: "Taylor Plumbing Wellington",
      description: "Local SEO covering site audits, schema gaps, indexing fixes and citations.",
      image: "/images/cards/mk-taylor.jpg",
      category: "SEO Specialist",
      externalUrl: "https://taylorplumbingwellington.co.nz",
    },
    {
      id: 1,
      title: "Pawfect House",
      description: "Keyword research, competitor research and on-page SEO for a pet store.",
      image: "/images/cards/mk-pawfect.jpg",
      category: "SEO Specialist",
      externalUrl: "https://pawfecthouse.com/",
    },
    {
      id: 2,
      title: "Hilton Dental",
      description: "Social media content editing, scheduling and performance tracking for a dental practice.",
      image: "/images/cards/mk-hilton.jpg",
      category: "Content Marketing",
      externalUrl: "https://hiltondentalcq.com.au/",
    },
    {
      id: 3,
      title: "Shore 360",
      description: "Social content, SEO articles and ad campaign monitoring for offshore clients.",
      image: "/images/cards/mk-shore.jpg",
      category: "Social Media Marketing",
      externalUrl: "https://www.shore360.com/",
    },
    {
      id: 4,
      title: "JNO E-commerce US",
      description: "Product listing and pricing work to support Amazon store sales.",
      image: "/images/cards/mk-jno.jpg",
      category: "PPC Advertising",
      externalUrl: "https://www.junoecommerce.com/",  
    },
    {
      id: 5,
      title: "Affiliate & Influencer Marketing",
      description: "Affiliate and niche influencer outreach to help brands earn trust.",
      image: "/images/cards/mk-affiliate.jpg",
      category: "Affiliate Marketing",
      externalUrl: "https://impact.com/",
    },
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white">
      <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/100"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_theme(colors.green.500/30)_0,_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_theme(colors.emerald.500/20)_0,_transparent_50%)]"></div>
      </motion.div>
      
      <div className="relative z-10 pt-24">
        <PageHeader
          title="Freelance SEO and Digital Marketing Specialist"
          intro="I've handled SEO since 2020, including local SEO for plumbing and service businesses. I start with keyword research and a site audit, then fix pages, publish useful content and track results, so your effort goes where customers are searching."
        />
        
        {/* Icon row */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-8">
          <Image 
            src="/images/icons8-google-ads (1).svg" 
            alt="Google Ads" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-meta (2).svg" 
            alt="Meta/Facebook" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/icons8-canva.svg" 
            alt="Canva" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
          <Image 
            src="/images/klaviyo.logo.png" 
            alt="Klaviyo" 
            width={40} 
            height={40} 
            className="h-10 w-10" 
          />
        </div>
        
        <ProjectsGrid projects={marketingProjects} />
      </div>
    </div>
  )
}
