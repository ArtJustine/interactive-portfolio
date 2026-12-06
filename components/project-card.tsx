"use client"

import type React from "react"
import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ExternalLink, ArrowUpRight } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  category: string
  index: number
  externalUrl: string
  internalHref?: string
}

const MotionLink = motion.create(Link)

export default function ProjectCard({ title, description, image, category, index, externalUrl, internalHref }: ProjectCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // Mouse position for parallax effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth out the mouse movement
  const springConfig = { damping: 25, stiffness: 300 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  // Transform values for parallax effect
  const rotateX = useTransform(smoothMouseY, [-100, 100], [5, -5])
  const rotateY = useTransform(smoothMouseX, [-100, 100], [-5, 5])
  const translateX = useTransform(smoothMouseX, [-100, 100], [5, -5])
  const translateY = useTransform(smoothMouseY, [-100, 100], [5, -5])

  // Handle mouse move for parallax effect
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  // Reset mouse position when mouse leaves
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  const Wrapper: any = internalHref ? MotionLink : motion.a

  return (
    <Wrapper
      ref={cardRef as any}
      href={internalHref ?? externalUrl}
      {...(internalHref
        ? { "aria-label": `${title} (${category}), read the case study` }
        : { target: "_blank", rel: "noopener noreferrer", "aria-label": `${title} (${category}), opens in a new tab` })}
      className="relative block cursor-pointer group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      <div className="aspect-[4/3] relative overflow-hidden rounded-lg border border-white/10">
        <motion.div
          className="absolute inset-0 z-0"
          style={{
            x: translateX,
            y: translateY,
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={`${title}, ${category} project by Art Gonzales`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        {description && (
          <motion.p
            className="absolute inset-x-0 bottom-0 z-10 bg-black/85 p-4 text-sm leading-5 text-gray-200 line-clamp-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="pt-4">
        <span className="inline-block text-sm font-medium px-2 py-1 rounded-full bg-white/10 mb-2">{category}</span>
        <h3 className="text-xl font-bold leading-7 flex items-start gap-2">
          {title}
          {isHovered && (internalHref ? <ArrowUpRight className="h-4 w-4 mt-1.5 shrink-0" aria-hidden="true" /> : <ExternalLink className="h-4 w-4 mt-1.5 shrink-0" />)}
        </h3>
      </div>
    </Wrapper>
  )
}

