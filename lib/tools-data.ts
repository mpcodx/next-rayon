export interface ToolCatalogItem {
  slug: string
  href: string
  title: string
  badge: string
  summary: string
  highlights: string[]
}

export interface ToolReferenceGuide {
  heading: string
  intro: string
  sections: {
    title: string
    paragraphs: string[]
    bullets?: string[]
  }[]
  faqs: { question: string; answer: string }[]
}

export const toolsCatalog: ToolCatalogItem[] = [
  {
    slug: "schema-markup-generator",
    href: "/tools/schema-markup-generator",
    title: "JSON-LD Schema Markup Generator",
    badge: "SEO & AEO",
    summary:
      "Generate valid Schema.org JSON-LD for Article, FAQPage, Organization, SoftwareApplication, and BreadcrumbList with instant copy and Next.js script snippets.",
    highlights: ["Live JSON validation", "XSS-safe serialization guide", "Next.js App Router ready"],
  },
  {
    slug: "llms-txt-generator",
    href: "/tools/llms-txt-generator",
    title: "llms.txt & AI Crawler Policy Builder",
    badge: "GEO & AI Search",
    summary:
      "Build a standardized /llms.txt directory alongside tailored robots.txt rules for GPTBot, ClaudeBot, PerplexityBot, Google-Extended, and Applebot-Extended.",
    highlights: ["Markdown /llms.txt export", "Per-bot robots.txt builder", "One-click download"],
  },
  {
    slug: "core-web-vitals-budget",
    href: "/tools/core-web-vitals-budget",
    title: "Core Web Vitals & Performance Budget Calculator",
    badge: "Performance",
    summary:
      "Model how JavaScript bundle weight, hero image size, TTFB, and third-party scripts impact mobile LCP, INP, and CLS targets before shipping to production.",
    highlights: ["4G mobile latency modeling", "LCP / INP / CLS risk grading", "Actionable Next.js checklist"],
  },
  {
    slug: "project-estimator",
    href: "/tools/project-estimator",
    title: "Software Architecture & MVP Scope Estimator",
    badge: "Planning",
    summary:
      "Select product type, authentication, billing, AI/RAG workflows, and QA automation tiers to generate a realistic sprint roadmap, stack choice, and risk checklist.",
    highlights: ["Sprint phase breakdown", "Recommended architecture stack", "Hidden complexity warnings"],
  },
]

