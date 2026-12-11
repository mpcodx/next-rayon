"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Download, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface LinkEntry {
  section: string
  title: string
  url: string
  summary: string
}

const aiBots = [
  { id: "GPTBot", label: "GPTBot (OpenAI Training)" },
  { id: "OAI-SearchBot", label: "OAI-SearchBot (ChatGPT Search)" },
  { id: "ClaudeBot", label: "ClaudeBot (Anthropic)" },
  { id: "PerplexityBot", label: "PerplexityBot (Perplexity)" },
  { id: "Google-Extended", label: "Google-Extended (Gemini Training)" },
  { id: "Applebot-Extended", label: "Applebot-Extended (Apple Intelligence)" },
]

export default function LlmsGeneratorClient() {
  const [siteName, setSiteName] = useState("Acme Developer Docs")
  const [tagline, setTagline] = useState(
    "Developer documentation, API references, and architectural guides for building real-time cloud workflows.",
  )
  const [baseUrl, setBaseUrl] = useState("https://www.example.com")
  const [disallowPaths, setDisallowPaths] = useState("/api/, /admin/, /account/")
  const [botPolicies, setBotPolicies] = useState<Record<string, "allow" | "disallow">>({
    GPTBot: "allow",
    "OAI-SearchBot": "allow",
    ClaudeBot: "allow",
    PerplexityBot: "allow",
    "Google-Extended": "allow",
    "Applebot-Extended": "allow",
  })
  const [links, setLinks] = useState<LinkEntry[]>([
    {
      section: "Core Documentation",
      title: "Quickstart & Authentication",
      url: "https://www.example.com/docs/quickstart",
      summary: "API key provisioning, OAuth scopes, and first webhook verification.",
    },
    {
      section: "Engineering Guides",
      title: "Rate Limiting & Idempotency",
      url: "https://www.example.com/blog/rate-limiting-idempotency",
      summary: "Retry backoff patterns and idempotency keys for payment/API safety.",
    },
  ])
  const [copied, setCopied] = useState<"llms" | "robots" | null>(null)

  const llmsOutput = useMemo(() => {
    const grouped = new Map<string, LinkEntry[]>()
    for (const item of links) {
      if (!item.title.trim() || !item.url.trim()) continue
      const group = item.section.trim() || "Resources"
      const current = grouped.get(group) ?? []
      current.push(item)
      grouped.set(group, current)
    }

    const lines = [`# ${siteName.trim() || "Site Name"}`, `> ${tagline.trim()}`, ""]
    for (const [section, entries] of grouped.entries()) {
      lines.push(`## ${section}`)
      for (const entry of entries) {
        lines.push(`- [${entry.title.trim()}](${entry.url.trim()}): ${entry.summary.trim()}`)
      }
      lines.push("")
    }
    return lines.join("\n").trim()
  }, [siteName, tagline, links])

  const robotsOutput = useMemo(() => {
    const cleanBase = baseUrl.replace(/\/$/, "")
    const disallows = disallowPaths
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean)

    const blocks: string[] = ["User-agent: *", "Allow: /"]
    for (const path of disallows) {
      blocks.push(`Disallow: ${path}`)
    }
    blocks.push("")

    for (const bot of aiBots) {
      const mode = botPolicies[bot.id] ?? "allow"
      blocks.push(`User-agent: ${bot.id}`)
      if (mode === "allow") {
        blocks.push("Allow: /")
        blocks.push("Allow: /llms.txt")
      } else {
        blocks.push("Disallow: /")
      }
      blocks.push("")
    }

    blocks.push(`Sitemap: ${cleanBase}/sitemap.xml`)
    return blocks.join("\n")
  }, [baseUrl, disallowPaths, botPolicies])

  const handleCopy = async (kind: "llms" | "robots") => {
    await navigator.clipboard.writeText(kind === "llms" ? llmsOutput : robotsOutput)
    setCopied(kind)
    setTimeout(() => setCopied(null), 1800)
  }

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = filename
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="llms-site" className="text-xs text-gray-300 mb-1.5 block">
              Site / Product Name
            </Label>
            <Input
              id="llms-site"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="bg-slate-950/70 border-white/10"
            />
          </div>
          <div>
            <Label htmlFor="llms-base" className="text-xs text-gray-300 mb-1.5 block">
              Canonical Base URL
            </Label>
            <Input
              id="llms-base"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="bg-slate-950/70 border-white/10"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="llms-tagline" className="text-xs text-gray-300 mb-1.5 block">
            Concise Site Summary
          </Label>
          <Textarea
            id="llms-tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            rows={2}
            className="bg-slate-950/70 border-white/10"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm text-gray-200">Curated High-Signal Links</Label>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                setLinks((prev) => [...prev, { section: "Resources", title: "", url: "", summary: "" }])
              }
              className="border-white/15 text-xs"
            >
              <Plus className="h-3.5 w-3.5 mr-1" /> Add Entry
            </Button>
          </div>
          {links.map((entry, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-slate-900/60 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Input
                  value={entry.section}
                  onChange={(e) =>
                    setLinks((prev) => prev.map((r, i) => (i === idx ? { ...r, section: e.target.value } : r)))
                  }
                  placeholder="Section heading"
                  className="bg-slate-950/70 border-white/10 h-8 text-xs"
                />
                {links.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => setLinks((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-gray-400 hover:text-rose-400"
                    aria-label={`Remove link ${idx + 1}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Input
                  value={entry.title}
                  onChange={(e) =>
                    setLinks((prev) => prev.map((r, i) => (i === idx ? { ...r, title: e.target.value } : r)))
                  }
                  placeholder="Page Title"
                  className="bg-slate-950/70 border-white/10 h-9 text-xs"
                />
                <Input
                  value={entry.url}
                  onChange={(e) =>
                    setLinks((prev) => prev.map((r, i) => (i === idx ? { ...r, url: e.target.value } : r)))
                  }
                  placeholder="https://..."
                  className="bg-slate-950/70 border-white/10 h-9 text-xs"
                />
              </div>
              <Input
                value={entry.summary}
                onChange={(e) =>
                  setLinks((prev) => prev.map((r, i) => (i === idx ? { ...r, summary: e.target.value } : r)))
                }
                placeholder="One-sentence factual summary"
                className="bg-slate-950/70 border-white/10 h-9 text-xs"
              />
            </div>
          ))}
        </div>

        <div className="space-y-3 pt-2 border-t border-white/10">
          <Label htmlFor="robots-disallow" className="text-xs text-gray-300 block">
            Disallowed Private Paths (comma-separated)
          </Label>
          <Input
            id="robots-disallow"
            value={disallowPaths}
            onChange={(e) => setDisallowPaths(e.target.value)}
            className="bg-slate-950/70 border-white/10"
          />

          <Label className="text-xs text-gray-300 block pt-2">AI Crawler Access Policies</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {aiBots.map((bot) => {
              const mode = botPolicies[bot.id] ?? "allow"
              return (
                <button
                  key={bot.id}
                  type="button"
                  onClick={() =>
                    setBotPolicies((prev) => ({
                      ...prev,
                      [bot.id]: mode === "allow" ? "disallow" : "allow",
                    }))
                  }
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs text-left transition-colors ${
                    mode === "allow"
                      ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
                      : "border-rose-400/35 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  <span className="truncate pr-2">{bot.label}</span>
                  <span className="font-semibold uppercase shrink-0">{mode}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <div className="glass-card rounded-2xl border border-white/15 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">/llms.txt Preview</h2>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleCopy("llms")}
                className="border-white/15 text-xs"
              >
                {copied === "llms" ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                {copied === "llms" ? "Copied" : "Copy"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleDownload("llms.txt", llmsOutput)}
                className="border-white/15 text-xs"
              >
                <Download className="h-3.5 w-3.5 mr-1" /> Download
              </Button>
            </div>
          </div>
          <pre className="rounded-xl bg-slate-950/90 border border-white/10 p-4 text-xs text-gray-200 overflow-x-auto max-h-72 whitespace-pre-wrap">
            <code>{llmsOutput}</code>
          </pre>
        </div>

        <div className="glass-card rounded-2xl border border-white/15 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-300">/robots.txt Preview</h2>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleCopy("robots")}
                className="border-white/15 text-xs"
              >
                {copied === "robots" ? <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
                {copied === "robots" ? "Copied" : "Copy"}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => handleDownload("robots.txt", robotsOutput)}
                className="border-white/15 text-xs"
              >
                <Download className="h-3.5 w-3.5 mr-1" /> Download
              </Button>
            </div>
          </div>
          <pre className="rounded-xl bg-slate-950/90 border border-white/10 p-4 text-xs text-cyan-100 overflow-x-auto max-h-72">
            <code>{robotsOutput}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}
