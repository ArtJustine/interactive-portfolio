"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import PageHeader from "@/components/page-header"
import ProjectsGrid from "@/components/projects-grid"
import type { Project } from "@/components/projects-grid"
import JsonLd from "@/components/json-ld"
import { SECTION_PAGES, sectionJsonLd } from "@/lib/seo"

const sectionPage = SECTION_PAGES.find((p) => p.path === "/e-commerce")!

export default function EcommercePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  const ecommerceExperiences: Project[] = [
    {
      id: 7,
      title: "Let's Go Cornhole",
      description: "Shopify store for a cornhole brand, based on its Amazon storefront.",
      image: "/images/cards/ec-cornhole.jpg",
      category: "Shopify Developer",
      externalUrl: "https://g6najf-1t.myshopify.com",
      internalHref: "/e-commerce/lets-go-cornhole",
    },
    {
      id: 1,
      title: "MaisonPets NL",
      description: "Shopify upkeep for the NL and DE stores, with SEO and seasonal page updates.",
      image: "/images/cards/ec-maisonpets.jpg",
      category: "Shopify Developer",
      externalUrl: "https://maisonpets.nl/",
      internalHref: "/e-commerce/maisonpets-nl",
    },
    {
      id: 2,
      title: "PetCareLand",
      description: "Store updates, product listings, social scheduling and Meta ads.",
      image: "/images/cards/ec-petcare.jpg",
      category: "Shopify & Marketing VA",
      externalUrl: "https://petcareland.com/",
    },
    {
      id: 3,
      title: "Pawfect House",
      description: "On-page SEO, keyword research and product descriptions for a pet store.",
      image: "/images/cards/ec-pawfect.jpg",
      category: "E-Commerce Copywriter & SEO",
      externalUrl: "https://pawfecthouse.com/",
    },
    {
      id: 4,
      title: "JNO E-commerce US",
      description: "Amazon FBA product listings, pricing and restock coordination.",
      image: "/images/cards/ec-jno.jpg",
      category: "Amazon FBA Specialist",
      externalUrl: "https://www.junoecommerce.com/",
    },
    {
      id: 5,
      title: "Lauren Digital Studio",
      description: "Daily Etsy store operations, order fulfillment and customer support.",
      image: "/images/cards/ec-lauren.jpg",
      category: "Etsy Operations VA",
      externalUrl: "https://www.etsy.com",
    },
    {
      id: 6,
      title: "Bomstom",
      description: "Website development and market research for a dropshipping business.",
      image: "/images/cards/ec-bomstom.jpg",
      category: "Dropshipping Web Developer",
      externalUrl: "https://wordpress.org",
    },
  ]

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white">
      <JsonLd data={sectionJsonLd(sectionPage)} />
      <motion.div className="fixed inset-0 z-0 opacity-50 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/100"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_theme(colors.amber.500/30)_0,_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_theme(colors.orange.500/20)_0,_transparent_50%)]"></div>
      </motion.div>

      <div className="relative z-10 pt-24">
        <PageHeader
          title="Freelance Shopify Developer for E-Commerce Stores"
          intro="I've worked on Shopify stores since 2021. I can build or tidy up your store, organize products and collections, write product descriptions and set up Meta ads, Google Ads and Klaviyo, so you spend less time fixing and more time selling."
        />

        {/* Icon row */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-8">
          <Image
            src="/images/icons8-shopify (1).svg"
            alt="Shopify"
            width={40}
            height={40}
            className="h-10 w-10 hover:scale-110 transition-transform"
          />
          <Image
            src="/images/icons8-wordpress (1).svg"
            alt="WordPress"
            width={40}
            height={40}
            className="h-10 w-10 hover:scale-110 transition-transform"
          />
          <Image
            src="/images/icons8-meta (2).svg"
            alt="Meta/Facebook"
            width={40}
            height={40}
            className="h-10 w-10 hover:scale-110 transition-transform"
          />
          <Image
            src="/images/icons8-google-ads (1).svg"
            alt="Google Ads"
            width={40}
            height={40}
            className="h-10 w-10 hover:scale-110 transition-transform"
          />
          <Image
            src="/images/klaviyo.svg"
            alt="Klaviyo"
            width={40}
            height={40}
            className="h-10 w-10 hover:scale-110 transition-transform"
          />
        </div>

        <ProjectsGrid projects={ecommerceExperiences} />
      </div>
    </div>
  )
}
