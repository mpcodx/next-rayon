export type Project = {
  slug: string
  title: string
  category: string
  summary: string
  image: string
  liveUrl?: string
  overview: string[]
  challenges: string[]
  approach: string[]
  solution: string[]
  architectureHighlights: { label: string; detail: string }[]
  outcomes: string[]
  techStack: string[]
  services: { name: string; href: string }[]
}

export const projects: Project[] = [
  {
    slug: "allen-and-unwin",
    title: "Allen & Unwin",
    category: "Web Development",
    summary:
      "Publisher website for Allen & Unwin, supporting books, authors, educators, media, events, and submission resources.",
    image: "/projects/p1.png?height=600&width=800",
    overview: [
      "Allen & Unwin is a renowned publishing company founded in 1911 when Sir Stanley Unwin acquired a controlling stake in George Allen & Co., with a catalog spanning literary fiction, non-fiction, academic titles, and trade publishing.",
      "Its web platform serves as a multi-stakeholder hub connecting general readers, booksellers, educators, media representatives, and submitting authors across thousands of catalog records.",
    ],
    challenges: [
      "Navigation needed to serve six distinct visitor personas (readers, trade booksellers, educators, media, authors, and manuscript submitters) without creating deep, confusing menu trees.",
      "Large backlist and frontlist book catalogs required fast faceted discovery by imprint, category, release window, and author without sluggish database queries.",
      "Editorial and publicity teams needed self-serve blocks for seasonal campaigns, media kits, reading notes, and author event listings.",
    ],
    approach: [
      "Audited top user journeys and restructured top-level information architecture around core audience tasks rather than internal organizational silos.",
      "Modeled typed book, author, imprint, and event relationships so cross-links (e.g., author page -> titles -> educator resources) stay consistent automatically.",
      "Adopted static/incremental rendering with responsive image sizing to keep catalog and title detail pages fast on mobile devices.",
    ],
    solution: [
      "Engineered responsive catalog listing, title detail, author biography, media resource, and submission guidance templates.",
      "Built reusable editorial components for campaign spotlights, reading guides, and trade promotional blocks.",
      "Added structured metadata and semantic breadcrumb hierarchies across book and author routes to improve organic discovery.",
    ],
    architectureHighlights: [
      {
        label: "Catalog Information Model",
        detail: "Normalized relationships connecting ISBN editions, authors, imprints, teaching notes, and publicity events.",
      },
      {
        label: "Performance & Image Delivery",
        detail: "Cover art rendered with responsive srcset sizing and aspect-ratio containers to eliminate CLS during catalog scrolling.",
      },
      {
        label: "Editorial Governance",
        detail: "Reusable page modules with strict field contracts so marketing updates preserve layout consistency.",
      },
    ],
    outcomes: [
      "Unified reader, trade, educator, media, and author workflows under one maintainable web architecture.",
      "Cleaner title and author discovery pathways across backlist and new-release catalogs.",
      "Reduced engineering dependency for routine campaign and event updates.",
    ],
    techStack: ["Next.js", "TypeScript", "CMS Structure", "Book Catalog", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "allen-and-unwin-aotearoa-nz",
    title: "Allen & Unwin Aotearoa NZ",
    category: "Web Development",
    summary:
      "Publisher website for Allen & Unwin Aotearoa NZ, highlighting fiction, non-fiction, children's books, prizes, and local voices.",
    image: "/projects/p2.png?height=600&width=800",
    overview: [
      "Allen & Unwin Aotearoa NZ is a leading New Zealand publisher recognized for diverse fiction, non-fiction, and children's literature alongside flagship literary programs such as the Allen & Unwin Aotearoa NZ Fiction Prize.",
      "The digital platform needed to celebrate regional New Zealand storytelling while sharing underlying catalog, media, and submission maintainability.",
    ],
    challenges: [
      "Balancing regional editorial identity (NZ titles, local authors, literary prizes) with consistent cross-catalog metadata standards.",
      "Supporting campaign spikes around prize shortlists, submission windows, and book launches without manual layout rebuilds.",
      "Keeping title discovery effortless across readers, librarians, teachers, and booksellers on mobile networks.",
    ],
    approach: [
      "Created region-specific landing modules for New Zealand imprints, awards, and featured authors on top of shared catalog primitives.",
      "Designed modular announcement and prize-timeline blocks that publicity teams can toggle per campaign cycle.",
      "Applied consistent accessibility, contrast, and semantic HTML patterns across all catalog and submission pages.",
    ],
    solution: [
      "Delivered a responsive publisher web experience with dedicated fiction, non-fiction, children's, and prize pathways.",
      "Built reusable listing cards, campaign banners, and author spotlight templates tailored to Aotearoa NZ publishing programs.",
      "Structured submission guidance and media contact routes to cut down misrouted inquiries.",
    ],
    architectureHighlights: [
      {
        label: "Shared Component Primitives",
        detail: "Composable catalog cards and detail templates tailored with Aotearoa NZ editorial taxonomy.",
      },
      {
        label: "Campaign Readiness",
        detail: "Configurable hero and shortlist modules designed for annual literary prize cycles and seasonal releases.",
      },
      {
        label: "Structured Discovery",
        detail: "Clean URL hierarchy and metadata supporting organic search for regional authors and ISBN titles.",
      },
    ],
    outcomes: [
      "Dedicated digital showcase for New Zealand writers, literary awards, and regional catalog releases.",
      "Streamlined discovery for trade, media, educators, and manuscript submitters.",
      "Consistent editorial patterns enabling rapid campaign launches without layout regressions.",
    ],
    techStack: ["Next.js", "TypeScript", "CMS Structure", "Book Catalog", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "murdoch-books",
    title: "Murdoch Books",
    category: "Web Development",
    summary:
      "Publisher website for Murdoch Books, an Australian publisher specializing in visually rich gardening, cookery, and lifestyle titles.",
    image: "/projects/p3.png?height=600&width=800",
    overview: [
      "Murdoch Books is an Australian lifestyle publisher established in the early 1990s, renowned for visually driven cookery, gardening, food culture, and design books.",
      "Because visual photography is central to the brand's appeal, the website had to showcase high-resolution cover and spread imagery without compromising mobile load performance.",
    ],
    challenges: [
      "Rendering image-heavy cookery and lifestyle catalogs quickly on mobile devices without hurting Largest Contentful Paint (LCP).",
      "Separating browsing pathways for consumer readers, retail booksellers, media reviewers, and prospective authors.",
      "Enabling marketing teams to feature seasonal collections (e.g., summer entertaining, gardening guides) dynamically.",
    ],
    approach: [
      "Built an image optimization pipeline using responsive formats (WebP/AVIF), lazy-loading below-the-fold spreads, and explicit aspect ratios.",
      "Structured category-first browsing around cookery, gardening, lifestyle, and new releases.",
      "Standardized reusable collection and featured-title blocks for seasonal merchandising.",
    ],
    solution: [
      "Implemented responsive visual catalog templates, category landing hubs, and clean title-detail spreads.",
      "Created dedicated media, bookseller, and submission sections with clear downloadable/reference pathways.",
      "Tuned asset caching and static generation to keep visual browsing crisp across devices.",
    ],
    architectureHighlights: [
      {
        label: "Media-First Optimization",
        detail: "Priority-loaded hero covers paired with lazy-decoded gallery grids to protect LCP and bandwidth.",
      },
      {
        label: "Lifestyle Taxonomy",
        detail: "Curated category hubs connecting seasonal collections, authors, and new-release schedules.",
      },
      {
        label: "Modular Merchandising",
        detail: "Flexible featured-collection components allowing editors to rotate seasonal themes rapidly.",
      },
    ],
    outcomes: [
      "Fast, visually engaging storefront-style discovery for cookery, gardening, and lifestyle publishing.",
      "Clear separation of consumer browsing from bookseller, media, and author resources.",
      "Maintainable seasonal campaign architecture with consistent responsive polish.",
    ],
    techStack: ["Next.js", "TypeScript", "Image Optimization", "CMS Structure", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "australian-copyright-council",
    title: "Australian Copyright Council",
    category: "Web Development",
    summary:
      "Website for an independent, not-for-profit Community Legal Service dedicated to copyright law education and access.",
    image: "/projects/p4.png?height=600&width=800",
    overview: [
      "Established in 1968 alongside the Australian Copyright Act 1968 (Cth), the Australian Copyright Council (ACC) is an independent, not-for-profit Community Legal Service advancing public understanding of copyright law.",
      "The website serves creators, educators, libraries, businesses, and legal practitioners seeking accurate information sheets, training programs, publications, and advisory pathways.",
    ],
    challenges: [
      "Translating dense legal guidance, fact sheets, and legislative updates into clear, scannable web navigation for non-lawyer creators.",
      "Meeting high accessibility expectations (readable typography, keyboard navigation, clear link contrast) for a public legal service.",
      "Organizing publications, training events, and legal advisory links so visitors reach authoritative answers quickly.",
    ],
    approach: [
      "Designed intent-driven taxonomy grouping resources by creator role and copyright topic rather than internal department names.",
      "Enforced strict heading hierarchy, accessible contrast ratios, and distraction-free reading layouts for long-form legal guides.",
      "Built modular resource cards and publication blocks for ongoing legislative and educational updates.",
    ],
    solution: [
      "Delivered an accessible, responsive public-education portal covering information sheets, publications, training, and legal service details.",
      "Simplified navigation menus and internal cross-linking between related copyright topics.",
      "Structured reusable content sections so legal educators can publish updated guidance reliably.",
    ],
    architectureHighlights: [
      {
        label: "Accessible Reading UX",
        detail: "Semantic landmarks, keyboard-friendly navigation, and high-contrast long-form typography.",
      },
      {
        label: "Topic & Audience Taxonomy",
        detail: "Cross-linked fact sheets, training sessions, and publications organized by practical user questions.",
      },
      {
        label: "Content Durability",
        detail: "Structured templates supporting periodic statutory updates without layout drift.",
      },
    ],
    outcomes: [
      "Clearer public access to authoritative Australian copyright education and legal service information.",
      "Improved discoverability of training workshops, publications, and topic guides.",
      "Accessible, maintainable web foundation aligned with community legal service trust.",
    ],
    techStack: ["Next.js", "TypeScript", "CMS Structure", "Accessible UI", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "affirm-press",
    title: "Affirm Press",
    category: "Web Development",
    summary:
      "Publisher website for Affirm Press, a Melbourne-based publisher dedicated to great Australian stories, big ideas, and engaging authors.",
    image: "/projects/p5.png?height=600&width=800",
    overview: [
      "Affirm Press is a Melbourne-based publishing house celebrated for commercial non-fiction, compelling fiction, children's titles, and championing Australian voices.",
      "The website acts as both a reader discovery catalog and an industry touchpoint for authors, literary agents, media, and booksellers.",
    ],
    challenges: [
      "Conveying a distinctive editorial personality while keeping book catalog browsing, metadata, and purchase/trade links structured and fast.",
      "Supporting frequent seasonal releases, author spotlights, and open manuscript submission windows.",
      "Maintaining clean responsive cards across varied book cover proportions and campaign graphics.",
    ],
    approach: [
      "Paired expressive editorial showcase modules with predictable, schema-driven catalog grids.",
      "Organized clear top-level routes for books, authors, news/campaigns, submissions, and trade contacts.",
      "Built reusable announcement and featured-title components so marketing updates stay fast.",
    ],
    solution: [
      "Engineered responsive publisher templates covering new releases, author bios, category hubs, and submission pages.",
      "Implemented consistent cover-image framing, readable typographic scales, and clean internal linking between books and authors.",
      "Provided structured content patterns supporting rapid campaign rollouts.",
    ],
    architectureHighlights: [
      {
        label: "Editorial + Catalog Balance",
        detail: "Flexible storytelling sections integrated cleanly with structured ISBN/author catalog queries.",
      },
      {
        label: "Responsive Cover Grids",
        detail: "Consistent card geometry and optimized image loading across desktop and mobile viewports.",
      },
      {
        label: "Campaign Agility",
        detail: "Self-contained feature blocks for new releases, awards, and submission calls.",
      },
    ],
    outcomes: [
      "Cohesive digital home reflecting Affirm Press's editorial voice and Australian catalog.",
      "Direct, intuitive pathways for readers, writers, trade partners, and media.",
      "Faster editorial publishing cadence via reusable content templates.",
    ],
    techStack: ["Next.js", "TypeScript", "CMS Structure", "Book Catalog", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "banking-quest",
    title: "Banking Quest",
    category: "Web Development",
    summary:
      "IIBF-accredited online banking education platform empowering banking professionals across India with courses, batches, and mock tests.",
    image: "/projects/p6.png?height=600&width=800",
    overview: [
      "Banking Quest is an IIBF-accredited online banking education platform serving banking professionals and aspirants across India with specialized certifications, live batches, mock exams, tutorials, and enterprise training programs.",
      "The platform needed high availability during exam-prep peaks while keeping course discovery, batch schedules, and learning tools simple on mobile connections.",
    ],
    challenges: [
      "Structuring dozens of specialized banking certifications, live batch timetables, mock tests, and tutorials without overwhelming learners.",
      "Supporting high concurrent usage during exam preparation windows and live workshop enrollments.",
      "Communicating institutional credibility (IIBF accreditation, faculty expertise, corporate training) clearly above the fold.",
    ],
    approach: [
      "Streamlined primary navigation around learner intent: Courses, Live Batches, Mock Tests, Tutorials, Events, and Enterprise Training.",
      "Designed mobile-first course cards displaying batch dates, eligibility, and enrollment actions cleanly.",
      "Separated static/cached informational pages from dynamic enrollment and assessment endpoints for predictable performance.",
    ],
    solution: [
      "Built responsive web interfaces for course catalogs, live batch schedules, mock test modules, tutorials, and enterprise inquiries.",
      "Created clear trust and accreditation indicators alongside conversion-ready enrollment flows.",
      "Structured reusable curriculum and event templates so academic teams publish new cohorts effortlessly.",
    ],
    architectureHighlights: [
      {
        label: "Learner-Intent Navigation",
        detail: "Task-focused pathways linking certification goals directly to active batches and practice mock tests.",
      },
      {
        label: "High-Concurrency Resilience",
        detail: "Cached public catalog shells decoupled from stateful assessment and enrollment APIs.",
      },
      {
        label: "Mobile-First Readability",
        detail: "Compact syllabus accordions and low-payload assets tailored for learners across tier-2/3 networks.",
      },
    ],
    outcomes: [
      "Clearer learner journeys from certification discovery to live batch enrollment and mock-test practice.",
      "Scalable content foundation supporting ongoing courses, workshops, articles, and enterprise cohorts.",
      "Reliable cross-device performance during peak exam preparation cycles.",
    ],
    techStack: ["Next.js", "TypeScript", "Learning Platform", "Responsive UI", "Technical SEO"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "LMS & Integration", href: "/services/lms-integration" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "dimo-book-publishing-software",
    title: "DiMO Book Publishing Software",
    category: "Web Development",
    summary:
      "Web-based book publishing SaaS platform for managing editorial workflows, catalogs, production tasks, and operational reporting.",
    image: "/projects/p7.png?height=600&width=800",
    overview: [
      "Book publishers juggle dozens of moving parts per title—editorial sign-offs, ISBN metadata, cover proofs, print schedules, and distribution readiness—often tracked across fragmented spreadsheets.",
      "DiMO Book Publishing Software provides a centralized web-based operational workspace tailored to publishing teams, editors, and production managers.",
    ],
    challenges: [
      "Modeling multi-stage publishing workflows without burying users under overly dense forms or nested menus.",
      "Supporting role-aware dashboards where editors, production leads, and executives see relevant statuses and overdue tasks immediately.",
      "Maintaining clean frontend state and API contracts as new reporting and workflow modules are added.",
    ],
    approach: [
      "Mapped end-to-end title production lifecycles into focused interface modules (Catalogs, Production Tasks, Status Transitions, Reporting).",
      "Built a shared table, filter, status-badge, and action-drawer component system for consistent keyboard and mouse workflows.",
      "Typed REST API integrations with optimistic UI feedback and explicit validation states.",
    ],
    solution: [
      "Delivered responsive SaaS application views featuring role-aware navigation, searchable title tables, and structured task drawers.",
      "Implemented reusable dashboard widgets for production bottlenecks, status tracking, and catalog readiness.",
      "Organized feature modules so future royalties, metadata feeds, or partner integrations plug in cleanly.",
    ],
    architectureHighlights: [
      {
        label: "Modular SaaS Architecture",
        detail: "Feature-sliced TypeScript modules decoupling UI tables/forms from typed REST API clients.",
      },
      {
        label: "Workflow State Clarity",
        detail: "Explicit stage transitions and task ownership indicators reducing editorial handoff ambiguity.",
      },
      {
        label: "Data-Dense Ergonomics",
        detail: "Fast client-side filtering, persistent column layouts, and scannable status pills.",
      },
    ],
    outcomes: [
      "Centralized production visibility across active book catalogs and team responsibilities.",
      "Faster feature iteration enabled by standardized table, filter, and form primitives.",
      "Dependable operational foundation ready for expanded reporting and third-party publishing feeds.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "SaaS Dashboard"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "playquiznow",
    title: "PlayQuizNow",
    category: "Web Development",
    summary:
      "Interactive quiz website engineered for rapid question transitions, category discovery, and low-CLS social traffic spikes.",
    image: "/projects/p8.png?height=600&width=800",
    overview: [
      "PlayQuizNow is an interactive web quiz platform designed for casual entertainment, repeat participation, and social sharing across mobile and desktop browsers.",
      "Social-driven quiz traffic arrives in sudden bursts on mobile connections, making lightweight payloads, instant question transitions, and zero layout shift critical.",
    ],
    challenges: [
      "Eliminating page-reload lag between quiz questions while keeping browser navigation and shareable result URLs clean.",
      "Preventing Cumulative Layout Shift (CLS) on mobile screens when loading quiz imagery and result summaries.",
      "Structuring quiz schemas so editorial contributors can publish new quizzes rapidly without touching frontend code.",
    ],
    approach: [
      "Separated lightweight quiz shell layouts from data-driven question/scoring payloads for instant step transitions.",
      "Enforced fixed aspect-ratio containers and preloaded active question media to keep interactions responsive.",
      "Created reusable category, quiz card, progress bar, and shareable result card templates.",
    ],
    solution: [
      "Built a responsive quiz web app with category filtering, smooth question progression, and instant scoring summaries.",
      "Implemented typed quiz JSON structures supporting multiple-choice, trivia, and personality/score-band formats.",
      "Optimized static caching and lightweight bundle sizing for fast mobile loading.",
    ],
    architectureHighlights: [
      {
        label: "Zero-Reload Quiz Engine",
        detail: "Client-side state machine managing question progression, scoring, and review states with minimal bundle overhead.",
      },
      {
        label: "Layout Stability",
        detail: "Explicit media dimensions and skeleton placeholders preventing CLS spikes during rapid taps.",
      },
      {
        label: "Template-Driven Publishing",
        detail: "Declarative quiz definitions enabling new categories and quizzes without UI engineering.",
      },
    ],
    outcomes: [
      "Smooth, mobile-friendly quiz completion flows with instant result feedback.",
      "Consistent visual stability under social-referral traffic bursts.",
      "Rapid content expansion through reusable schema-driven quiz templates.",
    ],
    techStack: ["Next.js", "TypeScript", "Quiz UI", "Static Caching", "Responsive UI"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "QA & Automation", href: "/services/qa-automation" },
    ],
  },
  {
    slug: "toolsy",
    title: "Toolsy",
    category: "Product Owner",
    summary:
      "Rayon Web's owned utility suite featuring 40+ free client-focused tools for SEO, AI workflows, developers, creators, and PDFs.",
    image: "/projects/toolsy.png?height=600&width=800",
    liveUrl: "https://www.toolsylab.xyz/",
    overview: [
      "Toolsy (toolsylab.xyz) is an in-house product developed and operated by Rayon Web Solutions, providing 40+ free utilities spanning SEO inspection, AI prompt/text helpers, developer formatters, PDF tasks, and media workflows.",
      "Instead of forcing users through sign-up walls or cluttered multi-step flows, each utility solves one focused task immediately in the browser.",
    ],
    challenges: [
      "Organizing 40+ distinct utilities across 10+ categories so users can search or browse to the right tool within two clicks.",
      "Keeping each tool route fast, client-responsive, and search-indexable with clear documentation and examples.",
      "Building a shared tool-shell architecture so new utilities ship quickly without duplicating layout, copy, or validation logic.",
    ],
    approach: [
      "Created a unified catalog taxonomy with instant keyword filtering, popular-tool shortcuts, and category hubs.",
      "Engineered composable tool-page shells pairing interactive client workspaces with explanatory documentation and FAQs.",
      "Prioritized browser-local execution wherever possible so files and snippets process instantaneously without server upload delays.",
    ],
    solution: [
      "Launched a scalable multi-category utility platform covering SEO, AI, developer, social, PDF, video, image, archive, and text tools.",
      "Implemented clean canonical metadata, searchable navigation, and consistent responsive controls across every utility.",
      "Added ongoing tool expansion pipelines grounded in user search demand and engineering utility.",
    ],
    architectureHighlights: [
      {
        label: "Composable Tool Shell",
        detail: "Shared input/output, copy-to-clipboard, validation, and documentation primitives across 40+ utilities.",
      },
      {
        label: "Client-First Execution",
        detail: "Browser-side text, JSON, SEO, and document operations minimizing latency and server overhead.",
      },
      {
        label: "Search-Ready Taxonomy",
        detail: "Intent-aligned category architecture and clean metadata supporting organic utility discovery.",
      },
    ],
    outcomes: [
      "Live owned product platform hosting 40+ free utilities across 10+ categories at toolsylab.xyz.",
      "Demonstrates Rayon Web's end-to-end product ownership from UX and SEO architecture to deployment.",
      "Serves as a testing ground for Core Web Vitals tuning and high-utility web engineering.",
    ],
    techStack: ["Next.js", "TypeScript", "AI Tools", "SEO Utilities", "PDF Tools"],
    services: [
      { name: "Web Development", href: "/services/web-development" },
      { name: "AI & Machine Learning", href: "/services/ai-ml" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
    ],
  },
]

const featuredProjectSlugs = ["allen-and-unwin", "banking-quest", "playquiznow"]

export const featuredProjects = featuredProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project))

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
