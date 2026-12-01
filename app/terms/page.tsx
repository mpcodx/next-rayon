import LegalHero from "@/components/legal/legal-hero"
import LegalContent from "@/components/legal/legal-content"
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("/terms")

export default function TermsPage() {
  const pageData = {
    title: "Terms of Use",
    lastUpdated: "December 1, 2026",
    content: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          `These Terms of Use govern your access to and use of ${SITE_NAME}'s website (${SITE_URL}). By accessing or using this website, you agree to comply with these terms and all applicable laws. If you do not agree with any part of these terms, please discontinue use of the website.`,
        ],
      },
      {
        heading: "2. Intellectual Property Rights",
        paragraphs: [
          `Unless otherwise noted, ${SITE_NAME} and its licensors own all intellectual property rights in the articles, code samples, architecture diagrams, case studies, graphics, and brand assets published on this website. You may read, reference, and share links to our public pages for personal or non-commercial evaluation, provided attribution is preserved and content is not republished or scraped without prior written consent.`,
        ],
      },
      {
        heading: "3. Acceptable Use",
        bullets: [
          "Do not copy, scrape, mirror, or republish substantial portions of website articles or technical guides for commercial redistribution.",
          "Do not probe, disrupt, overload, or attempt unauthorized access to website APIs, forms, or hosting infrastructure.",
          "Do not submit automated spam, malicious payloads, or misleading inquiries through our contact, careers, or training forms.",
        ],
      },
      {
        heading: "4. Editorial Content & Third-Party Links",
        paragraphs: [
          "Technical blog posts, checklists, and architecture guides are provided for educational and informational purposes. While we keep guides accurate and up to date, implementation outcomes depend on your system constraints. External links and third-party advertisements (including Google AdSense) are provided independently and are governed by their respective providers' terms and privacy policies.",
        ],
      },
      {
        heading: "5. Limitation of Liability",
        paragraphs: [
          `This website and its informational materials are provided "as is" without warranties of any kind, whether express or implied. To the fullest extent permitted by applicable law, ${SITE_NAME} shall not be liable for any indirect, incidental, or consequential damages arising out of your use of, or inability to use, this website.`,
        ],
      },
      {
        heading: "6. Governing Law & Contact",
        paragraphs: [
          `These Terms of Use are governed by the laws of India, with jurisdiction in the courts of Mohali / Punjab, India. Client engineering engagements are governed by their respective executed Master Services Agreements (MSA) or Statements of Work (SOW). Questions regarding these terms may be directed to ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  }

  return (
    <div className="flex flex-col gap-12 pb-20">
      <LegalHero title={pageData.title} lastUpdated={pageData.lastUpdated} />
      <LegalContent content={pageData.content} />
    </div>
  )
}
