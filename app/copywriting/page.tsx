"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"

export default function CopywritingPage() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    })

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

    const copywritingProjects: Project[] = [
        {
            id: 5,
            title: "Few Macs Latr",
            description: "Apple news and blog writing for my own site.",
            image: "/images/cards/cp-fewmacs.jpg",
            category: "Blog & News Writer",
            externalUrl: "https://fewmacslatr.com",
        },
        {
            id: 1,
            title: "High-Conversion VSL",
            description: "A video sales letter script written to hook viewers and drive action.",
            image: "/images/cards/cp-vsl.jpg",
            category: "VSL",
            externalUrl: "https://docs.google.com/document/d/1nuPgXY8hcb0naLmtc6Ri8kzAswZM4wlFheoUPUoBhb8/edit?usp=sharing",
        },
        {
            id: 2,
            title: "Flavour Blaster",
            description: "E-commerce copy for a hospitality equipment brand.",
            image: "/images/cards/cp-flavour.jpg",
            category: "E-commerce Copywriter",
            externalUrl: "https://flavourblaster.com/",
        },
        {
            id: 3,
            title: "Growth Lab Inc",
            description: "LinkedIn articles written to build brand authority.",
            image: "/images/cards/cp-growthlab.jpg",
            category: "LinkedIn Content Writer",
            externalUrl: "https://www.linkedin.com/company/growth-lab-inc/posts/?feedView=articles",
        },
        {
            id: 4,
            title: "PetCareLand",
            description: "Product descriptions and website copy for a pet care store.",
            image: "/images/cards/cp-petcare.jpg",
            category: "E-commerce Copywriter",
            externalUrl: "https://petcareland.com/",
        },
    ]

    return (
        <div ref={containerRef} className="relative min-h-screen bg-black text-white">
            <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(50,255,150,0.1),rgba(0,0,0,1))]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/50 to-black/100"></div>
            </motion.div>

            <div className="relative z-10 pt-24">
                <PageHeader
                    title="Freelance SEO Copywriter in the Philippines"
                    intro="With over 10 years of storytelling and blog writing, I write in plain language that sounds like a real person. Each piece is shaped around what your readers search for and what you want them to do next."
                />
                <ProjectsGrid projects={copywritingProjects} />
            </div>
        </div>
    )
}
