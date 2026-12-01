"use client"

import { useState, type FormEvent } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NewsletterFormProps {
  variant?: "compact" | "banner"
  source?: string
}

/**
 * Shared newsletter subscription form backed by /api/send-email.
 */
export default function NewsletterForm({ variant = "compact", source = "Website Newsletter" }: NewsletterFormProps) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [feedback, setFeedback] = useState("")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error")
      setFeedback("Please enter a valid email address.")
      return
    }

    setStatus("loading")
    setFeedback("")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Newsletter Subscriber",
          replyTo: trimmed,
          subject: `Newsletter Subscription (${source})`,
          message: `New newsletter subscription request from: ${trimmed}\nSource: ${source}`,
        }),
      })

      if (!response.ok) {
        throw new Error("Subscription failed")
      }

      setStatus("success")
      setFeedback("Subscribed! We'll share new engineering guides and updates with you.")
      setEmail("")
    } catch {
      setStatus("error")
      setFeedback("Could not subscribe right now. Please try again or email info@rayonweb.com.")
    }
  }

  if (variant === "banner") {
    return (
      <div className="max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4" noValidate>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
            required
            disabled={status === "loading"}
            className="bg-gray-800 border-gray-700 text-white py-6 px-4 rounded-full"
          />
          <Button
            type="submit"
            disabled={status === "loading"}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-6 px-6 rounded-full"
          >
            {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
          </Button>
        </form>
        {feedback ? (
          <p
            role="status"
            className={`mt-3 text-sm flex items-center justify-center gap-1.5 ${
              status === "success" ? "text-emerald-300" : "text-rose-300"
            }`}
          >
            {status === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : null}
            <span>{feedback}</span>
          </p>
        ) : null}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        aria-label="Email address"
        required
        disabled={status === "loading"}
        className="flex h-11 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-base text-white ring-offset-background placeholder:text-slate-400/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-950 focus-visible:border-cyan-300/60 md:text-sm"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:from-cyan-400 hover:to-blue-500 active:scale-[0.98] disabled:opacity-60"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
      </button>
      {feedback ? (
        <p role="status" className={`text-xs ${status === "success" ? "text-emerald-300" : "text-rose-300"}`}>
          {feedback}
        </p>
      ) : null}
    </form>
  )
}
