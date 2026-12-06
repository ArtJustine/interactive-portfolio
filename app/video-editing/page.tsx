"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"

export default function VideoEditingPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const videoProjects: Project[] = [
    {
      id: 1,
      title: "Ecommerce Product Video",
      description: "Professional product showcase designed to drive sales and engagement with high-conversion visuals.",
      image: "/images/cards/vd-ecom.jpg",
      category: "E-commerce",
      externalUrl: "https://drive.google.com/file/d/1u-R51ZwLyhccnx6Syns9vDmIN7vMMqAQ/view?usp=sharing",
    },
    {
      id: 2,
      title: "Corporate Video",
      description: "High-quality corporate storytelling and brand presentation for professional business narratives.",
      image: "/images/cards/vd-corp.jpg",
      category: "Corporate",
      externalUrl: "https://drive.google.com/file/d/1-aPEj01A7YcaQ9yAPZErmChb7gd24AvS/view?usp=sharing",
    },
    {
      id: 3,
      title: "AI Generated Ad",
      description: "Innovative advertisement created using cutting-edge AI video generation tools and techniques.",
      image: "/images/cards/vd-ai.jpg",
      category: "AI Production",
      externalUrl: "https://drive.google.com/file/d/1VFyXGCsvcuaMEf4qhrKfKKUoV9zfuBop/view?usp=sharing",
    },
    {
      id: 4,
      title: "Social Media Video",
      description: "Engaging content optimized for YouTuve to capture mobile audiences.",
      image: "/images/cards/vd-social.jpg",
      category: "Social Media",
      externalUrl: "https://drive.google.com/file/d/1HzlVvgFdFHLGVvYilp5vhr-BBiCUy2ea/view",
    },
    {
      id: 5,
      title: "SaaS Product Explainer",
      description: "High-impact explainer video designed to simplify complex software concepts and drive user sign-ups.",
      image: "/images/cards/vd-explainer.jpg",
      category: "Motion Graphics",
      externalUrl: "https://drive.google.com/file/d/1xBouM0xNH83xzYGj1TuVz_-TR4RpIXve/view?usp=sharing",
    },
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white">
      <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(50,50,255,0.1),rgba(0,0,0,1))]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/50 to-black/100"></div>
      </motion.div>

      <div className="relative z-10 pt-24">
        <PageHeader
          title="Freelance Video Editor for YouTube and Brands"
          subtitle="Product videos, explainers, social clips and ads edited to hold attention."
          intro="I've edited videos for a smart home and tech YouTube channel and for brand projects. I cut for a clear story, clean sound and the platform it's going on, so viewers get your point and know what to do next."
        />
        <ProjectsGrid projects={videoProjects} />
      </div>
    </div>
  )
}
