"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

export default function SecurityCertifications() {
  const standards = [
    {
      name: "OWASP Top 10 & ASVS Alignment",
      description:
        "Application codebases are reviewed against OWASP Top 10 risks including injection, broken access control, SSRF, and insecure deserialization.",
      category: "Application Security",
    },
    {
      name: "Privacy-by-Design (GDPR & DPDP)",
      description:
        "Data minimization, explicit consent flows, encrypted PII storage, and clear retention policies built for GDPR and India DPDP readiness.",
      category: "Data Privacy",
    },
    {
      name: "SOC 2 & ISO 27001 Ready Workflows",
      description:
        "Engineering controls—audit logging, least-privilege IAM, branch protection, and change tracking—structured for client compliance programs.",
      category: "Engineering Governance",
    },
    {
      name: "Payment Gateway Best Practices",
      description:
        "Zero raw card-data storage using tokenized hosted checkouts (Stripe, Razorpay, PayPal) and webhook signature verification.",
      category: "Payment Flows",
    },
    {
      name: "Healthcare Data Architecture",
      description:
        "Tenant isolation, encrypted backups, and strict role-based access controls designed for teams building regulated healthcare systems.",
      category: "Access Control",
    },
    {
      name: "NIST-Informed Risk Controls",
      description:
        "Identify, protect, detect, and recover practices applied across cloud infrastructure, secrets management, and CI/CD pipelines.",
      category: "Infrastructure",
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
              Security <span className="gradient-text">Standards &amp; Compliance Readiness</span>
            </h2>
            <p className="text-xl text-gray-300">
              We engineer software around recognized security frameworks and privacy principles to support regulated and growth-stage teams.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {standards.map((item) => (
            <div
              key={item.name}
              className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-gray-700 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex justify-between items-start gap-3 mb-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/30 shrink-0">
                  {item.category}
                </Badge>
              </div>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 max-w-3xl mx-auto text-sm">
            When a client engagement requires formal third-party audit attestation (such as ISO 27001 or SOC 2), we align deployment controls, logging, and documentation with your external auditor&apos;s requirements.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
