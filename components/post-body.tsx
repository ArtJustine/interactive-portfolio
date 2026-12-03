import type { ReactNode } from "react"
import Link from "next/link"

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      )
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (!link) return part
    const [, label, href] = link
    const cls = "text-white underline underline-offset-4 hover:text-pink-400"
    return href.startsWith("/") ? (
      <Link key={i} href={href} className={cls}>
        {label}
      </Link>
    ) : (
      <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  })
}

export default function PostBody({ body }: { body: string }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-gray-300">
      {body
        .trim()
        .split(/\n\s*\n/)
        .map((block, i) => {
          const lines = block.trim().split("\n")
          if (block.startsWith("### "))
            return (
              <h3 key={i} className="pt-3 text-xl font-bold text-white">
                {inline(block.slice(4))}
              </h3>
            )
          if (block.startsWith("## "))
            return (
              <h2 key={i} className="pt-6 text-2xl md:text-3xl font-bold text-white">
                {inline(block.slice(3))}
              </h2>
            )
          if (lines.every((l) => l.startsWith("- ")))
            return (
              <ul key={i} className="list-disc space-y-2 pl-6">
                {lines.map((l, j) => (
                  <li key={j}>{inline(l.slice(2))}</li>
                ))}
              </ul>
            )
          if (lines.every((l) => /^\d+\. /.test(l)))
            return (
              <ol key={i} className="list-decimal space-y-2 pl-6">
                {lines.map((l, j) => (
                  <li key={j}>{inline(l.replace(/^\d+\. /, ""))}</li>
                ))}
              </ol>
            )
          if (block.startsWith("> "))
            return (
              <blockquote key={i} className="border-l-2 border-pink-500 pl-4 italic">
                {inline(lines.map((l) => l.replace(/^> ?/, "")).join(" "))}
              </blockquote>
            )
          return <p key={i}>{inline(block)}</p>
        })}
    </div>
  )
}
