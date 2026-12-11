"use client"

import { useState } from "react"
import { Mail, Copy, Check, ShieldAlert, ArrowRight, FileText, Send, MousePointerClick } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  APPLICATION_STEPS,
  OPEN_POSITIONS,
  RECRUITMENT_EMAIL,
  buildApplicationMailto,
  buildApplicationSubject,
} from "@/lib/careers-data"

const stepIcons = [MousePointerClick, FileText, Send] as const

export default function CareersProcess() {
  const [selectedPosition, setSelectedPosition] = useState<string>("")
  const [copiedField, setCopiedField] = useState<"email" | "subject" | null>(null)

  const currentSubject = buildApplicationSubject(selectedPosition || undefined)
  const currentMailto = buildApplicationMailto(selectedPosition || undefined)

  const handleCopy = async (text: string, field: "email" | "subject") => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <section
      id="application-process"
      aria-labelledby="process-heading"
      className="py-16 lg:py-20 border-t border-white/10 bg-slate-950/50 scroll-mt-24"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Application Process Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300 mb-3">Application Process</p>
          <h2 id="process-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            How to Submit Your <span className="gradient-text">Application</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Follow three straightforward steps to apply for our December 2026 openings through our official recruitment
            email channel.
          </p>
        </div>

        {/* 3-Step Process Grid */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {APPLICATION_STEPS.map((item, index) => {
            const StepIcon = stepIcons[index]
            return (
              <li
                key={item.step}
                className="glass-card rounded-2xl border border-white/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-bold tracking-wider text-cyan-200">
                      STEP {item.step}
                    </span>
                    <StepIcon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Interactive Official Email Submission Card */}
        <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Official Recruitment Email &amp; Subject Builder
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Select a position below to dynamically populate your email subject line, or apply with the general
                  December 2026 campaign subject.
                </p>
              </div>

              {/* Position Selector */}
              <div>
                <label
                  htmlFor="career-position-selector"
                  className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
                >
                  Select Preferred Position (Optional)
                </label>
                <select
                  id="career-position-selector"
                  value={selectedPosition}
                  onChange={(e) => setSelectedPosition(e.target.value)}
                  className="w-full sm:max-w-md h-11 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                >
                  <option value="">General Application (December 2026)</option>
                  {OPEN_POSITIONS.map((position) => (
                    <option key={position.id} value={position.title}>
                      {position.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject & Email Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/10 bg-slate-950/75 p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      Official Recruitment Email
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(RECRUITMENT_EMAIL, "email")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                      aria-label="Copy official recruitment email address"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={currentMailto}
                    className="text-sm font-semibold text-white hover:text-cyan-300 transition-colors break-all"
                  >
                    {RECRUITMENT_EMAIL}
                  </a>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-950/75 p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      Email Subject Format
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentSubject, "subject")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                      aria-label="Copy email subject line"
                    >
                      {copiedField === "subject" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm font-medium text-cyan-200 break-words">{currentSubject}</p>
                </div>
              </div>
            </div>

            {/* Primary Email CTA */}
            <div className="lg:col-span-5 flex flex-col items-stretch sm:items-start lg:items-end justify-center gap-3">
              <Button
                asChild
                className="h-12 rounded-full px-8 text-sm sm:text-base font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-950/50"
              >
                <a href={currentMailto}>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>
                    {selectedPosition ? `Apply for ${selectedPosition}` : "Submit Application via Email"}
                  </span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <p className="text-xs text-gray-400 lg:text-right">
                Format: <span className="text-gray-300">Application – [Position Name] – December 2026</span>
              </p>
            </div>
          </div>
        </div>

        {/* Important Communication Policy Notice */}
        <aside
          id="communication-policy"
          aria-labelledby="communication-policy-heading"
          className="rounded-2xl border border-amber-400/30 bg-amber-500/[0.06] p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-start gap-5">
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-amber-300 shrink-0 self-start">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="space-y-3 flex-1">
              <div className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                Important Communication Policy
              </div>
              <h3 id="communication-policy-heading" className="text-xl sm:text-2xl font-bold text-white">
                Official Recruitment Communication
              </h3>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                All recruitment applications and related enquiries must be submitted through our official email address.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Please note that recruitment-related queries sent through WhatsApp or phone calls will not receive
                responses. Our recruitment team will communicate with shortlisted candidates through official email.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-gray-400">Email:</span>
                <a
                  href="mailto:hr@rayonweb.com?subject=Application%20-%20December%202026"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-slate-950/80 px-3.5 py-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200 hover:border-cyan-400/50 transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{RECRUITMENT_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
