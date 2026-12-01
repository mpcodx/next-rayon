import ServiceDetailHero from "@/components/services/service-detail-hero"
import ServiceFeatures from "@/components/services/service-features"
import ServiceProcess from "@/components/services/service-process"
import ServiceCaseStudies from "@/components/services/service-case-studies"
import ServiceFAQ from "@/components/services/service-faq"
import ServiceCTA from "@/components/services/service-cta"
import Script from "next/script"
import { buildFaqSchema, getPageMetadata, serializeJsonLd } from "@/lib/seo"

export const metadata = getPageMetadata("/services/app-development")

export default function AppDevelopmentPage() {
  const serviceData = {
    title: "App Development",
    description: "Native and cross-platform mobile applications for Android, iOS, and Progressive Web Apps.",
    icon: "Smartphone",
    color: "from-blue-500 to-cyan-500",
    features: [
      {
        title: "Android & iOS Apps",
        description:
          "Native mobile applications for Android and iOS platforms with optimal performance and user experience.",
        link: "/services/app-development/mobile-apps",
      },
      {
        title: "Progressive Web Apps",
        description:
          "Web applications that offer a mobile app-like experience with offline capabilities and fast loading times.",
        link: "/services/app-development/progressive-web-apps",
      },
      {
        title: "Cross-Platform Apps",
        description: "Build once, deploy everywhere with cross-platform frameworks like React Native and Flutter.",
        link: "/services/app-development/cross-platform-apps",
      },
    ],
    process: [
      "Requirements Analysis",
      "UI/UX Design",
      "App Architecture",
      "Development",
      "Testing & QA",
      "Deployment",
      "Maintenance & Updates",
    ],
    caseStudies: [
      {
        title: "PlayQuizNow Interactive App",
        description: "Responsive, fast-loading quiz application engineered for mobile browsers, instant scoring, and social sharing.",
        image: "/projects/p8.png?height=600&width=800",
        results: "High repeat engagement across mobile devices",
        href: "/projects/playquiznow",
      },
      {
        title: "DiMO Publishing Web Application",
        description: "Cross-device SaaS application for managing book production tasks, catalog records, and operational reporting.",
        image: "/projects/p7.png?height=600&width=800",
        results: "Unified workflow tracking across publishing teams",
        href: "/projects/dimo-book-publishing-software",
      },
    ],
    faqs: [
      {
        question: "How long does it take to develop a mobile app?",
        answer:
          "The timeline varies depending on the complexity of the app. A simple app can take 2-3 months, while more complex applications may take 4-8 months or more.",
      },
      {
        question: "Should I build a native app or a cross-platform app?",
        answer:
          "It depends on your specific needs. Native apps offer the best performance and access to platform-specific features, while cross-platform apps are more cost-effective and faster to develop.",
      },
      {
        question: "Do you provide app maintenance services?",
        answer:
          "Yes, we offer ongoing maintenance and support services to ensure your app remains compatible with the latest OS versions and performs optimally.",
      },
      {
        question: "Can you help with app store submission?",
        answer:
          "We handle the entire app store submission process for both Google Play Store and Apple App Store, ensuring your app meets all requirements.",
      },
    ],
  }
  const faqSchema = buildFaqSchema(serviceData.faqs)

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Script
        id="app-development-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      <ServiceDetailHero
        title={serviceData.title}
        description={serviceData.description}
        icon={serviceData.icon}
        color={serviceData.color}
      />
      <ServiceFeatures features={serviceData.features} />
      <ServiceProcess steps={serviceData.process} />
      <ServiceCaseStudies caseStudies={serviceData.caseStudies} />
      <ServiceFAQ faqs={serviceData.faqs} />
      <ServiceCTA />
    </div>
  )
}
