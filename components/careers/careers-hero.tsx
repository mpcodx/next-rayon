import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Mail, Code2, Terminal, ShieldCheck, CloudCog, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DEFAULT_APPLICATION_MAILTO, OPEN_POSITIONS, RECRUITMENT_EMAIL } from "@/lib/careers-data"

const roleIcons = {
  code: Code2,
  terminal: Terminal,
  shield: ShieldCheck,
  cloud: CloudCog,
} as const

const techBadges = [
  { src: "/technologies/react.png", alt: "React.js technology icon", label: "React" },
  { src: "/technologies/next.png", alt: "Next.js technology icon", label: "Next.js" },
  { src: "/technologies/tailwind.png", alt: "Tailwind CSS technology icon", label: "Tailwind" },
  { src: "/technologies/python.png", alt: "Python technology icon", label: "Python" },
  { src: "/technologies/docker.png", alt: "Docker technology icon", label: "Docker" },
  { src: "/technologies/kubernetes.png", alt: "Kubernetes technology icon", label: "Kubernetes" },
  { src: "/technologies/aws.png", alt: "AWS cloud technology icon", label: "AWS" },
] as const

export default function CareersHero() {
  return (
    <section aria-labelledby="careers-hero-heading" className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
              <span>CAREER OPPORTUNITIES | DECEMBER 2026</span>
            </div>

            <h1
              id="careers-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]"
            >
              We&apos;re Hiring – <span className="gradient-text">Join Our Growing Technology Team</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
              RayonWeb Solutions is inviting applications from talented freshers, graduates, self-taught developers, and
              experienced professionals for multiple technical opportunities.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <Button
                asChild
                className="h-12 rounded-full px-7 text-sm sm:text-base font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-950/50"
              >
                <a href="#open-positions">
                  <span>Explore Open Positions</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full px-7 text-sm sm:text-base font-semibold border-white/20 bg-slate-900/70 hover:bg-slate-800/90 text-gray-100 hover:text-white"
              >
                <a href={DEFAULT_APPLICATION_MAILTO}>
                  <Mail className="mr-2 h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <span>Apply via Email</span>
                </a>
              </Button>
            </div>

            {/* Subtle internal company links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-white/10 text-xs sm:text-sm text-gray-400">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-gray-300 hover:text-cyan-300 transition-colors"
              >
                <span>About RayonWeb Solutions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-gray-300 hover:text-cyan-300 transition-colors"
              >
                <span>Engineering Services</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-gray-300 hover:text-cyan-300 transition-colors"
              >
                <span>Delivered Projects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Recruitment Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative glass-card rounded-2xl border border-white/15 p-5 sm:p-7 shadow-2xl">
              {/* Subtle technology-inspired circuit/grid SVG pattern */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="careers-tech-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(56, 189, 248, 0.28)" strokeWidth="0.75" />
                    <circle cx="0" cy="0" r="1.25" fill="rgba(56, 189, 248, 0.45)" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#careers-tech-grid)" />
              </svg>

              <div className="relative z-10 space-y-5">
                {/* Visual Top Header with Official Brand Logo */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-slate-950/80 border border-white/10 px-2.5 py-1.5">
                      <Image
                        src="/new-1.png"
                        alt="RayonWeb Solutions official logo"
                        width={120}
                        height={36}
                        priority
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
                    December 2026 Recruitment
                  </span>
                </div>

                {/* 4 Engineering Tracks Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OPEN_POSITIONS.map((role) => {
                    const Icon = roleIcons[role.iconKey]
                    return (
                      <a
                        key={role.id}
                        href={`#${role.id}`}
                        className="group rounded-xl border border-white/10 bg-slate-950/75 p-3.5 transition-all duration-200 hover:border-cyan-400/40 hover:bg-slate-900/90"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`rounded-lg border p-2 shrink-0 ${role.accentClass}`}>
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors truncate">
                              {role.title}
                            </p>
                            <p className="text-xs text-gray-400 truncate mt-0.5">{role.category}</p>
                          </div>
                        </div>
                      </a>
                    )
                  })}
                </div>

                {/* Core Technology Stack Bar */}
                <div className="rounded-xl border border-white/10 bg-slate-950/75 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    Core Engineering &amp; Cloud Ecosystem
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {techBadges.map((tech) => (
                      <div
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/90 px-2.5 py-1.5 text-xs text-gray-200"
                      >
                        <Image
                          src={tech.src}
                          alt={tech.alt}
                          width={16}
                          height={16}
                          className="h-4 w-4 object-contain"
                        />
                        <span>{tech.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Recruitment Email Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/5 px-4 py-3 text-xs">
                  <span className="text-gray-300 font-medium">Official Recruitment Email</span>
                  <a
                    href={DEFAULT_APPLICATION_MAILTO}
                    className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{RECRUITMENT_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
