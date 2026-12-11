import Link from "next/link"
import { Code2, Terminal, ShieldCheck, CloudCog, CheckCircle2, Mail, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OPEN_POSITIONS, buildApplicationMailto, buildApplicationSubject } from "@/lib/careers-data"

const roleIcons = {
  code: Code2,
  terminal: Terminal,
  shield: ShieldCheck,
  cloud: CloudCog,
} as const

export default function CareersOpenings() {
  return (
    <section id="open-positions" aria-labelledby="open-positions-heading" className="py-16 lg:py-20 scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300 mb-3">Open Positions</p>
          <h2 id="open-positions-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Technical Opportunities for <span className="gradient-text">December 2026</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            We are welcoming applications across four core technology tracks. Review the key skills for each role and
            submit your application directly to our recruitment team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {OPEN_POSITIONS.map((job) => {
            const Icon = roleIcons[job.iconKey]
            const mailtoHref = buildApplicationMailto(job.title)
            const emailSubject = buildApplicationSubject(job.title)

            return (
              <article
                key={job.id}
                id={job.id}
                className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/40 scroll-mt-28"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className={`rounded-xl border p-3 ${job.accentClass}`}>
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${job.badgeClass}`}
                        >
                          {job.category}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1.5">{job.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Role Summary */}
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">{job.summary}</p>

                  {/* Required Skills */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                      Key Skills &amp; Technologies
                    </p>
                    <ul className="space-y-2.5">
                      {job.skills.map((skill) => (
                        <li key={skill} className="flex items-start gap-2.5 text-sm text-gray-200">
                          <CheckCircle2
                            className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer / Actions */}
                <div className="pt-5 border-t border-white/10 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <Button
                      asChild
                      className="h-11 rounded-xl px-5 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white"
                    >
                      <a
                        href={mailtoHref}
                        aria-label={`Apply for ${job.title} via email`}
                      >
                        <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Apply for {job.title}</span>
                      </a>
                    </Button>

                    <Link
                      href={job.relatedLink.href}
                      className="inline-flex items-center justify-center sm:justify-end gap-1 text-xs font-medium text-gray-300 hover:text-cyan-300 transition-colors py-1"
                    >
                      <span>{job.relatedLink.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="text-xs text-gray-400 break-words">
                    Email Subject:{" "}
                    <span className="text-gray-300 font-medium">{emailSubject}</span>
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