export const toolGuides: Record<string, ToolReferenceGuide> = {
  "schema-markup-generator": {
    heading: "Implementing Structured Data Safely in Production",
    intro:
      "Search engines and AI answer engines rely on explicit JSON-LD graphs to distinguish organizations, authors, software products, and question-answer pairs without guessing from visual layout.",
    sections: [
      {
        title: "Why JSON-LD Beats Microdata for Modern Web Apps",
        paragraphs: [
          "Unlike inline Microdata attributes scattered across JSX elements, JSON-LD decouples semantic entity graphs from UI styling. Refactors to Tailwind classes or component wrappers never accidentally break your Schema.org properties.",
          "Google Search explicitly recommends JSON-LD as the preferred structured-data format. When rendered in Server Components, the metadata arrives in the initial HTML payload without waiting for client hydration.",
        ],
        bullets: [
          "Match every JSON-LD claim to visible text on the page—never mark up hidden FAQs or fabricated ratings.",
          "Use stable @id URIs (e.g. https://example.com/#organization) so Article, WebPage, and BreadcrumbList nodes reference one canonical entity.",
          "Escape '<' as \\u003c when serializing JSON inside <script type=\"application/ld+json\"> to prevent </script> injection.",
        ],
      },
      {
        title: "Common Schema Validation Mistakes",
        paragraphs: [
          "Teams frequently ship trailing commas, relative image paths instead of absolute HTTPS URLs, or ISO-8601 date strings missing timezone offsets.",
          "Before deploying, test representative URLs in Google's Rich Results Test and verify canonical URLs align with your sitemap.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does adding JSON-LD automatically guarantee rich snippets in Google?",
        answer:
          "No. Valid structured data makes a page eligible for rich results and helps search and AI parsers understand entities unambiguously, but Google decides whether to display rich features based on query intent and overall page quality.",
      },
      {
        question: "Should I put FAQPage schema on every page?",
        answer:
          "Only include FAQPage schema on pages that visibly display the exact questions and answers to users, and avoid duplicating identical FAQ blocks across dozens of thin pages.",
      },
      {
        question: "How do I serialize JSON-LD safely in Next.js App Router?",
        answer:
          "Use JSON.stringify(schema).replace(/</g, \"\\\\u003c\") inside a Server Component <script type=\"application/ld+json\"> tag so dynamic strings cannot prematurely close the script element.",
      },
    ],
  },
  "llms-txt-generator": {
    heading: "Structuring /llms.txt and AI Crawler Controls",
    intro:
      "Modern discovery spans traditional search indexes and retrieval-augmented AI systems. Publishing a concise /llms.txt index paired with intentional robots.txt directives gives crawlers a clean map of your authoritative documentation.",
    sections: [
      {
        title: "What Belongs in /llms.txt",
        paragraphs: [
          "An effective llms.txt file is short, markdown-structured, and strictly curated. Rather than dumping every marketing or legal URL, list your canonical product documentation, technical guides, pricing/service overview, and primary engineering articles with one-sentence summaries.",
          "Keep descriptions factual and free of marketing fluff—retrieval pipelines rank direct declarative statements higher than vague superlatives.",
        ],
        bullets: [
          "Include an H1 site name and a blockquote summary defining what your organization builds.",
          "Group links under clear H2 sections (Core Documentation, Engineering Guides, Tools, Reference).",
          "Serve /llms.txt with text/plain or text/markdown UTF-8 headers and keep canonical URLs consistent (always www or apex).",
        ],
      },
      {
        title: "Granular robots.txt Bot Governance",
        paragraphs: [
          "Search indexing bots (such as OAI-SearchBot or PerplexityBot) power live citation links, while model-training crawlers (such as Google-Extended or GPTBot) may serve training pipelines depending on publisher preferences.",
          "Separating User-agent blocks lets engineering teams explicitly allow search/citation access while controlling training or private portal paths (/admin, /api, /account).",
        ],
      },
    ],
    faqs: [
      {
        question: "Is /llms.txt an official W3C standard?",
        answer:
          "llms.txt is an open community specification proposed for providing LLM-friendly markdown entry points to websites. While not every crawler consumes it yet, it is lightweight to maintain and increasingly adopted by documentation and developer tools.",
      },
      {
        question: "Should /llms.txt replace sitemap.xml?",
        answer:
          "No. Keep sitemap.xml as your authoritative XML index for Googlebot, Bingbot, and search crawlers, and use /llms.txt as a curated, high-signal markdown overview.",
      },
      {
        question: "Why should I block /api and private routes in robots.txt?",
        answer:
          "Blocking internal API routes, admin panels, and search-parameter variations prevents crawl budget waste and keeps non-editorial URLs out of search snippets.",
      },
    ],
  },
  "core-web-vitals-budget": {
    heading: "Setting Realistic Core Web Vitals Performance Budgets",
    intro:
      "Core Web Vitals measure real-user experience across loading (LCP), interactivity (INP), and visual stability (CLS). Establishing explicit byte and script budgets prevents performance regressions before code merges.",
    sections: [
      {
        title: "Google's Good Thresholds (75th Percentile Mobile)",
        paragraphs: [
          "Passing Core Web Vitals requires meeting targets at the 75th percentile of real mobile visitors—not just running a single warm-cache desktop Lighthouse check on fiber Wi-Fi.",
          "LCP should stay at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.10. Third-party tag managers, unoptimized hero images, and oversized client JavaScript bundles are the three most common causes of mobile regressions.",
        ],
        bullets: [
          "Keep initial route-level client JavaScript under 150–180 KB gzipped so hydration does not stall main-thread input.",
          "Mark only the single above-the-fold hero image with priority/fetchPriority=\"high\", and compress it under 150 KB in WebP or AVIF.",
          "Defer non-critical analytics, chat widgets, and ad scripts until after initial hydration or first user interaction.",
        ],
      },
      {
        title: "Using Budgets in CI/CD",
        paragraphs: [
          "Once you establish target budgets for JS weight, hero media, and TTFB, track Next.js build output sizes and Lighthouse CI assertions on pull requests so single dependency additions do not silently double bundle weight.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does INP fail even when LCP looks fast?",
        answer:
          "Interaction to Next Paint (INP) measures main-thread responsiveness during clicks, taps, and typing. Heavy React hydration, synchronous analytics handlers, or unvirtualized long lists can freeze the main thread even after the hero image paints.",
      },
      {
        question: "How much does Time to First Byte (TTFB) affect LCP?",
        answer:
          "Directly. The browser cannot begin downloading the LCP image or stylesheets until the HTML document arrives. Keeping TTFB under 200–400 ms via edge caching or static/ISR rendering leaves healthy headroom for asset download and paint.",
      },
      {
        question: "What causes unexpected Cumulative Layout Shift (CLS)?",
        answer:
          "Images or embeds rendered without explicit width/height or aspect-ratio CSS, late-loading web fonts without font-display: swap fallback metrics, and banners injected above existing content.",
      },
    ],
  },
  "project-estimator": {
    heading: "How Engineering Teams Scope Software Projects Accurately",
    intro:
      "Software timelines slip when teams estimate only visible UI screens and overlook authentication edge cases, webhook reconciliation, role permissions, CI/CD pipelines, and QA testing.",
    sections: [
      {
        title: "The Hidden 40% of Production Scope",
        paragraphs: [
          "A clickable prototype might show 12 screens, yet production readiness requires database migrations, input validation, rate limiting, error recovery, email notifications, observability, and staging environments.",
          "Separating an initial MVP release (Milestone 1) from Phase 2 enhancements keeps launch velocity high without cutting corners on security or data integrity.",
        ],
        bullets: [
          "Treat payments, third-party CRM syncs, and AI retrieval accuracy as dedicated integration milestones with buffer for sandbox testing.",
          "Allocate 15–20% of sprint capacity to automated tests, cross-device QA, and performance profiling before production cutover.",
          "Keep scope modular: launch core workflows cleanly first, then layer analytics dashboards or secondary integrations.",
        ],
      },
      {
        title: "Choosing Between Fixed Scope and Iterative Sprints",
        paragraphs: [
          "Fixed-scope pricing works well when requirements, APIs, and designs are already locked. Iterative weekly or bi-weekly sprints fit evolving SaaS products and AI features where user feedback shapes priorities.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why do AI/LLM features add QA and evaluation time?",
        answer:
          "Unlike deterministic CRUD endpoints, LLM and RAG workflows require document chunking tuning, prompt versioning, guardrail checks, and golden-dataset evaluation so accuracy holds across edge-case queries.",
      },
      {
        question: "What is the fastest way to de-risk a new software build?",
        answer:
          "Start with a 1–2 week discovery and technical architecture phase that locks down user roles, data schema, third-party API limits, and wireframes before full-stack implementation begins.",
      },
      {
        question: "Should startups build native mobile apps or cross-platform first?",
        answer:
          "Most startups ship faster with a responsive web app or a single cross-platform React Native / Flutter codebase unless they rely on specialized hardware APIs or heavy platform-specific graphics.",
      },
    ],
  },
}
