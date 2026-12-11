import type { Metadata } from "next"
import type { ReactNode } from "react"
import Script from "next/script"
import { getPageMetadata } from "@/lib/seo"

export const metadata: Metadata = getPageMetadata("/tools")

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Script
        id="adsense-tools"
        async
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4412692797128393"
        crossOrigin="anonymous"
      />
      {children}
    </>
  )
}
