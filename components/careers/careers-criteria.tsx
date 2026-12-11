import { Layers, Wrench, Cpu, GitBranch, Users, TrendingUp } from "lucide-react"
import { WHAT_WE_LOOK_FOR } from "@/lib/careers-data"

const criteriaIcons = {
  layers: Layers,
  wrench: Wrench,
  cpu: Cpu,
  git: GitBranch,
  users: Users,
  trending: TrendingUp,
} as const

export default function CareersCriteria() {
  return (
    <section id="what-we-look-for" aria-labelledby="criteria-heading" className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300 mb-3">What We Look For</p>
          <h2 id="criteria-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Core Qualities Across Every <span className="gradient-text">Engineering Track</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Beyond specific tools and frameworks, we value engineers who think clearly, write maintainable code, and
            collaborate thoughtfully.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHAT_WE_LOOK_FOR.map((item) => {
            const Icon = criteriaIcons[item.iconKey]
            return (
              <div
                key={item.title}
                className="glass-card rounded-2xl border border-white/15 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/35"
              >
                <div className="mb-4 inline-flex rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-3 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
