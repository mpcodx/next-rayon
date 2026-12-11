"use client"

import { useMemo, useState } from "react"
import { AlertTriangle, CheckCircle2, Gauge } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

type NetworkProfile = "fast4g" | "slow4g" | "wifi"

const networkProfiles: Record<NetworkProfile, { label: string; mbps: number; rttMs: number }> = {
  slow4g: { label: "Slow 4G (1.6 Mbps / 150ms RTT)", mbps: 1.6, rttMs: 150 },
  fast4g: { label: "Fast 4G (9 Mbps / 60ms RTT)", mbps: 9, rttMs: 60 },
  wifi: { label: "Broadband Wi-Fi (30 Mbps / 20ms RTT)", mbps: 30, rttMs: 20 },
}

export default function CwvBudgetClient() {
  const [network, setNetwork] = useState<NetworkProfile>("fast4g")
  const [ttfbMs, setTtfbMs] = useState(220)
  const [jsKb, setJsKb] = useState(180)
  const [heroImageKb, setHeroImageKb] = useState(140)
  const [thirdPartyScripts, setThirdPartyScripts] = useState(3)
  const [explicitDimensions, setExplicitDimensions] = useState(true)

  const analysis = useMemo(() => {
    const profile = networkProfiles[network]
    const bytesPerMs = (profile.mbps * 125) // 1 Mbps = 125 KB/s = 0.125 KB/ms -> *1000/1000
    const kbPerMs = Math.max(bytesPerMs / 1000, 0.1)

    const cssAndFontKb = 45
    const htmlDownloadMs = 20 / kbPerMs
    const lcpAssetDownloadMs = (heroImageKb + cssAndFontKb) / kbPerMs
    const renderBlockMs = thirdPartyScripts * 65 + Math.max(0, jsKb - 140) * 1.1
    const estimatedLcpMs = Math.round(ttfbMs + profile.rttMs + htmlDownloadMs + lcpAssetDownloadMs + renderBlockMs * 0.45)

    // INP estimate driven by JS hydration weight and 3P main-thread scripts
    const estimatedInpMs = Math.round(45 + jsKb * 0.48 + thirdPartyScripts * 28)

    // CLS risk
    const estimatedCls = explicitDimensions ? (thirdPartyScripts > 4 ? 0.08 : 0.03) : 0.19

    const lcpGrade = estimatedLcpMs <= 2500 ? "Good" : estimatedLcpMs <= 4000 ? "Needs Improvement" : "Poor"
    const inpGrade = estimatedInpMs <= 200 ? "Good" : estimatedInpMs <= 500 ? "Needs Improvement" : "Poor"
    const clsGrade = estimatedCls <= 0.1 ? "Good" : estimatedCls <= 0.25 ? "Needs Improvement" : "Poor"

    const recommendations: string[] = []
    if (ttfbMs > 300) {
      recommendations.push("Reduce TTFB below 250 ms using static generation (SSG), ISR caching, or edge CDN caching.")
    }
    if (jsKb > 180) {
      recommendations.push("Trim client JavaScript below 180 KB gzipped via Server Components and dynamic() lazy imports.")
    }
    if (heroImageKb > 160) {
      recommendations.push("Compress the LCP hero image below 150 KB using AVIF/WebP and set priority={true}.")
    }
    if (thirdPartyScripts > 2) {
      recommendations.push("Defer analytics, chat widgets, and marketing pixels until after initial hydration or user interaction.")
    }
    if (!explicitDimensions) {
      recommendations.push("Set explicit width/height or CSS aspect-ratio on all images, embeds, and dynamic banners to keep CLS < 0.1.")
    }
    if (recommendations.length === 0) {
      recommendations.push("All budgeted metrics fall inside Google's Good Core Web Vitals thresholds on this network profile.")
    }

    return {
      estimatedLcpMs,
      estimatedInpMs,
      estimatedCls,
      lcpGrade,
      inpGrade,
      clsGrade,
      recommendations,
    }
  }, [network, ttfbMs, jsKb, heroImageKb, thirdPartyScripts, explicitDimensions])

  const gradeBadge = (grade: string) => {
    if (grade === "Good") return "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
    if (grade === "Needs Improvement") return "border-amber-400/40 bg-amber-500/15 text-amber-300"
    return "border-rose-400/40 bg-rose-500/15 text-rose-300"
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-6">
        <div>
          <Label className="text-sm text-gray-200 mb-3 block">Network Simulation Profile</Label>
          <div className="grid grid-cols-1 gap-2">
            {(Object.keys(networkProfiles) as NetworkProfile[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setNetwork(key)}
                className={`rounded-xl px-4 py-2.5 text-left text-xs sm:text-sm font-medium border transition-colors ${
                  network === key
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-slate-900/60 border-white/10 text-gray-300 hover:border-white/25"
                }`}
              >
                {networkProfiles[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-300">
            <span>Server TTFB (Time to First Byte)</span>
            <span className="font-semibold text-cyan-300">{ttfbMs} ms</span>
          </div>
          <Slider value={[ttfbMs]} min={50} max={1200} step={25} onValueChange={([val]) => setTtfbMs(val)} />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-300">
            <span>Initial Client JS Payload (gzipped)</span>
            <span className="font-semibold text-cyan-300">{jsKb} KB</span>
          </div>
          <Slider value={[jsKb]} min={40} max={800} step={10} onValueChange={([val]) => setJsKb(val)} />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-300">
            <span>Hero / LCP Image Payload</span>
            <span className="font-semibold text-cyan-300">{heroImageKb} KB</span>
          </div>
          <Slider value={[heroImageKb]} min={20} max={1200} step={20} onValueChange={([val]) => setHeroImageKb(val)} />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-gray-300">
            <span>Render-Blocking / Eager 3rd-Party Scripts</span>
            <span className="font-semibold text-cyan-300">{thirdPartyScripts} scripts</span>
          </div>
          <Slider
            value={[thirdPartyScripts]}
            min={0}
            max={12}
            step={1}
            onValueChange={([val]) => setThirdPartyScripts(val)}
          />
        </div>

        <button
          type="button"
          onClick={() => setExplicitDimensions((prev) => !prev)}
          className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-xs sm:text-sm transition-colors ${
            explicitDimensions
              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
              : "border-amber-400/35 bg-amber-500/10 text-amber-200"
          }`}
        >
          <span>Explicit width/height &amp; font-display: swap configured</span>
          <span className="font-semibold">{explicitDimensions ? "YES" : "NO"}</span>
        </button>
      </div>

      <div className="lg:col-span-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl border border-white/15 p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400 font-medium">Estimated LCP</span>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${gradeBadge(analysis.lcpGrade)}`}>
                {analysis.lcpGrade}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{(analysis.estimatedLcpMs / 1000).toFixed(2)}s</p>
            <p className="text-xs text-gray-400 mt-1">Target &le; 2.50s</p>
          </div>

          <div className="glass-card rounded-2xl border border-white/15 p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400 font-medium">Estimated INP</span>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${gradeBadge(analysis.inpGrade)}`}>
                {analysis.inpGrade}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{analysis.estimatedInpMs} ms</p>
            <p className="text-xs text-gray-400 mt-1">Target &le; 200 ms</p>
          </div>

          <div className="glass-card rounded-2xl border border-white/15 p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400 font-medium">Estimated CLS</span>
              <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${gradeBadge(analysis.clsGrade)}`}>
                {analysis.clsGrade}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{analysis.estimatedCls.toFixed(2)}</p>
            <p className="text-xs text-gray-400 mt-1">Target &le; 0.10</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-white/15 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm uppercase tracking-wider">
            <Gauge className="h-4 w-4" />
            <span>Prioritized Optimization Actions</span>
          </div>
          <ul className="space-y-3">
            {analysis.recommendations.map((rec) => {
              const allGood = rec.startsWith("All budgeted")
              return (
                <li key={rec} className="flex items-start gap-3 text-sm text-gray-200 leading-relaxed">
                  {allGood ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-1" />
                  )}
                  <span>{rec}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
