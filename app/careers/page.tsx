import CareersHero from "@/components/careers/careers-hero"
import CareersOpenings from "@/components/careers/careers-openings"
import CareersEligibility from "@/components/careers/careers-eligibility"
import CareersCriteria from "@/components/careers/careers-criteria"
import CareersProcess from "@/components/careers/careers-process"
import CareersCTA from "@/components/careers/careers-cta"
import {
  PAGE_SEO,
  SITE_URL,
  buildCareersJobPostingSchemas,
  buildCareersWebPageSchema,
  buildPageMetadata,
  serializeJsonLd,
} from "@/lib/seo"

export const metadata = buildPageMetadata({
  path: "/careers",
  ...PAGE_SEO["/careers"],
  imageAlt: "RayonWeb Solutions Careers – December 2026 Recruitment",
})

export default function CareersPage() {
  const webPageSchema = buildCareersWebPageSchema()
  const jobPostingSchemas = buildCareersJobPostingSchemas()
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Careers",
        item: `${SITE_URL}/careers`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd([webPageSchema, breadcrumbSchema, ...jobPostingSchemas]),
        }}
      />
      <div className="flex flex-col pb-8 overflow-x-clip">
        <CareersHero />
        <CareersOpenings />
        <CareersEligibility />
        <CareersCriteria />
        <CareersProcess />
        <CareersCTA />
      </div>
    </>
  )
}
