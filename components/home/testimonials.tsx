"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Quote } from "lucide-react"

const featuredTestimonial = {
  quote:
    "We've worked with Rayon Web Solutions for over five years. Their team is reliable, technically sharp, and consistently strong across Django, PostgreSQL, AWS, React, and Tailwind delivery.",
  author: "Varun Gulati",
  position: "President & CTO",
  image: "/2x2_1_FfnZ0k4.jpeg?height=100&width=100",
}

const deliveryHighlights = [
  {
    project: "Allen & Unwin",
    domain: "Publishing & Content Architecture",
    outcome: "Multi-audience publisher catalog supporting readers, trade partners, educators, media, and author submissions.",
    href: "/projects/allen-and-unwin",
  },
  {
    project: "Banking Quest",
    domain: "EdTech & LMS Engineering",
    outcome: "IIBF-accredited online banking learning platform supporting mock tests, courses, and enterprise batches.",
    href: "/projects/banking-quest",
  },
  {
    project: "DiMO Book Publishing Software",
    domain: "Custom SaaS & Workflow Dashboards",
    outcome: "Role-aware editorial and production workflow platform built with Next.js, TypeScript, and REST APIs.",
    href: "/projects/dimo-book-publishing-software",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-200 mb-4">
            Client Partnerships & Delivery
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Proven <span className="gradient-text">Long-Term Delivery</span>
          </h2>
          <p className="text-xl text-gray-300/85 max-w-3xl mx-auto">
            Multi-year engineering partnerships backed by transparent sprint execution and verifiable shipped products.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          <div className="lg:col-span-6 glass-card rounded-2xl p-8 md:p-10 border border-white/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-cyan-400/60 shrink-0">
                  <Image
                    src={featuredTestimonial.image}
                    alt={featuredTestimonial.author}
                    width={100}
                    height={100}
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-bold text-lg text-white">{featuredTestimonial.author}</div>
                  <div className="text-sm text-cyan-300">{featuredTestimonial.position}</div>
                </div>
                <Quote className="h-8 w-8 text-cyan-300/60 ml-auto shrink-0" />
              </div>

              <blockquote className="text-lg md:text-xl leading-relaxed text-gray-100">
                "{featuredTestimonial.quote}"
              </blockquote>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm text-gray-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                5+ year ongoing engineering partnership
              </span>
              <Link href="/projects" className="text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 font-medium">
                View Work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            {deliveryHighlights.map((item) => (
              <Link
                key={item.project}
                href={item.href}
                className="glass-card rounded-2xl p-6 border border-white/15 hover:border-cyan-400/40 transition-colors group"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-cyan-300 font-medium">{item.domain}</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {item.project}
                    </h3>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                </div>
                <p className="text-sm text-gray-300/85 leading-relaxed">{item.outcome}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
