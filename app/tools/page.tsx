import Link from "next/link"
import { ArrowRight, Calculator, Code2, FileCode2, Gauge, Wrench } from "lucide-react"
import { toolsCatalog } from "@/lib/tools-data"
import { Button } from "@/components/ui/button"

const iconBySlug = {
  "schema-markup-generator": Code2,
  "llms-txt-generator": FileCode2,
  "core-web-vitals-budget": Gauge,
  "project-estimator": Calculator,
} as const

export default function ToolsHubPage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="pt-28 pb-14 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-200 mb-5">
            <Wrench className="h-4 w-4" />
            Free Engineering &amp; Technical SEO Utilities
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Practical <span className="gradient-text">Developer &amp; SEO Tools</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300/90 max-w-3xl mx-auto leading-relaxed">
            Interactive browser-based utilities built by the Rayon Web Solutions engineering team—no sign-up walls, no tracking bloat, and instant exportable outputs for Next.js, technical SEO, performance budgeting, and software scoping.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {toolsCatalog.map((tool) => {
              const Icon = iconBySlug[tool.slug as keyof typeof iconBySlug] ?? Wrench
              return (
                <article
                  key={tool.slug}
                  className="glass-card rounded-2xl border border-white/15 hover:border-cyan-400/40 transition-colors p-7 flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-cyan-300" />
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-cyan-200 font-medium">
                      {tool.badge}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-3">{tool.title}</h2>
                  <p className="text-gray-300/90 leading-relaxed mb-6 flex-grow">{tool.summary}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {tool.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-xs text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <Button
                    asChild
                    className="w-full sm:w-fit rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6"
                  >
                    <Link href={tool.href} className="inline-flex items-center justify-center gap-2">
                      <span>Launch Tool</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="glass-card rounded-2xl border border-white/15 p-8 space-y-4">
            <h2 className="text-2xl font-bold text-white">Why We Build Open Engineering Tools</h2>
            <p className="text-gray-300 leading-relaxed">
              Modern web engineering teams repeatedly configure the same foundational artifacts: JSON-LD structured data graphs, AI crawler governance files, Core Web Vitals performance budgets, and realistic sprint scoping breakdowns. Each tool here runs locally in your browser with instant copy/download output and paired technical documentation so developers and technical founders can validate configurations before opening a pull request.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link href="/blog" className="text-sm text-cyan-300 hover:text-cyan-200 font-medium inline-flex items-center gap-1.5">
                Read Engineering Playbooks <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="text-sm text-gray-300 hover:text-white font-medium inline-flex items-center gap-1.5">
                Explore Custom Engineering Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
