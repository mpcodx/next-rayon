"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type SchemaType = "Article" | "FAQPage" | "Organization" | "SoftwareApplication"

interface FaqRow {
  question: string
  answer: string
}

export default function SchemaGeneratorClient() {
  const [schemaType, setSchemaType] = useState<SchemaType>("Article")
  const [copied, setCopied] = useState<"json" | "nextjs" | null>(null)

  // Shared / Article fields
  const [headline, setHeadline] = useState("Production-Grade Next.js Technical SEO Guide")
  const [description, setDescription] = useState(
    "Practical architecture patterns for App Router metadata, Core Web Vitals, and structured JSON-LD graphs.",
  )
  const [url, setUrl] = useState("https://www.example.com/blog/nextjs-technical-seo")
  const [imageUrl, setImageUrl] = useState("https://www.example.com/og-cover.png")
  const [authorName, setAuthorName] = useState("Engineering Team")
  const [publisherName, setPublisherName] = useState("Acme Software")
  const [datePublished, setDatePublished] = useState("2026-12-01")

  // Organization fields
  const [orgEmail, setOrgEmail] = useState("hello@example.com")
  const [orgLogo, setOrgLogo] = useState("https://www.example.com/logo.png")
  const [orgSocial, setOrgSocial] = useState("https://www.linkedin.com/company/example")

  // SoftwareApplication fields
  const [appCategory, setAppCategory] = useState("DeveloperApplication")
  const [operatingSystem, setOperatingSystem] = useState("Web, iOS, Android")
  const [appPrice, setAppPrice] = useState("0")
  const [appCurrency, setAppCurrency] = useState("USD")

  // FAQ rows
  const [faqRows, setFaqRows] = useState<FaqRow[]>([
    {
      question: "How does JSON-LD structured data help search engines?",
      answer:
        "JSON-LD explicitly declares entities such as organizations, articles, and FAQs so search and AI parsers extract facts accurately.",
    },
    {
      question: "Where should JSON-LD scripts be placed in Next.js?",
      answer: "Render <script type=\"application/ld+json\"> inside Server Components so it ships in the initial HTML document.",
    },
  ])

  const generatedObject = useMemo(() => {
    if (schemaType === "Article") {
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline,
        description,
        image: imageUrl ? [imageUrl] : undefined,
        datePublished,
        dateModified: datePublished,
        author: {
          "@type": "Person",
          name: authorName,
        },
        publisher: {
          "@type": "Organization",
          name: publisherName,
          logo: orgLogo
            ? {
                "@type": "ImageObject",
                url: orgLogo,
              }
            : undefined,
        },
        mainEntityOfPage: url,
      }
    }

    if (schemaType === "FAQPage") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqRows
          .filter((row) => row.question.trim() && row.answer.trim())
          .map((row) => ({
            "@type": "Question",
            name: row.question.trim(),
            acceptedAnswer: {
              "@type": "Answer",
              text: row.answer.trim(),
            },
          })),
      }
    }

    if (schemaType === "Organization") {
      return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: publisherName,
        url,
        logo: orgLogo,
        email: orgEmail,
        sameAs: orgSocial
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      }
    }

    return {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: headline,
      description,
      url,
      applicationCategory: appCategory,
      operatingSystem,
      offers: {
        "@type": "Offer",
        price: appPrice || "0",
        priceCurrency: appCurrency || "USD",
      },
    }
  }, [
    schemaType,
    headline,
    description,
    imageUrl,
    datePublished,
    authorName,
    publisherName,
    orgLogo,
    url,
    faqRows,
    orgEmail,
    orgSocial,
    appCategory,
    operatingSystem,
    appPrice,
    appCurrency,
  ])

  const jsonOutput = useMemo(() => JSON.stringify(generatedObject, null, 2), [generatedObject])

  const nextjsSnippet = useMemo(
    () => `<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(${jsonOutput}).replace(/</g, "\\\\u003c"),
  }}
/>`,
    [jsonOutput],
  )

  const handleCopy = async (kind: "json" | "nextjs") => {
    const text = kind === "json" ? jsonOutput : nextjsSnippet
    await navigator.clipboard.writeText(text)
    setCopied(kind)
    setTimeout(() => setCopied(null), 1800)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
        <div>
          <Label className="text-sm text-gray-200 mb-3 block">Schema Type</Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(["Article", "FAQPage", "Organization", "SoftwareApplication"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSchemaType(type)}
                className={`rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium border transition-colors ${
                  schemaType === type
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-900/60 border-white/10 text-gray-300 hover:border-white/25"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {schemaType === "FAQPage" ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-gray-200">Questions &amp; Answers</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setFaqRows((prev) => [...prev, { question: "", answer: "" }])}
                className="border-white/15 text-xs"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Question
              </Button>
            </div>
            {faqRows.map((row, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-slate-900/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-cyan-300">Question {idx + 1}</span>
                  {faqRows.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setFaqRows((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-gray-400 hover:text-rose-400"
                      aria-label={`Remove question ${idx + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
                <Input
                  value={row.question}
                  onChange={(e) =>
                    setFaqRows((prev) => prev.map((r, i) => (i === idx ? { ...r, question: e.target.value } : r)))
                  }
                  placeholder="Enter question..."
                  className="bg-slate-950/70 border-white/10"
                />
                <Textarea
                  value={row.answer}
                  onChange={(e) =>
                    setFaqRows((prev) => prev.map((r, i) => (i === idx ? { ...r, answer: e.target.value } : r)))
                  }
                  placeholder="Enter concise factual answer..."
                  rows={3}
                  className="bg-slate-950/70 border-white/10"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {schemaType !== "Organization" ? (
              <div>
                <Label htmlFor="schema-headline" className="text-xs text-gray-300 mb-1.5 block">
                  {schemaType === "SoftwareApplication" ? "Application Name" : "Article Headline"}
                </Label>
                <Input
                  id="schema-headline"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="bg-slate-950/70 border-white/10"
                />
              </div>
            ) : null}

            <div>
              <Label htmlFor="schema-publisher" className="text-xs text-gray-300 mb-1.5 block">
                {schemaType === "Organization" ? "Organization Name" : "Publisher / Organization"}
              </Label>
              <Input
                id="schema-publisher"
                value={publisherName}
                onChange={(e) => setPublisherName(e.target.value)}
                className="bg-slate-950/70 border-white/10"
              />
            </div>

            {schemaType !== "Organization" ? (
              <div>
                <Label htmlFor="schema-desc" className="text-xs text-gray-300 mb-1.5 block">
                  Description
                </Label>
                <Textarea
                  id="schema-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="bg-slate-950/70 border-white/10"
                />
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="schema-url" className="text-xs text-gray-300 mb-1.5 block">
                  Canonical Page URL
                </Label>
                <Input
                  id="schema-url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="bg-slate-950/70 border-white/10"
                />
              </div>
              <div>
                <Label htmlFor="schema-logo" className="text-xs text-gray-300 mb-1.5 block">
                  Logo / Brand Image URL
                </Label>
                <Input
                  id="schema-logo"
                  value={orgLogo}
                  onChange={(e) => setOrgLogo(e.target.value)}
                  className="bg-slate-950/70 border-white/10"
                />
              </div>
            </div>

            {schemaType === "Article" ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="schema-author" className="text-xs text-gray-300 mb-1.5 block">
                    Author Name
                  </Label>
                  <Input
                    id="schema-author"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="schema-date" className="text-xs text-gray-300 mb-1.5 block">
                    Publish Date
                  </Label>
                  <Input
                    id="schema-date"
                    type="date"
                    value={datePublished}
                    onChange={(e) => setDatePublished(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="schema-image" className="text-xs text-gray-300 mb-1.5 block">
                    Cover Image URL
                  </Label>
                  <Input
                    id="schema-image"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
              </div>
            ) : null}

            {schemaType === "Organization" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="schema-email" className="text-xs text-gray-300 mb-1.5 block">
                    Contact Email
                  </Label>
                  <Input
                    id="schema-email"
                    value={orgEmail}
                    onChange={(e) => setOrgEmail(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="schema-social" className="text-xs text-gray-300 mb-1.5 block">
                    Social Profiles (comma-separated)
                  </Label>
                  <Input
                    id="schema-social"
                    value={orgSocial}
                    onChange={(e) => setOrgSocial(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
              </div>
            ) : null}

            {schemaType === "SoftwareApplication" ? (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="schema-cat" className="text-xs text-gray-300 mb-1.5 block">
                    Category
                  </Label>
                  <Input
                    id="schema-cat"
                    value={appCategory}
                    onChange={(e) => setAppCategory(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="schema-price" className="text-xs text-gray-300 mb-1.5 block">
                    Price
                  </Label>
                  <Input
                    id="schema-price"
                    value={appPrice}
                    onChange={(e) => setAppPrice(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div>
                  <Label htmlFor="schema-currency" className="text-xs text-gray-300 mb-1.5 block">
                    Currency
                  </Label>
                  <Input
                    id="schema-currency"
                    value={appCurrency}
                    onChange={(e) => setAppCurrency(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
                <div className="sm:col-span-4">
                  <Label htmlFor="schema-os" className="text-xs text-gray-300 mb-1.5 block">
                    Operating Systems
                  </Label>
                  <Input
                    id="schema-os"
                    value={operatingSystem}
                    onChange={(e) => setOperatingSystem(e.target.value)}
                    className="bg-slate-950/70 border-white/10"
                  />
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <div className="lg:col-span-6 space-y-6">
        <div className="glass-card rounded-2xl border border-white/15 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">JSON-LD Output</h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleCopy("json")}
              className="border-white/15 text-xs"
            >
              {copied === "json" ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied === "json" ? "Copied" : "Copy JSON"}
            </Button>
          </div>
          <pre className="rounded-xl bg-slate-950/90 border border-white/10 p-4 text-xs text-gray-200 overflow-x-auto max-h-80">
            <code>{jsonOutput}</code>
          </pre>
        </div>

        <div className="glass-card rounded-2xl border border-white/15 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">Next.js Safe Script Snippet</h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => handleCopy("nextjs")}
              className="border-white/15 text-xs"
            >
              {copied === "nextjs" ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
              {copied === "nextjs" ? "Copied" : "Copy JSX"}
            </Button>
          </div>
          <pre className="rounded-xl bg-slate-950/90 border border-white/10 p-4 text-xs text-cyan-100 overflow-x-auto max-h-64">
            <code>{nextjsSnippet}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}
