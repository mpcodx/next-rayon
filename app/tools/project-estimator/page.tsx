import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import ProjectEstimatorClient from "@/components/tools/project-estimator-client"
import ToolGuideSection from "@/components/tools/tool-guide-section"
import { getPageMetadata } from "@/lib/seo"

export const metadata: Metadata = getPageMetadata("/tools/project-estimator")

export default function ProjectEstimatorPage() {
  return (
    <main className="min-h-screen pb-20">
      <section className="pt-28 pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200 mb-5">
            <ArrowLeft className="h-4 w-4" /> All Engineering Tools
          </Link>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4">
            Software Architecture &amp; <span className="gradient-text">MVP Scope Estimator</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl">
            Model realistic sprint timelines, recommended stacks, and integration milestones before committing to a build schedule.
          </p>
        </div>
      </section>

      <section className="pb-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <ProjectEstimatorClient />
        </div>
      </section>

      <ToolGuideSection
        slug="project-estimator"
        relatedBlogLinks={[
          { label: "Engineering Pricing Models for Service Businesses", href: "/blog/engineering-pricing-models-for-service-businesses" },
          { label: "DevOps Roadmap for Growing Startups", href: "/blog/devops-roadmap-for-growing-startups" },
        ]}
      />
    </main>
  )
}
