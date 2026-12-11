"use client"

import { motion } from "framer-motion"
import { Code2, Layers, ShieldCheck, Cloud, Smartphone, Cpu } from "lucide-react"

const capstoneOutcomes = [
  {
    track: "Full-Stack Web Bootcamp",
    icon: Code2,
    deliverable: "Multi-Tenant SaaS & REST API Platform",
    description:
      "Learners architect an authenticated Next.js + PostgreSQL application featuring role-based access, pagination, automated API validation, and CI deployment.",
    skills: ["Next.js App Router", "TypeScript", "PostgreSQL", "GitHub Actions"],
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    track: "Mobile App Development",
    icon: Smartphone,
    deliverable: "Cross-Platform Offline-Ready Mobile App",
    description:
      "Build a React Native or Flutter client with persistent local cache, structured navigation, push notification handling, and release-signing configuration.",
    skills: ["React Native / Flutter", "Offline Storage", "API Sync", "Store Release Prep"],
    gradient: "from-purple-600 to-pink-600",
  },
  {
    track: "UI/UX Design Systems",
    icon: Layers,
    deliverable: "Accessible Component Library & Figma Tokens",
    description:
      "Design wireframes, clickable prototypes, WCAG-checked contrast tokens, and developer-ready component specifications in Figma.",
    skills: ["Design Tokens", "Figma Prototyping", "WCAG Accessibility", "Component Specs"],
    gradient: "from-rose-600 to-orange-600",
  },
  {
    track: "DevOps & Cloud Engineering",
    icon: Cloud,
    deliverable: "Containerized CI/CD Pipeline on AWS",
    description:
      "Containerize multi-service apps with Docker, automate lint/test/build gates, configure reverse-proxy TLS, and monitor container health.",
    skills: ["Docker", "Kubernetes", "CI/CD Pipelines", "Cloud Observability"],
    gradient: "from-green-600 to-emerald-600",
  },
  {
    track: "AI & LLM Workflows",
    icon: Cpu,
    deliverable: "Retrieval-Augmented Search & Evaluation Suite",
    description:
      "Implement document chunking, vector indexing, structured prompt orchestration, and automated hallucination/latency checks.",
    skills: ["RAG Pipelines", "Vector Indexing", "Python / FastAPI", "LLM Evaluation"],
    gradient: "from-amber-600 to-yellow-600",
  },
  {
    track: "Cybersecurity Engineering",
    icon: ShieldCheck,
    deliverable: "OWASP Threat Model & Hardening Audit",
    description:
      "Perform structured threat modeling, audit authentication/session handling, test input sanitization, and document remediation steps.",
    skills: ["OWASP Top 10", "Auth Hardening", "Linux Security", "Vulnerability Audits"],
    gradient: "from-indigo-600 to-purple-600",
  },
]

export default function TrainingTestimonials() {
  return (
    <section className="py-24 bg-slate-900/35">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Capstone Outcomes & Portfolio Builds</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every training track centers on production-style engineering deliverables reviewed line by line by practicing mentors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capstoneOutcomes.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.track}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl overflow-hidden border border-white/15 flex flex-col"
              >
                <div className={`bg-gradient-to-r ${item.gradient} px-6 py-5 flex items-center gap-3`}>
                  <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/80 font-medium">{item.track}</p>
                    <h3 className="text-lg font-bold text-white leading-snug">{item.deliverable}</h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-sm text-gray-300 leading-relaxed mb-5 flex-grow">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-gray-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
