import Link from "next/link"
import { GraduationCap, CheckCircle2, Compass, ArrowUpRight } from "lucide-react"
import { ELIGIBLE_APPLICANTS, EVALUATION_PILLARS } from "@/lib/careers-data"

export default function CareersEligibility() {
  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="py-16 lg:py-20 border-y border-white/10 bg-slate-950/50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Who Can Apply */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300 mb-3">
                Eligibility &amp; Pathways
              </p>
              <h2 id="eligibility-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
                Who We <span className="gradient-text">Welcome to Apply</span>
              </h2>
              <p className="text-base text-gray-300 leading-relaxed max-w-2xl">
                Capability matters more than a single career path. RayonWeb Solutions welcomes applications across
                academic, self-taught, and professional backgrounds.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ELIGIBLE_APPLICANTS.map((item, index) => (
                <div
                  key={item.title}
                  className={`rounded-xl border border-white/10 bg-slate-900/65 p-5 transition-colors duration-200 hover:border-cyan-400/35 ${
                    index === ELIGIBLE_APPLICANTS.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 p-2 text-cyan-300 shrink-0 mt-0.5">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: How We Evaluate Candidates */}
          <aside className="lg:col-span-5 glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 p-2.5 text-blue-300">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Assessment Approach</p>
                <h3 className="text-xl font-bold text-white">How Candidates Are Evaluated</h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              We evaluate candidates based on practical knowledge, technical fundamentals, problem-solving abilities, and
              role suitability.
            </p>

            <ul className="space-y-4">
              {EVALUATION_PILLARS.map((pillar) => (
                <li
                  key={pillar.title}
                  className="rounded-xl border border-white/10 bg-slate-950/70 p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">{pillar.title}</p>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
              <span>Want to build skills before applying?</span>
              <Link
                href="/training"
                className="inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <span>Explore Training Programs</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
