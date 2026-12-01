"use client"

import { motion } from "framer-motion"

interface ContentSection {
  heading: string
  text?: string
  paragraphs?: string[]
  bullets?: string[]
  links?: { label: string; href: string }[]
}

interface LegalContentProps {
  content: ContentSection[]
}

export default function LegalContent({ content }: LegalContentProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto glass-card rounded-xl p-8"
        >
          <div className="prose prose-invert max-w-none">
            {content.map((section, index) => (
              <div key={index} className="mb-8 last:mb-0">
                <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
                {section.text ? <p className="text-gray-300 leading-relaxed">{section.text}</p> : null}
                {section.paragraphs?.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-300 leading-relaxed mb-3 last:mb-0">
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="list-disc pl-6 space-y-2 text-gray-300 mt-3">
                    {section.bullets.map((bullet, bIndex) => (
                      <li key={bIndex}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.links?.length ? (
                  <div className="mt-3 flex flex-wrap gap-4">
                    {section.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
