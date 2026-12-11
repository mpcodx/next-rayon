"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function SecurityFAQ() {
  const faqs = [
    {
      question: "How do you protect my data from unauthorized access?",
      answer:
        "We implement multiple layers of security including encryption, access controls, and continuous monitoring. All data is encrypted both in transit and at rest using industry-standard protocols. We enforce strict access controls based on the principle of least privilege, and all access attempts are logged and monitored for suspicious activity.",
    },
    {
      question: "Which security frameworks and standards do you follow?",
      answer:
        "We build applications around OWASP Top 10 security controls, TLS 1.3 transport encryption, AES-256 storage encryption, least-privilege IAM, and privacy-by-design principles aligned with GDPR and India's DPDP Act. For clients pursuing formal SOC 2, ISO 27001, or HIPAA audits, we implement the required technical logging, access boundaries, and documentation.",
    },
    {
      question: "How often do you perform security checks?",
      answer:
        "Automated dependency vulnerability scanning and static checks run in CI/CD on every pull request, alongside manual security code reviews during sprint delivery and pre-release OWASP verification checklists.",
    },
    {
      question: "What happens in case of a security incident?",
      answer:
        "We follow a structured incident response runbook: isolate affected services or credentials, inspect audit logs to identify root cause, ship and verify a patch, notify stakeholders transparently, and add regression tests to prevent recurrence.",
    },
    {
      question: "How do you handle data backups and disaster recovery?",
      answer:
        "Production databases are configured with automated daily snapshots, point-in-time recovery where supported by the cloud provider (AWS RDS / managed PostgreSQL), encrypted off-instance storage, and documented restore verification.",
    },
    {
      question: "How do you manage secrets and developer access?",
      answer:
        "Secrets and API keys are never committed to source control; they are managed via environment vaults or cloud secrets managers with role-based access, mandatory MFA on repository/cloud accounts, and protected main branches.",
    },
    {
      question: "How do you handle third-party libraries and vendors?",
      answer:
        "We audit third-party dependencies using automated lockfile scanning (npm audit / pip-audit / Dependabot), prefer vetted cloud providers (AWS, GCP, Vercel), and keep third-party data sharing minimal.",
    },
    {
      question: "Where is client application data hosted?",
      answer:
        "Client applications and databases are deployed on the client's chosen cloud region (AWS, Google Cloud, Azure, or Vercel) under dedicated VPC, firewall, and IAM boundaries controlled by the project.",
    },
  ]

  return (
    <section className="py-20 bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Security <span className="gradient-text">FAQ</span>
            </h2>
            <p className="text-xl text-gray-300">
              Common questions about our security practices and how we protect your data.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-4 hover:bg-gray-700/30 transition-all text-left">
                  <span className="text-lg font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 pt-2 text-gray-300">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
