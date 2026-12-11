"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

type ProductType = "marketing" | "saas" | "ecommerce" | "lms" | "mobile"

const productTypes: { id: ProductType; label: string; baseWeeks: number; stack: string[] }[] = [
  { id: "marketing", label: "Custom Marketing & Content Platform", baseWeeks: 3, stack: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"] },
  { id: "saas", label: "B2B SaaS / Internal Dashboard", baseWeeks: 6, stack: ["Next.js", "TypeScript", "PostgreSQL", "Python / Node API"] },
  { id: "ecommerce", label: "Custom Ecommerce Storefront", baseWeeks: 6, stack: ["Next.js", "PostgreSQL", "Stripe / Razorpay", "Redis"] },
  { id: "lms", label: "Custom LMS & Assessment Portal", baseWeeks: 7, stack: ["Next.js", "Django / FastAPI", "PostgreSQL", "HLS Video CDN"] },
  { id: "mobile", label: "Cross-Platform Mobile App", baseWeeks: 7, stack: ["React Native / Flutter", "TypeScript", "REST / GraphQL API", "PostgreSQL"] },
]

const modules = [
  { id: "auth", label: "Multi-role RBAC & SSO Authentication", weeks: 1.5, note: "Role permissions, session rotation, audit logs" },
  { id: "payments", label: "Subscriptions, Tax & Webhook Billing", weeks: 1.5, note: "Idempotent Stripe/Razorpay webhooks and invoices" },
  { id: "ai", label: "AI RAG Search / Document Copilot", weeks: 2.5, note: "Chunking, vector index, eval set, guardrails" },
  { id: "crm", label: "CRM / ERP Two-Way API Sync", weeks: 1.5, note: "Retry queues, schema validation, rate-limit handling" },
  { id: "ciqa", label: "Playwright E2E Suite & CI/CD Pipeline", weeks: 1.5, note: "Automated PR checks, staging deploy, rollback" },
  { id: "design", label: "Figma Wireframes & Design System", weeks: 2, note: "User flows, interactive prototype, token library" },
]

export default function ProjectEstimatorClient() {
  const [productType, setProductType] = useState<ProductType>("saas")
  const [selectedModules, setSelectedModules] = useState<string[]>(["auth", "ciqa", "design"])

  const toggleModule = (id: string) => {
    setSelectedModules((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const estimate = useMemo(() => {
    const base = productTypes.find((p) => p.id === productType) ?? productTypes[1]
    const active = modules.filter((m) => selectedModules.includes(m.id))
    const moduleWeeks = active.reduce((sum, m) => sum + m.weeks, 0)
    const minWeeks = Math.ceil(base.baseWeeks + moduleWeeks)
    const maxWeeks = Math.ceil(minWeeks * 1.25)

    const phases = [
      {
        name: "Phase 1: Discovery, Schema & UX Wireframes",
        duration: selectedModules.includes("design") ? "2–3 weeks" : "1–2 weeks",
        focus: "Data model, API contracts, risk register, and clickable flow sign-off",
      },
      {
        name: "Phase 2: Core Engineering & Integrations",
        duration: `${Math.max(2, Math.round((minWeeks - 2) * 0.65))}–${Math.max(3, Math.round((maxWeeks - 2) * 0.65))} weeks`,
        focus: "Weekly sprint demos covering core workflows, auth, payments, and APIs",
      },
      {
        name: "Phase 3: QA Hardening, Performance & Launch",
        duration: "1–2 weeks",
        focus: "End-to-end regression, Core Web Vitals/load checks, staging UAT, and production cutover",
      },
    ]

    return { base, active, minWeeks, maxWeeks, phases }
  }, [productType, selectedModules])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-3">1. Product Foundation</h2>
          <div className="grid grid-cols-1 gap-2.5">
            {productTypes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setProductType(item.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors flex items-center justify-between ${
                  productType === item.id
                    ? "bg-cyan-500/20 border-cyan-400 text-white font-medium"
                    : "bg-slate-900/60 border-white/10 text-gray-300 hover:border-white/25"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-cyan-300">~{item.baseWeeks}w base</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300 mb-3">2. Engineering Modules</h2>
          <div className="space-y-2.5">
            {modules.map((mod) => {
              const active = selectedModules.includes(mod.id)
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? "bg-emerald-500/15 border-emerald-400/45 text-white"
                      : "bg-slate-900/60 border-white/10 text-gray-300 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium">{mod.label}</span>
                    <span className="text-xs text-cyan-300 shrink-0">+{mod.weeks}w</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{mod.note}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-cyan-300 font-semibold mb-1">Estimated MVP Timeline</p>
              <p className="text-3xl sm:text-4xl font-bold text-white">
                {estimate.minWeeks}–{estimate.maxWeeks} Weeks
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2.5 text-right">
              <p className="text-xs text-gray-400">Sprint Cadence</p>
              <p className="text-sm font-semibold text-white">Weekly Demos</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-300" />
              Recommended Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {estimate.base.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Phased Delivery Roadmap</h3>
            {estimate.phases.map((phase) => (
              <div key={phase.name} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-white">{phase.name}</span>
                  <span className="text-xs text-cyan-300 font-medium shrink-0">{phase.duration}</span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{phase.focus}</p>
              </div>
            ))}
          </div>

          {estimate.active.length > 0 ? (
            <div className="space-y-2 pt-2 border-t border-white/10">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Included Engineering Safeguards</h3>
              {estimate.active.map((mod) => (
                <div key={mod.id} className="flex items-center gap-2 text-xs text-gray-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>{mod.note}</span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="pt-2">
            <Button asChild className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2">
                <span>Discuss This Scope With an Architect</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
