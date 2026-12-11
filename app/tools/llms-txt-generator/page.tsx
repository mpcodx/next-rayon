import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import LlmsGeneratorClient from "@/components/tools/llms-generator-client"
import ToolGuideSection from "@/components/tools/tool-guide-section"
import { getPageMetadata } from "@/lib/seo"

export const metadata: Metadata = getPageMetadata("/tools/llms-txt-generator")

export default function LlmsTxtGeneratorPage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="pt-28 pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200 mb-5">
            <ArrowLeft className="h-4 w-4" /> All Engineering Tools
          </Link>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">llms.txt</span> &amp; AI Crawler Policy Builder
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl">
            Curate a clean Markdown entry point for LLM discovery alongside granular robots.txt rules for search and AI crawlers.
          </p>
        </div>
      </section>

      <section className="pb-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <LlmsGeneratorClient />
        </div>
      </section>

      <ToolGuideSection
        slug="llms-txt-generator"
        relatedBlogLinks={[
          { label: "Generative Engine Optimization (GEO) & AEO Guide", href: "/blog/generative-engine-optimization-geo-aeo-guide-2026" },
          { label: "Modern Technical SEO Playbook", href: "/blog/modern-technical-seo-nextjs-playbook-2026" },
        ]}
      />
    </main>
  )
}
