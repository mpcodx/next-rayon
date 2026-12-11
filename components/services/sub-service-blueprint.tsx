import Link from "next/link"
import { AlertTriangle, ArrowRight, CheckCircle2, Cpu, FileCheck2 } from "lucide-react"
import { getSubServiceBlueprint } from "@/lib/sub-service-blueprints"
import SubServiceFAQ from "@/components/services/sub-service-faq"

interface SubServiceBlueprintProps {
  path: string
  extraFaqs?: { question: string; answer: string }[]
}

export default function SubServiceBlueprint({ path, extraFaqs }: SubServiceBlueprintProps) {
  const blueprint = getSubServiceBlueprint(path)
  if (!blueprint) return null

  return (
    <>
      <section className="py-16 border-t border-white/10 bg-slate-950/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-200 mb-4">
              <Cpu className="h-3.5 w-3.5" />
              Engineering Blueprint
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">{blueprint.title}</h2>
            <div className="space-y-4">
              {blueprint.overviewParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-gray-300 leading-relaxed text-base sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Key Architecture Decisions &amp; Trade-offs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blueprint.architectureDecisions.map((item) => (
                <div key={item.topic} className="glass-card rounded-2xl border border-white/15 p-6 flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-cyan-300 font-semibold mb-2">{item.topic}</span>
                  <h4 className="text-lg font-bold text-white mb-3">{item.recommendation}</h4>
                  <p className="text-sm text-gray-300/90 leading-relaxed">{item.rationale}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <FileCheck2 className="h-5 w-5 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">Production Deliverables</h3>
              </div>
              <ul className="space-y-3">
                {blueprint.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-5">
                <AlertTriangle className="h-5 w-5 text-amber-400" />
                <h3 className="text-xl font-bold text-white">Common Pitfalls We Prevent</h3>
              </div>
              <ul className="space-y-3">
                {blueprint.pitfalls.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                    <span className="h-2 w-2 rounded-full bg-amber-400 shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {blueprint.relatedLinks.length > 0 ? (
            <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Related Engineering Guides &amp; Interactive Tools</h3>
                <p className="text-sm text-gray-400">
                  Explore practical implementation guides and free technical utilities built by our engineering team.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {blueprint.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-2 text-xs sm:text-sm font-medium text-cyan-200 hover:bg-cyan-500/20 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {extraFaqs && extraFaqs.length > 0 ? <SubServiceFAQ faqs={extraFaqs} /> : null}
    </>
  )
}
