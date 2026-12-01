import LegalHero from "@/components/legal/legal-hero"
import LegalContent from "@/components/legal/legal-content"
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_NAME, SITE_URL, getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("/privacy-policy")

export default function PrivacyPolicyPage() {
  const pageData = {
    title: "Privacy Policy",
    lastUpdated: "December 1, 2026",
    content: [
      {
        heading: "1. Introduction",
        paragraphs: [
          `At ${SITE_NAME} (${SITE_URL}), we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website, submit inquiries, apply for roles, or interact with content and advertisements on our platform.`,
        ],
      },
      {
        heading: "2. Information We Collect",
        paragraphs: [
          "We collect information that you voluntarily provide through our contact, consultation, training enrollment, newsletter, and career application forms, as well as limited technical data automatically collected by browsers and analytics tools.",
        ],
        bullets: [
          "Contact and Inquiry Details: Name, email address, phone number, company name, project requirements, and uploaded resume/portfolio links.",
          "Technical & Usage Data: IP address, browser type and version, device type, operating system, referring URLs, pages viewed, and session timestamps.",
          "Cookies & Similar Technologies: Preferences, analytics identifiers, and advertising cookies as described below.",
        ],
      },
      {
        heading: "3. Google AdSense & Third-Party Advertising Cookies",
        paragraphs: [
          "We use Google AdSense to display advertisements on portions of our website. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites on the internet.",
          "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this website and/or other sites across the web. You may opt out of personalized advertising at any time using the links below.",
        ],
        links: [
          { label: "Google Ads Settings", href: "https://adssettings.google.com" },
          { label: "Google Advertising Privacy & Terms", href: "https://policies.google.com/technologies/ads" },
          { label: "AboutAds Opt-Out (DAA)", href: "https://www.aboutads.info/choices/" },
        ],
      },
      {
        heading: "4. Analytics & Measurement Partners",
        paragraphs: [
          "We use Google Analytics (GA4) and Meta Pixel to understand aggregate traffic patterns, measure content usefulness, and improve site performance. These services may set cookies or read browser identifiers in accordance with their respective privacy policies. You can disable cookies in your browser settings or install the Google Analytics Opt-out Browser Add-on.",
        ],
        links: [
          { label: "How Google uses data when you use partners' sites", href: "https://policies.google.com/technologies/partner-sites" },
        ],
      },
      {
        heading: "5. How We Use Your Information",
        bullets: [
          "Respond to project inquiries, consultation requests, training registrations, and job applications.",
          "Send requested newsletter updates when you explicitly subscribe.",
          "Maintain website security, diagnose technical issues, and improve editorial and service content.",
          "Comply with applicable legal and regulatory obligations.",
        ],
      },
      {
        heading: "6. Data Security & Retention",
        paragraphs: [
          "We implement technical and organizational safeguards—including HTTPS encryption in transit, restricted access controls, and vetted infrastructure providers—to prevent unauthorized access, alteration, or disclosure of personal information. We retain inquiry and application records only for as long as necessary to fulfill the purpose for which they were collected or as required by law.",
        ],
      },
      {
        heading: "7. Your Privacy Rights",
        paragraphs: [
          "Depending on your jurisdiction (including India's Digital Personal Data Protection Act, GDPR/UK GDPR, or CCPA/CPRA), you may request access to, correction of, or deletion of your personal data, object to processing, or withdraw consent for marketing communications and non-essential cookies.",
        ],
      },
      {
        heading: "8. Contact Us",
        paragraphs: [
          `If you have questions about this Privacy Policy, cookie usage, or your personal data rights, please contact ${SITE_NAME} at ${CONTACT_EMAIL} or by phone at ${CONTACT_PHONE} (Mohali, Punjab, India).`,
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
