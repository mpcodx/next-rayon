import Link from "next/link"
import { ArrowRight, Globe, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DEFAULT_APPLICATION_MAILTO, RECRUITMENT_EMAIL } from "@/lib/careers-data"

export default function CareersCTA() {
  return (
    <section aria-labelledby="careers-final-cta-heading" className="py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative rounded-3xl border border-white/15 overflow-hidden p-8 sm:p-12 lg:p-16 text-center">
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-600/10"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
              December 2026 Recruitment
            </p>

            <h2
              id="careers-final-cta-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            >
              Ready to Build Your Career <span className="gradient-text">With Us?</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              Take the next step in your professional journey. Submit your resume and introduce us to your skills and
              experience.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Button
                asChild
                className="h-12 w-full sm:w-auto rounded-full px-8 text-base font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-950/50"
              >
                <a href={DEFAULT_APPLICATION_MAILTO}>
                  <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>Apply Now</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 w-full sm:w-auto rounded-full px-8 text-base font-semibold border-white/20 bg-slate-900/70 hover:bg-slate-800/90 text-gray-100 hover:text-white"
              >
                <a href="#open-positions">
                  <span>Review Open Positions</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>

            {/* Official Email & Website Details */}
            <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-gray-300">
              <a
                href={DEFAULT_APPLICATION_MAILTO}
                className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>
                  Email: <strong className="font-semibold text-white">{RECRUITMENT_EMAIL}</strong>
                </span>
              </a>

              <Link href="/" className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors">
                <Globe className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>
                  Website: <strong className="font-semibold text-white">https://rayonweb.com</strong>
                </span>
              </Link>
            </div>

            {/* Internal Navigation Links */}
            <nav
              aria-label="Related company pages"
              className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-400"
            >
              <Link href="/about" className="hover:text-cyan-300 transition-colors">
                About Us
              </Link>
              <Link href="/services" className="hover:text-cyan-300 transition-colors">
                Services
              </Link>
              <Link href="/projects" className="hover:text-cyan-300 transition-colors">
                Projects
              </Link>
              <Link href="/security" className="hover:text-cyan-300 transition-colors">
                Security Practices
              </Link>
              <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
