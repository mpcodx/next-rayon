import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { toolGuides } from "@/lib/tools-data"
import { buildFaqSchema, serializeJsonLd } from "@/lib/seo"

interface ToolGuideSectionProps {
  slug: string
  relatedBlogLinks?: { label: string; href: string }[]
}

export default function ToolGuideSection({ slug, relatedBlogLinks = [] }: ToolGuideSectionProps) {
  const guide = toolGuides[slug]
  if (!guide) return null

  return (
    <section className="py-16 border-t border-white/10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqSchema(guide.faqs)),
        }}
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-12">
        <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-10 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              Technical Reference
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{guide.heading}</h2>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">{guide.intro}</p>
          </div>

          <div className="space-y-8">
            {guide.sections.map((section) => (
              <div key={section.title} className="space-y-3">
                <h3 className="text-xl font-bold text-white">{section.title}</h3>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="list-disc pl-5 space-y-2 marker:text-cyan-400 text-gray-300 pt-1">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          {relatedBlogLinks.length > 0 ? (
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm text-gray-400">Deepen your implementation with our guides:</span>
              <div className="flex flex-wrap gap-3">
                {relatedBlogLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200 font-medium"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-10">
          <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {guide.faqs.map((faq, idx) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${idx}`}
                className="rounded-xl border border-white/10 bg-slate-900/60 px-5"
              >
                <AccordionTrigger className="text-left text-base font-medium text-white hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-gray-300 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
