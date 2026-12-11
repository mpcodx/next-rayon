export interface ArchitectureDecision {
  topic: string
  recommendation: string
  rationale: string
}

export interface SubServiceBlueprint {
  title: string
  overviewParagraphs: string[]
  architectureDecisions: ArchitectureDecision[]
  deliverables: string[]
  pitfalls: string[]
  relatedLinks: { label: string; href: string }[]
}

export const subServiceBlueprints: Record<string, SubServiceBlueprint> = {
  "/services/web-development/custom-website-design": {
    title: "Custom Website Architecture & Performance Engineering",
    overviewParagraphs: [
      "A custom business website succeeds when visual hierarchy, semantic HTML, and rendering speed work together. Rather than shipping bloated page-builder themes with megabytes of unused JavaScript, we structure pages around Server Components, predictable CSS layout grids, and strict Core Web Vitals budgets.",
      "Every page template is designed around buyer intent—clear above-the-fold value propositions, scannable proof blocks, accessible forms, and clean JSON-LD schema so search engines and AI answer engines parse your offerings accurately.",
    ],
    architectureDecisions: [
      {
        topic: "Rendering Strategy (SSG vs. ISR vs. SSR)",
        recommendation: "Static/ISR for marketing pages, SSR only for personalized routes",
        rationale:
          "Pre-rendering core landing pages minimizes Time to First Byte (TTFB < 200ms) while Incremental Static Regeneration lets editorial teams update copy without full redeploys.",
      },
      {
        topic: "Asset & Font Pipeline",
        recommendation: "Self-hosted variable fonts with next/image AVIF/WebP sizing",
        rationale:
          "Eliminates layout shift (CLS < 0.05) and third-party font blocking on mobile connections.",
      },
      {
        topic: "Accessibility & Semantic Structure",
        recommendation: "WCAG 2.1 AA contrast, keyboard focus states, and single-H1 landmarks",
        rationale:
          "Improves usability for all visitors while strengthening crawlability and snippet extraction.",
      },
    ],
    deliverables: [
      "Responsive component library built with Tailwind CSS and accessible primitives",
      "Technical SEO foundation: canonical URLs, OpenGraph metadata, XML sitemap, and JSON-LD schema",
      "Core Web Vitals baseline targeting LCP < 2.5s, INP < 200ms, and CLS < 0.1",
      "Spam-protected contact/lead capture forms with server-side validation",
      "Cross-browser verification across Chrome, Safari, Firefox, and mobile viewports",
    ],
    pitfalls: [
      "Shipping heavy hero carousels and unoptimized PNGs that degrade mobile LCP past 4 seconds.",
      "Using client-only rendering for primary marketing copy, hiding content from lightweight crawlers.",
      "Missing form validation or fallback error handling when email/CRM APIs time out.",
      "Launching without 301 redirect maps when replacing legacy URLs.",
    ],
    relatedLinks: [
      { label: "Modern Technical SEO Playbook for Next.js", href: "/blog/modern-technical-seo-nextjs-playbook-2026" },
      { label: "Core Web Vitals Budget Calculator", href: "/tools/core-web-vitals-budget" },
      { label: "Schema Markup Generator", href: "/tools/schema-markup-generator" },
    ],
  },
  "/services/web-development/ecommerce-solutions": {
    title: "Scalable Storefront & Checkout Engineering",
    overviewParagraphs: [
      "High-converting ecommerce platforms depend on sub-second catalog filtering, accurate inventory locking, and frictionless checkout flows. Slow facet queries or confusing shipping calculations directly drive cart abandonment.",
      "We engineer storefronts that decouple fast, cached catalog browsing from transactional cart, tax, and payment webhook pipelines—keeping product discovery instant even during promotional traffic spikes.",
    ],
    architectureDecisions: [
      {
        topic: "Catalog Search & Filtering",
        recommendation: "Indexed attribute filtering with URL-synced query parameters",
        rationale:
          "Allows buyers to share filtered views and prevents full-page reloads when toggling size, price, or category facets.",
      },
      {
        topic: "Checkout & Payment Reliability",
        recommendation: "Hosted tokenized checkout with idempotent server-side webhook reconciliation",
        rationale:
          "Keeps raw card data out of your servers while guaranteeing orders are never duplicated or dropped if a buyer closes their browser mid-redirect.",
      },
      {
        topic: "Inventory & Pricing Integrity",
        recommendation: "Server-computed totals and atomic stock reservation at checkout initiation",
        rationale:
          "Prevents race conditions on low-stock SKUs and eliminates client-side price tampering.",
      },
    ],
    deliverables: [
      "Fast product listing, variant selection, and faceted search workflows",
      "Persistent cart synchronization across guest and authenticated sessions",
      "Tokenized Stripe, Razorpay, or PayPal integration with verified order webhooks",
      "Automated transactional order confirmations, invoices, and status tracking",
      "Product and Offer JSON-LD structured data for rich search results",
    ],
    pitfalls: [
      "Trusting client-submitted cart prices instead of recalculating line items on the server.",
      "Triggering order fulfillment on the client success redirect rather than verified payment webhooks.",
      "Unindexed product filtering queries that lock the database under concurrent shoppers.",
      "Skipping abandoned-cart recovery or guest checkout options on mobile.",
    ],
    relatedLinks: [
      { label: "Next.js Performance Playbook", href: "/blog/nextjs-performance-playbook" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/web-development/cms-integration": {
    title: "Editorial CMS Architecture & Publishing Workflows",
    overviewParagraphs: [
      "Marketing and editorial teams need autonomy to publish landing pages, case studies, and articles without opening engineering tickets—while engineers need strict schema validation so content updates never break layouts.",
      "We integrate headless and hybrid CMS setups (Strapi, Sanity, Contentful, or hardened WordPress) with typed content models, draft previews, and on-demand cache revalidation.",
    ],
    architectureDecisions: [
      {
        topic: "Content Modeling",
        recommendation: "Modular structured blocks over raw HTML blobs",
        rationale:
          "Structured schemas enforce heading hierarchy, alt text, and SEO fields while keeping frontend rendering predictable.",
      },
      {
        topic: "Cache Invalidation",
        recommendation: "Webhook-driven on-demand ISR revalidation",
        rationale:
          "Editors see published updates within seconds without sacrificing static CDN edge caching.",
      },
      {
        topic: "Media Governance",
        recommendation: "Automatic image resizing, focal-point cropping, and alt-text enforcement",
        rationale:
          "Prevents multi-megabyte raw uploads from regressing page speed.",
      },
    ],
    deliverables: [
      "Typed CMS schemas for articles, landing pages, authors, and navigation",
      "Secure draft preview mode for editorial sign-off before publishing",
      "Webhook-triggered cache revalidation and sitemap updates",
      "Role-based editorial permissions (Author, Editor, Publisher)",
      "Migration scripts and redirect rules for legacy content imports",
    ],
    pitfalls: [
      "Letting editors paste inline styles from word processors that break dark/light theme typography.",
      "Exposing uncached CMS API calls directly in SSR request paths, causing slow TTFB.",
      "Missing required OpenGraph/meta description checks in CMS publishing workflows.",
      "No fallback values when optional CMS fields are left blank.",
    ],
    relatedLinks: [
      { label: "Generative Engine Optimization (GEO) Guide", href: "/blog/generative-engine-optimization-geo-aeo-guide-2026" },
      { label: "Schema Markup Generator", href: "/tools/schema-markup-generator" },
    ],
  },
  "/services/app-development/mobile-apps": {
    title: "Native iOS & Android Engineering Standards",
    overviewParagraphs: [
      "Native mobile applications excel when products rely heavily on device hardware, background location, biometric security, offline persistence, or platform-native UI fluidity.",
      "We build Swift (iOS) and Kotlin (Android) applications around clean MVVM/UDF architectures, resilient network retry queues, and automated store-release pipelines.",
    ],
    architectureDecisions: [
      {
        topic: "Offline Persistence & Sync",
        recommendation: "Local-first storage (CoreData/SwiftData or Room) with background conflict resolution",
        rationale:
          "Users on spotty cellular connections continue working without data loss or frozen UI spinners.",
      },
      {
        topic: "API Security & Auth",
        recommendation: "OAuth 2.0 + PKCE with Keychain/EncryptedSharedPreferences token storage",
        rationale:
          "Protects session credentials at rest and supports seamless token rotation.",
      },
      {
        topic: "Telemetry & Crash Diagnostics",
        recommendation: "Symbolicated crash reporting with breadcrumb network tracing",
        rationale:
          "Turns vague user reports into reproducible stack traces tied to exact app versions.",
      },
    ],
    deliverables: [
      "Native Swift/SwiftUI and Kotlin/Jetpack Compose application modules",
      "Offline cache layer and idempotent API synchronization",
      "Push notification routing (APNs / FCM) and deep linking",
      "Automated TestFlight and Google Play Internal Testing release tracks",
      "App Store and Play Store compliance checklist (privacy manifests, permissions)",
    ],
    pitfalls: [
      "Blocking the main UI thread with synchronous JSON parsing or image decoding.",
      "Skipping token refresh locking, causing concurrent 401 storms that log users out.",
      "Failing App Store review due to missing privacy nutrition labels or unused permission prompts.",
      "No forced-upgrade / minimum-version gate when breaking API changes ship.",
    ],
    relatedLinks: [
      { label: "React Native Release Checklist", href: "/blog/react-native-release-checklist" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/app-development/progressive-web-apps": {
    title: "Progressive Web App (PWA) & Offline Architecture",
    overviewParagraphs: [
      "Progressive Web Apps bridge the gap between instant web discovery and app-like reliability. Users can install the experience directly from a browser without App Store friction while benefiting from smart asset caching.",
      "We configure Service Workers intentionally—avoiding stale-cache traps—so dynamic data stays fresh while app shells load instantaneously.",
    ],
    architectureDecisions: [
      {
        topic: "Service Worker Caching Strategy",
        recommendation: "Stale-while-revalidate for static assets; network-first for API data",
        rationale:
          "Balances instant perceived load times with accurate real-time business data.",
      },
      {
        topic: "Installability & Manifest",
        recommendation: "Complete Web App Manifest with maskable icons and standalone display",
        rationale:
          "Ensures crisp home-screen icons and native-feeling splash behavior on Android and desktop.",
      },
      {
        topic: "Update Lifecycle",
        recommendation: "Explicit versioned cache busting with user-friendly refresh prompt",
        rationale:
          "Prevents users from running outdated JavaScript bundles after a new deployment.",
      },
    ],
    deliverables: [
      "Configured Web App Manifest, maskable icon suite, and theme metadata",
      "Workbox/Service Worker caching policies with offline fallback views",
      "Background sync queue for resilient form or action submissions",
      "Web Push notification opt-in workflow (where platform-supported)",
      "Lighthouse PWA & Core Web Vitals verification report",
    ],
    pitfalls: [
      "Caching HTML documents aggressively without an update strategy, trapping users on old releases.",
      "Caching authenticated API responses in shared Service Worker caches without scope isolation.",
      "Requesting notification permissions immediately on page load instead of in context.",
    ],
    relatedLinks: [
      { label: "Core Web Vitals Budget Calculator", href: "/tools/core-web-vitals-budget" },
      { label: "Next.js Performance Playbook", href: "/blog/nextjs-performance-playbook" },
    ],
  },
  "/services/app-development/cross-platform-apps": {
    title: "Cross-Platform Architecture (React Native & Flutter)",
    overviewParagraphs: [
      "Cross-platform frameworks let product teams ship iOS and Android features from one shared codebase without maintaining two separate engineering teams. Success hinges on keeping business logic clean and bridging native modules thoughtfully.",
      "We structure React Native (New Architecture / Hermes) and Flutter apps with strict TypeScript/Dart typing, platform-adaptive navigation, and automated end-to-end smoke checks.",
    ],
    architectureDecisions: [
      {
        topic: "Framework Selection",
        recommendation: "React Native for web/TS teams; Flutter for bespoke animation-heavy UIs",
        rationale:
          "Aligns mobile hiring and shared validation/API packages with your existing web stack.",
      },
      {
        topic: "List & Animation Performance",
        recommendation: "Virtualized lists (FlashList) and native-driver animations",
        rationale:
          "Maintains 60fps scrolling on mid-range Android devices.",
      },
      {
        topic: "OTA & Binary Releases",
        recommendation: "Scoped OTA JS updates for urgent bug fixes; native builds for SDK changes",
        rationale:
          "Speeds up hotfixes while respecting Apple/Google binary policies.",
      },
    ],
    deliverables: [
      "Shared iOS and Android codebase with platform-specific navigation and safe-area polish",
      "Typed API client, authentication state, and offline persistence layer",
      "Native bridges for biometrics, camera, file uploads, or payments",
      "EAS / Fastlane automated build and store-submission configuration",
      "Crash monitoring and release health dashboards",
    ],
    pitfalls: [
      "Using unvirtualized ScrollViews for large feeds, causing out-of-memory crashes on Android.",
      "Neglecting iOS vs Android keyboard, back-gesture, and permission UX differences.",
      "Shipping unpinned native dependencies that break builds months later.",
    ],
    relatedLinks: [
      { label: "React Native Release Checklist", href: "/blog/react-native-release-checklist" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/devops-cloud/cloud-setup": {
    title: "Production Cloud Foundations & Infrastructure as Code",
    overviewParagraphs: [
      "Ad-hoc console clicks create fragile cloud environments that nobody dares modify six months later. We provision repeatable cloud architectures on AWS and GCP with clear network isolation, managed databases, and least-privilege IAM.",
      "Every environment separates staging from production, keeps databases in private subnets, and enforces automated encrypted backups from day one.",
    ],
    architectureDecisions: [
      {
        topic: "Network Segmentation",
        recommendation: "Public load balancers/CDN in front of private app and database subnets",
        rationale:
          "Minimizes public attack surface by ensuring databases are never directly reachable from the internet.",
      },
      {
        topic: "Infrastructure Reproducibility",
        recommendation: "Terraform / OpenTofu modules for VPC, compute, DNS, and IAM",
        rationale:
          "Makes disaster recovery and staging spin-ups deterministic and auditable in Git.",
      },
      {
        topic: "Cost Governance",
        recommendation: "Right-sized instances, S3 lifecycle policies, and billing anomaly alerts",
        rationale:
          "Prevents idle staging workloads or unretained logs from inflating monthly cloud bills.",
      },
    ],
    deliverables: [
      "VPC architecture with public/private subnets, security groups, and TLS termination",
      "Managed PostgreSQL/MySQL setup with automated daily snapshots and encryption at rest",
      "Secrets management via AWS Secrets Manager / SSM Parameter Store",
      "Centralized logging, uptime probes, and CPU/memory/error-rate alerts",
      "Runbooks for scaling, key rotation, and database restore drills",
    ],
    pitfalls: [
      "Exposing RDS/PostgreSQL ports publicly or reusing production credentials in staging.",
      "Storing user uploads on ephemeral container disks instead of object storage (S3/GCS).",
      "Zero billing budgets or CloudWatch/GCP log retention caps, leading to surprise invoices.",
    ],
    relatedLinks: [
      { label: "DevOps Roadmap for Growing Startups", href: "/blog/devops-roadmap-for-growing-startups" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/devops-cloud/ci-cd-pipelines": {
    title: "Automated CI/CD & Zero-Downtime Release Pipelines",
    overviewParagraphs: [
      "Manual SSH deployments introduce human error and discourage frequent shipping. A well-designed CI/CD pipeline turns every pull request into an automated quality gate and every merge into a predictable, reversible deployment.",
      "We configure GitHub Actions, GitLab CI, or Jenkins pipelines that cache dependencies, run type checks and tests in parallel, scan for secrets/vulnerabilities, and deploy with health-check verification.",
    ],
    architectureDecisions: [
      {
        topic: "Deployment Strategy",
        recommendation: "Rolling or blue/green health-checked deployments with instant rollback",
        rationale:
          "Eliminates dropped in-flight requests during releases and recovers in seconds if health probes fail.",
      },
      {
        topic: "Pipeline Security",
        recommendation: "OIDC short-lived cloud credentials instead of static IAM access keys",
        rationale:
          "Removes long-lived secret keys from CI settings and limits blast radius per workflow.",
      },
      {
        topic: "Database Migrations",
        recommendation: "Backward-compatible expand/contract migrations before app rollout",
        rationale:
          "Prevents old and new application containers from crashing during rolling deploys.",
      },
    ],
    deliverables: [
      "PR validation workflow: lint, TypeScript/static checks, unit/integration tests, and security scan",
      "Deterministic container or artifact builds tagged by Git SHA",
      "Protected staging and production environments with optional manual approval gates",
      "Automated post-deploy smoke checks and Slack/email release notifications",
      "Documented rollback and hotfix procedures",
    ],
    pitfalls: [
      "Running destructive schema drops in the same step as code rollout, breaking live traffic.",
      "Slow 25-minute CI pipelines caused by missing dependency/Docker layer caching.",
      "Long-lived AWS admin keys pasted into repository secrets.",
    ],
    relatedLinks: [
      { label: "DevOps Roadmap for Growing Startups", href: "/blog/devops-roadmap-for-growing-startups" },
      { label: "Security Engineering Standards", href: "/security" },
    ],
  },
  "/services/devops-cloud/docker-kubernetes": {
    title: "Containerization & Kubernetes Workload Orchestration",
    overviewParagraphs: [
      "Containers guarantee that what passes QA locally runs identically in production—provided images are lean, non-root, and paired with proper readiness probes and resource limits.",
      "We help teams right-size their orchestration: using Docker Compose or ECS/Cloud Run when simplicity wins, and Kubernetes (EKS/GKE) when multi-service autoscaling and workload isolation are truly needed.",
    ],
    architectureDecisions: [
      {
        topic: "Image Hardening",
        recommendation: "Multi-stage Docker builds on slim/distroless bases running as non-root UID",
        rationale:
          "Cuts image size by 60–80%, speeds up pod pulls, and removes compilers/shells from runtime containers.",
      },
      {
        topic: "Pod Reliability",
        recommendation: "Explicit CPU/memory requests & limits, liveness/readiness probes, and PDBs",
        rationale:
          "Prevents noisy-neighbor OOM kills and ensures traffic waits until warmups finish.",
      },
      {
        topic: "Orchestration Fit",
        recommendation: "Adopt Kubernetes only when service count and scaling justify operational overhead",
        rationale:
          "Avoids unnecessary cluster complexity for early-stage monoliths.",
      },
    ],
    deliverables: [
      "Optimized multi-stage Dockerfiles and local docker-compose parity setup",
      "Helm charts or Kustomize manifests for staging and production",
      "Horizontal Pod Autoscaler (HPA), ingress TLS, and graceful SIGTERM shutdown handling",
      "Centralized container logs and Prometheus/Grafana resource metrics",
      "Container vulnerability scanning in CI prior to registry push",
    ],
    pitfalls: [
      "Running containers as root with `:latest` tags in production manifests.",
      "Missing graceful shutdown handlers, dropping active HTTP requests during scaling.",
      "Over-engineering a 3-service app onto multi-cluster Kubernetes without dedicated ops ownership.",
    ],
    relatedLinks: [
      { label: "DevOps Roadmap for Growing Startups", href: "/blog/devops-roadmap-for-growing-startups" },
      { label: "MLOps & Model Monitoring", href: "/services/ai-ml/mlops-model-monitoring" },
    ],
  },
  "/services/ui-ux-design/wireframes-prototyping": {
    title: "Information Architecture, Wireframing & Validation",
    overviewParagraphs: [
      "Writing production code against ambiguous requirements is the most expensive way to discover UX flaws. Structured wireframing and clickable prototyping let stakeholders test user journeys in days rather than weeks.",
      "We map task flows, edge states (empty, loading, error, permission denied), and responsive breakpoints before visual polish or frontend implementation begins.",
    ],
    architectureDecisions: [
      {
        topic: "Flow-First Modeling",
        recommendation: "Map user tasks and edge states before high-fidelity visual styling",
        rationale:
          "Keeps stakeholder feedback focused on usability and conversion rather than button colors.",
      },
      {
        topic: "Interactive Prototypes",
        recommendation: "Clickable Figma flows for core onboarding, checkout, or dashboard tasks",
        rationale:
          "Exposes navigation dead-ends and excessive clicks during early stakeholder review.",
      },
      {
        topic: "Content-Realistic Layouts",
        recommendation: "Prototype with realistic copy lengths rather than Lorem Ipsum",
        rationale:
          "Prevents card truncation bugs and broken responsive tables once real data arrives.",
      },
    ],
    deliverables: [
      "User journey maps and information architecture sitemaps",
      "Low- and mid-fidelity wireframes for desktop and mobile breakpoints",
      "Interactive Figma prototypes covering happy paths and error/empty states",
      "Annotated handoff notes detailing interactions, validation, and microcopy",
    ],
    pitfalls: [
      "Designing only the ideal 'happy path' and forgetting empty states, long names, or offline errors.",
      "Skipping mobile wireframes until after desktop approval.",
      "Building complex nested navigation that hides primary user actions.",
    ],
    relatedLinks: [
      { label: "Design Systems That Don't Slow Teams", href: "/blog/design-systems-that-dont-slow-teams" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/ui-ux-design/web-mobile-design": {
    title: "Product Interface Design for Web & Mobile",
    overviewParagraphs: [
      "Great product UI balances visual clarity with operational speed. Users visiting a SaaS dashboard, ecommerce storefront, or mobile app should immediately understand hierarchy, status, and primary actions without reading a manual.",
      "We design interfaces grounded in WCAG contrast accessibility, consistent spacing scales, and platform conventions across web, iOS, and Android.",
    ],
    architectureDecisions: [
      {
        topic: "Accessibility by Default",
        recommendation: "WCAG 2.1 AA contrast ratios, 44px touch targets, and clear focus rings",
        rationale:
          "Reduces cognitive load for all users and prevents costly accessibility retrofits later.",
      },
      {
        topic: "Data-Dense Dashboards",
        recommendation: "Progressive disclosure, clear tabular alignment, and scannable status badges",
        rationale:
          "Helps power users parse metrics and exceptions without visual clutter.",
      },
      {
        topic: "Design-to-Code Parity",
        recommendation: "Align Figma auto-layout and spacing tokens directly with Tailwind/CSS variables",
        rationale:
          "Eliminates guesswork and pixel-drift during frontend implementation.",
      },
    ],
    deliverables: [
      "High-fidelity responsive Figma screens for web, tablet, and mobile",
      "Interactive state specifications (hover, active, disabled, loading, validation error)",
      "Responsive typography scale and dark/light theme color pairings",
      "Developer-ready asset exports (SVG icons, optimized imagery specs)",
    ],
    pitfalls: [
      "Low-contrast gray-on-dark or gray-on-white text that fails readability on mobile screens.",
      "Inconsistent button styles and spacing across screens built by different designers.",
      "Overusing heavy shadows and animations that hurt rendering frame rates.",
    ],
    relatedLinks: [
      { label: "Design Systems That Don't Slow Teams", href: "/blog/design-systems-that-dont-slow-teams" },
      { label: "Core Web Vitals Budget Calculator", href: "/tools/core-web-vitals-budget" },
    ],
  },
  "/services/ui-ux-design/design-systems": {
    title: "Scalable Design Systems & Token Governance",
    overviewParagraphs: [
      "As products grow past a handful of screens, ad-hoc CSS and duplicate modal/form variants slow down every release. A pragmatic design system gives designers and engineers one shared vocabulary.",
      "We build lightweight, token-driven component libraries—paired with Figma variables and accessible React/Tailwind primitives—so teams ship consistent UI without bureaucratic bottlenecks.",
    ],
    architectureDecisions: [
      {
        topic: "Token Naming & Hierarchy",
        recommendation: "Semantic tokens (surface-primary, text-muted, border-focus) over raw hex names",
        rationale:
          "Makes theme updates, dark mode, and white-label branding single-line changes.",
      },
      {
        topic: "Accessible Primitives",
        recommendation: "Build on Radix UI / ARIA-compliant primitives for dialogs, menus, and tabs",
        rationale:
          "Guarantees keyboard navigation, focus trapping, and screen-reader semantics out of the box.",
      },
      {
        topic: "Governance Model",
        recommendation: "Versioned core primitives with clear contribution guidelines",
        rationale:
          "Prevents the design system from blocking feature teams when one-off patterns are needed.",
      },
    ],
    deliverables: [
      "Semantic design tokens (color, typography, spacing, radius, elevation) synced between Figma and CSS",
      "Reusable, documented UI component library (Buttons, Inputs, Modals, Tables, Badges, Alerts)",
      "Usage guidelines, do/don't examples, and accessibility notes",
      "Visual regression / Storybook-ready component structure",
    ],
    pitfalls: [
      "Over-abstracting a component system before product-market patterns stabilize.",
      "Allowing Figma and codebase tokens to diverge without a shared naming convention.",
      "Rebuilding custom dropdowns/modals from scratch without keyboard or ARIA support.",
    ],
    relatedLinks: [
      { label: "Design Systems That Don't Slow Teams", href: "/blog/design-systems-that-dont-slow-teams" },
      { label: "Custom Website Design", href: "/services/web-development/custom-website-design" },
    ],
  },
  "/services/lms-integration/custom-lms": {
    title: "Custom Learning Management System (LMS) Engineering",
    overviewParagraphs: [
      "Off-the-shelf LMS plugins often break down when organizations need custom cohort schedules, mock-exam engines, regional payment workflows, or branded enterprise portals.",
      "We engineer custom learning platforms—like our work on Banking Quest—supporting structured curricula, timed assessments, automated certificates, learner progress analytics, and instructor dashboards.",
    ],
    architectureDecisions: [
      {
        topic: "Video & Content Delivery",
        recommendation: "Signed adaptive HLS/CDN video streaming with resumable progress checkpoints",
        rationale:
          "Prevents unauthorized link sharing while adapting smoothly to varying learner bandwidth.",
      },
      {
        topic: "Assessment & Mock Exam Engine",
        recommendation: "Server-authoritative timers, randomized question banks, and atomic submission",
        rationale:
          "Maintains exam integrity and prevents lost answers on brief network drops.",
      },
      {
        topic: "Multi-Cohort & B2B Tenancy",
        recommendation: "Role-scoped access for Students, Mentors, Org Admins, and Content Authors",
        rationale:
          "Supports both direct-to-learner enrollments and corporate batch training from one platform.",
      },
    ],
    deliverables: [
      "Course, module, batch, and enrollment data architecture",
      "Learner dashboard with lesson progress, quizzes, mock tests, and downloadable certificates",
      "Instructor/admin portal for cohort scheduling, grading, and analytics",
      "Automated email notifications for enrollment, deadlines, and completion",
      "Optional SCORM / xAPI or SSO integration support",
    ],
    pitfalls: [
      "Storing quiz answers or timer authority solely in client-side state.",
      "Unindexed progress queries that slow down dashboards as enrollments scale past tens of thousands.",
      "Serving raw unchunked MP4 files directly from application servers.",
    ],
    relatedLinks: [
      { label: "Banking Quest Case Study", href: "/projects/banking-quest" },
      { label: "Payment Integration Services", href: "/services/lms-integration/payment-integration" },
    ],
  },
  "/services/lms-integration/payment-integration": {
    title: "Payment Gateway, Subscription & Webhook Engineering",
    overviewParagraphs: [
      "Payment bugs erode user trust immediately and create accounting nightmares. Reliable billing requires treating payment providers as asynchronous state machines rather than simple request/response forms.",
      "We implement Stripe, Razorpay, and PayPal integrations with idempotency keys, cryptographic webhook verification, subscription lifecycle handling, and automated invoice reconciliation.",
    ],
    architectureDecisions: [
      {
        topic: "Order Fulfillment Source of Truth",
        recommendation: "Webhook-driven state transitions with HMAC signature verification",
        rationale:
          "Guarantees entitlements unlock even if the user loses internet before returning to the success URL.",
      },
      {
        topic: "Duplicate Charge Prevention",
        recommendation: "Deterministic idempotency keys on payment intents and webhook event deduplication",
        rationale:
          "Safely handles network retries and repeated provider webhook deliveries.",
      },
      {
        topic: "PCI Scope Minimization",
        recommendation: "Hosted Checkout or tokenized Elements SDKs only",
        rationale:
          "Raw PAN/CVV numbers never touch your backend infrastructure.",
      },
    ],
    deliverables: [
      "One-time checkout and recurring subscription billing flows",
      "Cryptographically verified webhook handlers for payments, refunds, disputes, and renewals",
      "Idempotent ledger records linking gateway IDs to internal orders/enrollments",
      "Tax/GST/VAT calculation support and downloadable PDF/HTML receipts",
      "Sandbox test suite covering declined cards, 3DS challenges, and webhook retries",
    ],
    pitfalls: [
      "Granting course/SaaS access solely on a frontend redirect URL without server verification.",
      "Failing to deduplicate retried webhook events, causing duplicate emails or double credits.",
      "Skipping dunning/grace-period handling when subscription renewal cards expire.",
    ],
    relatedLinks: [
      { label: "Ecommerce Solutions", href: "/services/web-development/ecommerce-solutions" },
      { label: "Security Engineering Standards", href: "/security" },
    ],
  },
  "/services/lms-integration/crm-api-integration": {
    title: "CRM Synchronization & Resilient API Middleware",
    overviewParagraphs: [
      "When leads, enrollments, and billing events sit in disconnected silos, sales and operations teams waste hours on manual CSV exports and stale spreadsheets.",
      "We build resilient middleware connecting HubSpot, Salesforce, Zoho, LMS portals, and billing systems using dead-letter retry queues, schema validation, and rate-limit-aware batching.",
    ],
    architectureDecisions: [
      {
        topic: "Async Decoupling",
        recommendation: "Queue-backed sync workers with exponential backoff and dead-letter queues",
        rationale:
          "Protects your user-facing checkout or signup latency if a third-party CRM API slows down or rate-limits.",
      },
      {
        topic: "Conflict & Duplicate Handling",
        recommendation: "Canonical external IDs and upsert matching rules on email/account keys",
        rationale:
          "Prevents duplicate contact records during bidirectional syncs.",
      },
      {
        topic: "Observability",
        recommendation: "Structured sync audit logs with payload redaction and failure alerts",
        rationale:
          "Lets ops teams inspect and replay failed sync jobs without digging through server logs.",
      },
    ],
    deliverables: [
      "Bidirectional or event-driven connectors for HubSpot, Salesforce, Zoho, or custom REST/GraphQL APIs",
      "Payload schema validation (Zod/Pydantic) and field-mapping documentation",
      "Retry queues, rate-limit throttling, and dead-letter alerting",
      "Webhook security verification and replay-safe idempotency",
    ],
    pitfalls: [
      "Calling external CRM APIs synchronously inside user signup requests, causing 504 timeouts.",
      "Infinite webhook loops when system A updates system B which triggers a webhook back to A.",
      "Ignoring third-party API daily rate quotas during bulk imports.",
    ],
    relatedLinks: [
      { label: "AI Integration Without Product Chaos", href: "/blog/ai-integration-without-product-chaos" },
      { label: "Software Project Scope Estimator", href: "/tools/project-estimator" },
    ],
  },
  "/services/qa-automation/manual-testing": {
    title: "Structured Exploratory, Regression & Usability QA",
    overviewParagraphs: [
      "Automated scripts verify what you expect; skilled manual QA uncovers what users actually run into—ambiguous error messages, broken mobile keyboard overlaps, race conditions on double-clicks, and edge-case permissions.",
      "We pair structured test charters with reproducible bug reports (exact steps, network logs, viewport details, and severity classification) so engineers fix root causes rapidly.",
    ],
    architectureDecisions: [
      {
        topic: "Risk-Based Test Coverage",
        recommendation: "Prioritize auth, payments, data mutations, and high-traffic funnels per release",
        rationale:
          "Focuses QA hours where regressions carry real revenue or security impact.",
      },
      {
        topic: "Real-Device Matrix",
        recommendation: "Test across iOS Safari, Android Chrome, and desktop browsers with slow-3G throttling",
        rationale:
          "Catches layout clipping, touch-target issues, and loading-state bugs hidden on developer laptops.",
      },
      {
        topic: "Actionable Defect Triage",
        recommendation: "Standardized bug tickets with console/network HAR captures and screen recordings",
        rationale:
          "Eliminates back-and-forth 'cannot reproduce' cycles.",
      },
    ],
    deliverables: [
      "Release test plans and traceable functional/regression checklists",
      "Cross-browser, responsive, and accessibility keyboard/contrast verification",
      "Prioritized bug reports with reproduction steps and severity levels",
      "User Acceptance Testing (UAT) sign-off summaries prior to production release",
    ],
    pitfalls: [
      "Testing only on high-speed Wi-Fi and wide desktop monitors.",
      "Skipping negative test cases (invalid inputs, expired tokens, double submissions).",
      "Treating QA as a last-hour bottleneck rather than testing feature branches during sprints.",
    ],
    relatedLinks: [
      { label: "Automated CI Tests", href: "/services/qa-automation/automated-ci-tests" },
      { label: "React Native Release Checklist", href: "/blog/react-native-release-checklist" },
    ],
  },
  "/services/qa-automation/automated-ci-tests": {
    title: "Playwright, Cypress & API Regression Suites in CI",
    overviewParagraphs: [
      "Manual regression testing cannot scale across daily deployments. Reliable automated end-to-end and API test suites catch breaking changes on pull requests before they ever reach staging or customers.",
      "We write maintainable Playwright, Cypress, and PyTest/Jest suites using stable data-testid selectors, isolated test fixtures, and CI sharding—specifically avoiding brittle sleep-based tests.",
    ],
    architectureDecisions: [
      {
        topic: "Test Pyramid Balance",
        recommendation: "Fast unit/API contract tests for logic; targeted E2E tests for critical user journeys",
        rationale:
          "Keeps CI feedback under 10 minutes while maintaining high confidence across checkout, auth, and core flows.",
      },
      {
        topic: "Flakiness Prevention",
        recommendation: "Deterministic seeded test data, role/testid locators, and web-first assertions",
        rationale:
          "Eliminates flaky arbitrary timeouts that cause teams to ignore red CI builds.",
      },
      {
        topic: "Failure Diagnostics",
        recommendation: "Capture Playwright traces, screenshots, and video artifacts automatically on CI failure",
        rationale:
          "Lets developers inspect exact DOM and network state at failure time.",
      },
    ],
    deliverables: [
      "Playwright or Cypress E2E suite covering authentication, core workflows, and error handling",
      "API integration and schema validation tests",
      "GitHub Actions / GitLab CI parallel sharding and failure artifact uploads",
      "Page Object / fixture patterns and team guidelines for adding new tests",
    ],
    pitfalls: [
      "Using fragile CSS class selectors that break whenever Tailwind styles change.",
      "Sharing mutable database state across parallel tests, causing random race failures.",
      "Using hardcoded `waitForTimeout(5000)` sleeps instead of deterministic network/DOM assertions.",
    ],
    relatedLinks: [
      { label: "CI/CD Pipelines", href: "/services/devops-cloud/ci-cd-pipelines" },
      { label: "Performance Audits", href: "/services/qa-automation/performance-audits" },
    ],
  },
  "/services/qa-automation/performance-audits": {
    title: "Core Web Vitals, Bundle & Database Query Optimization",
    overviewParagraphs: [
      "Performance issues silently erode both SEO rankings and conversion rates. A slow Largest Contentful Paint (LCP), sluggish Interaction to Next Paint (INP), or N+1 backend database query hurts user experience across every visit.",
      "We profile the full request lifecycle—from CDN/TTFB and JavaScript main-thread blocking down to PostgreSQL query plans—and deliver prioritized, measurable fixes.",
    ],
    architectureDecisions: [
      {
        topic: "Core Web Vitals Focus",
        recommendation: "Optimize LCP (<2.5s), INP (<200ms), and CLS (<0.1) on mid-tier mobile profiles",
        rationale:
          "Google Search evaluates real-user Chrome UX Report (CrUX) metrics on mobile, not fast office desktops.",
      },
      {
        topic: "JavaScript Execution Budget",
        recommendation: "Lazy-load heavy charts/3D/modals and eliminate unnecessary client bundles",
        rationale:
          "Cuts hydration blocking and directly improves INP responsiveness.",
      },
      {
        topic: "Backend & Query Profiling",
        recommendation: "EXPLAIN ANALYZE indexing, Redis caching, and N+1 query elimination",
        rationale:
          "Prevents API latency spikes under concurrent user load.",
      },
    ],
    deliverables: [
      "Lighthouse, WebPageTest, and bundle-analyzer audit report with prioritized bottlenecks",
      "LCP/INP/CLS remediation PRs (image priority, font preloading, code-splitting)",
      "API response-time and database index optimization recommendations",
      "Load testing summary (k6 / Artillery) for critical endpoints",
    ],
    pitfalls: [
      "Chasing a 100 desktop Lighthouse score while mobile INP and TTFB remain slow.",
      "Loading third-party marketing/analytics scripts synchronously in the critical render path.",
      "Missing image width/height or aspect ratios, causing layout shifts during hydration.",
    ],
    relatedLinks: [
      { label: "Core Web Vitals Budget Calculator", href: "/tools/core-web-vitals-budget" },
      { label: "Next.js Performance Playbook", href: "/blog/nextjs-performance-playbook" },
    ],
  },
  "/services/ai-ml/hugging-face-models": {
    title: "Open-Weight Transformer & Hugging Face Deployment",
    overviewParagraphs: [
      "Not every AI task should hit an expensive closed-source frontier API. Open-weight models from Hugging Face—for embeddings, reranking, classification, NER, or domain-specific NLP—often deliver lower latency, predictable unit costs, and full data privacy inside your own VPC.",
      "We evaluate, benchmark, quantize, and serve Hugging Face models behind typed APIs with clear accuracy/latency trade-offs.",
    ],
    architectureDecisions: [
      {
        topic: "Serving Runtime",
        recommendation: "vLLM / Text Generation Inference (TGI) or ONNX Runtime for CPU-bound encoders",
        rationale:
          "Continuous batching and quantization dramatically increase token throughput per GPU dollar.",
      },
      {
        topic: "Model Sizing",
        recommendation: "Prefer specialized 100M–7B task models over oversized general models",
        rationale:
          "Smaller specialized encoders/rerankers often beat large LLMs on classification and latency.",
      },
      {
        topic: "License & Security Review",
        recommendation: "Verify Apache-2.0/MIT model licensing and pin exact commit hashes",
        rationale:
          "Prevents surprise commercial restrictions or unverified weight mutations.",
      },
    ],
    deliverables: [
      "Model benchmark comparing accuracy, P95 latency, and hosting cost against baseline APIs",
      "Containerized inference microservice (FastAPI + ONNX/vLLM) with health checks",
      "Batching, caching, and GPU/CPU autoscaling configuration",
      "Evaluation harness for regression testing prompt or weight updates",
    ],
    pitfalls: [
      "Deploying unquantized FP32 weights on oversized GPUs when INT8/AWQ cuts cost by 50%+.",
      "Downloading model weights dynamically on container startup instead of baking or caching volumes.",
      "Ignoring commercial license terms on research-only Hugging Face checkpoints.",
    ],
    relatedLinks: [
      { label: "Production-Grade LLM & Agent Architecture", href: "/blog/production-grade-llm-agent-architecture-2026" },
      { label: "LLM Evaluation Frameworks", href: "/blog/llm-evaluation-frameworks-for-production-teams" },
    ],
  },
  "/services/ai-ml/llm-development": {
    title: "Production LLM Applications & RAG Architecture",
    overviewParagraphs: [
      "Building a weekend LLM demo takes hours; building a production LLM feature that cites accurate sources, respects user permissions, handles rate limits, and stays within token budgets takes disciplined systems engineering.",
      "We architect retrieval-augmented generation (RAG) pipelines, structured JSON extraction workflows, and multi-step tool-calling agents backed by deterministic evaluation suites.",
    ],
    architectureDecisions: [
      {
        topic: "Hybrid Retrieval & Reranking",
        recommendation: "Combine dense vector search + BM25 lexical search + cross-encoder reranking",
        rationale:
          "Captures both semantic meaning and exact product codes, names, or error strings.",
      },
      {
        topic: "Structured Outputs & Guardrails",
        recommendation: "Schema-constrained JSON decoding (Zod/Pydantic) + citation grounding",
        rationale:
          "Prevents malformed UI payloads and enables verifiable inline source links.",
      },
      {
        topic: "Cost & Latency Control",
        recommendation: "Model routing (fast/small models for triage, frontier for synthesis) + semantic caching",
        rationale:
          "Cuts average query cost and P95 latency without sacrificing reasoning quality.",
      },
    ],
    deliverables: [
      "Document ingestion, metadata-preserving chunking, and vector indexing (pgvector / Qdrant)",
      "Streaming LLM orchestration API with permission-aware retrieval filtering",
      "Golden dataset evaluation suite tracking groundedness, relevance, and latency",
      "Token usage logging, fallback provider routing, and prompt versioning",
    ],
    pitfalls: [
      "Naive fixed-character chunking that splits tables or headings away from their context.",
      "Missing ACL/tenant filtering in vector queries, leaking private documents across users.",
      "Shipping prompt edits directly to production without regression scoring.",
    ],
    relatedLinks: [
      { label: "RAG Architecture Patterns That Earn User Trust", href: "/blog/rag-architecture-patterns-that-earn-user-trust" },
      { label: "Production-Grade LLM & Agent Architecture", href: "/blog/production-grade-llm-agent-architecture-2026" },
    ],
  },
  "/services/ai-ml/custom-model-training": {
    title: "Domain Fine-Tuning & Custom ML Modeling",
    overviewParagraphs: [
      "Before training a custom model, we verify whether prompt engineering, RAG, or off-the-shelf baselines already solve 90% of the problem. When domain vocabulary, latency, or tabular signal justifies training, we build reproducible datasets and training pipelines.",
      "From LoRA/QLoRA fine-tuning of language models to XGBoost/LightGBM tabular predictors, every model ships with clear baselines, validation splits, and drift monitoring.",
    ],
    architectureDecisions: [
      {
        topic: "Data Leakage Prevention",
        recommendation: "Strict time-based or entity-grouped train/validation/test splits",
        rationale:
          "Ensures offline accuracy reflects real-world generalization rather than memorized duplicates.",
      },
      {
        topic: "Parameter-Efficient Fine-Tuning",
        recommendation: "LoRA/QLoRA adapters before full-parameter pretraining",
        rationale:
          "Reduces GPU compute requirements and keeps base weights modular.",
      },
      {
        topic: "Baseline Benchmarking",
        recommendation: "Always benchmark against a simple heuristic and zero-shot prompt baseline",
        rationale:
          "Proves custom training delivers measurable ROI over simpler maintenance paths.",
      },
    ],
    deliverables: [
      "Data cleaning, deduplication, and labeling QA pipeline",
      "Reproducible training scripts and experiment tracking (weights, hyperparameters, metrics)",
      "Holdout evaluation report comparing precision, recall, F1, or RMSE against baselines",
      "Exported model artifacts and containerized inference API",
    ],
    pitfalls: [
      "Training on uncleaned noisy labels or leaking future target columns into features.",
      "Fine-tuning an LLM to memorize facts instead of using RAG for updatable knowledge.",
      "No reproducible dataset versioning, making model retraining impossible later.",
    ],
    relatedLinks: [
      { label: "LLM Evaluation Frameworks", href: "/blog/llm-evaluation-frameworks-for-production-teams" },
      { label: "MLOps & Model Monitoring", href: "/services/ai-ml/mlops-model-monitoring" },
    ],
  },
  "/services/ai-ml/predictive-analytics": {
    title: "Forecasting, Churn & Operational Predictive Systems",
    overviewParagraphs: [
      "Predictive models only create business value when their outputs integrate directly into operational decisions—inventory reorders, churn outreach, lead scoring, or demand staffing—rather than sitting unused in a notebook.",
      "We build clean feature pipelines, interpretable forecasting models, and confidence-scored APIs or BI dashboards tailored to your historical data quality.",
    ],
    architectureDecisions: [
      {
        topic: "Model Interpretability",
        recommendation: "Gradient-boosted trees / Prophet + SHAP feature attributions where decisions require explanation",
        rationale:
          "Lets business teams understand why an account was flagged high-risk rather than blindly trusting a black box.",
      },
      {
        topic: "Backtesting Rigor",
        recommendation: "Rolling-origin time-series cross-validation",
        rationale:
          "Measures true forecast accuracy across seasonal shifts and trend changes.",
      },
      {
        topic: "Actionable Delivery",
        recommendation: "Sync predictions directly into CRM, ERP, or Slack alerts with calibrated thresholds",
        rationale:
          "Connects model probabilities directly to team workflows.",
      },
    ],
    deliverables: [
      "Exploratory data quality audit and feature engineering pipeline",
      "Backtested forecasting or classification model with precision/recall calibration",
      "Scheduled batch scoring or real-time inference endpoint",
      "Confidence intervals, feature importance views, and drift alerting",
    ],
    pitfalls: [
      "Randomly shuffling time-series rows during cross-validation, creating unrealistic accuracy.",
      "Deploying a model whose upstream CRM/ERP schema changes silently without validation.",
      "Optimizing raw accuracy on imbalanced churn/fraud datasets instead of precision-recall.",
    ],
    relatedLinks: [
      { label: "AI Integration Without Product Chaos", href: "/blog/ai-integration-without-product-chaos" },
      { label: "MLOps & Model Monitoring", href: "/services/ai-ml/mlops-model-monitoring" },
    ],
  },
  "/services/ai-ml/ai-integration": {
    title: "Integrating AI Safely Into Existing Products",
    overviewParagraphs: [
      "Most companies do not need to rebuild their core product around AI—they need targeted AI workflows (document extraction, smart search, draft generation, ticket triage) embedded reliably into existing web apps and ERPs.",
      "We wrap commercial and open-weight AI providers behind resilient backend gateways with rate limiting, PII scrubbing, fallback handling, and human-in-the-loop approval where actions carry risk.",
    ],
    architectureDecisions: [
      {
        topic: "Provider Abstraction",
        recommendation: "Server-side AI gateway with standardized schema and secondary model fallback",
        rationale:
          "Protects your app from single-vendor outages, deprecations, and API key exposure.",
      },
      {
        topic: "Human-in-the-Loop Safety",
        recommendation: "Draft-first workflows for external emails, refunds, or database mutations",
        rationale:
          "Captures 80% of automation time savings while eliminating irreversible autonomous mistakes.",
      },
      {
        topic: "Streaming & Async UX",
        recommendation: "SSE token streaming for interactive UX; background queues for batch jobs",
        rationale:
          "Keeps perceived latency low and avoids HTTP timeouts on long document processing.",
      },
    ],
    deliverables: [
      "Server-side AI gateway with authentication, quota enforcement, and cost telemetry",
      "Structured extraction / summarization / intelligent search endpoints",
      "Graceful fallback UI when upstream AI APIs throttle or return low-confidence outputs",
      "PII redaction and audit-logging middleware",
    ],
    pitfalls: [
      "Calling OpenAI/Gemini directly from frontend JavaScript and leaking API keys.",
      "Allowing an unreviewed AI step to execute destructive SQL or customer-facing actions.",
      "No per-tenant token caps, leaving the account exposed to runaway loops or abuse.",
    ],
    relatedLinks: [
      { label: "AI Agents for Operations With Human Approval", href: "/blog/ai-agents-for-operations-with-human-approval" },
      { label: "AI Integration Without Product Chaos", href: "/blog/ai-integration-without-product-chaos" },
    ],
  },
  "/services/ai-ml/computer-vision": {
    title: "OCR, Document Parsing & Visual Inspection Pipelines",
    overviewParagraphs: [
      "From invoice OCR and ID verification to warehouse defect inspection, computer vision succeeds when image preprocessing, model inference, and confidence-based human review work seamlessly together.",
      "We build vision pipelines combining modern object detection, segmentation, and multimodal OCR with strict latency and accuracy thresholds.",
    ],
    architectureDecisions: [
      {
        topic: "Confidence Routing",
        recommendation: "Auto-approve high-confidence detections; route borderline scores to human review",
        rationale:
          "Delivers high automation throughput while keeping error rates near zero on blurry or skewed inputs.",
      },
      {
        topic: "Preprocessing Normalization",
        recommendation: "Automated orientation, deskew, resolution, and lighting normalization",
        rationale:
          "Fixes the majority of real-world mobile camera capture failures before inference.",
      },
      {
        topic: "Deployment Target",
        recommendation: "Edge ONNX/TensorRT for low-latency cameras; GPU cloud workers for batch OCR",
        rationale:
          "Matches bandwidth and privacy constraints to the physical environment.",
      },
    ],
    deliverables: [
      "Document/image preprocessing and ingestion pipeline",
      "Trained or adapted detection, classification, or structured OCR model",
      "Confidence calibration and exception-review queue integration",
      "Precision/recall evaluation across real-world lighting and camera variations",
    ],
    pitfalls: [
      "Evaluating models only on clean studio photos instead of real user smartphone uploads.",
      "Storing unredacted sensitive ID/medical images longer than compliance permits.",
      "Ignoring frame-rate and memory constraints when deploying to edge hardware.",
    ],
    relatedLinks: [
      { label: "LLM Evaluation Frameworks", href: "/blog/llm-evaluation-frameworks-for-production-teams" },
      { label: "AI Integration Services", href: "/services/ai-ml/ai-integration" },
    ],
  },
  "/services/ai-ml/conversational-ai": {
    title: "Grounded Conversational Assistants & Support Automation",
    overviewParagraphs: [
      "Users abandon generic chatbots that repeat canned replies or hallucinate refund policies. Effective conversational AI stays strictly grounded in your live knowledge base, knows when to call verified order/account tools, and hands off cleanly to human agents.",
      "We design multi-turn assistants with explicit state machines, citation links, abuse guardrails, and seamless CRM/helpdesk escalation.",
    ],
    architectureDecisions: [
      {
        topic: "Conversation State & Routing",
        recommendation: "Explicit state-graph routing for transactional intents vs. open RAG Q&A",
        rationale:
          "Prevents prompt injection or multi-turn drift during sensitive billing or account workflows.",
      },
      {
        topic: "Escalation Handoff",
        recommendation: "Automatic human handoff with summarized transcript on frustration or low retrieval score",
        rationale:
          "Ensures customers never feel trapped in an infinite bot loop.",
      },
      {
        topic: "Strict Grounding",
        recommendation: "Refuse out-of-scope policy questions instead of guessing",
        rationale:
          "Protects brand credibility and legal accuracy.",
      },
    ],
    deliverables: [
      "Knowledge-base sync and semantic/hybrid retrieval pipeline",
      "Streaming chat widget and backend orchestration with session memory",
      "Helpdesk escalation integration (Zendesk, Intercom, Freshdesk, or email)",
      "Conversation quality analytics: containment rate, fallback rate, and user feedback",
    ],
    pitfalls: [
      "Allowing chatbots to invent pricing, discounts, or SLAs not present in source docs.",
      "No rate-limiting or prompt-injection sanitization on public anonymous widgets.",
      "Hiding the 'Talk to a human' option.",
    ],
    relatedLinks: [
      { label: "RAG Architecture Patterns That Earn User Trust", href: "/blog/rag-architecture-patterns-that-earn-user-trust" },
      { label: "AI Agents for Operations With Human Approval", href: "/blog/ai-agents-for-operations-with-human-approval" },
    ],
  },
  "/services/ai-ml/mlops-model-monitoring": {
    title: "MLOps, Observability & Production AI Governance",
    overviewParagraphs: [
      "Models and prompts degrade silently after launch as user behavior shifts, upstream schemas evolve, or third-party LLM providers update weights. MLOps turns AI from a brittle experiment into an observable production service.",
      "We implement tracing, evaluation gates, latency/cost dashboards, drift detection, and reproducible rollback workflows across classical ML and LLM systems.",
    ],
    architectureDecisions: [
      {
        topic: "Full-Trace Observability",
        recommendation: "Log prompt version, retrieved chunk IDs, token counts, latency, and outcome per trace",
        rationale:
          "Lets engineers pinpoint whether a bad answer came from retrieval failure, prompt regression, or model drift.",
      },
      {
        topic: "CI Evaluation Gates",
        recommendation: "Run automated golden-set regression checks on every prompt or model version bump",
        rationale:
          "Catches silent accuracy drops before deployment.",
      },
      {
        topic: "Versioned Rollbacks",
        recommendation: "Immutable prompt/model registry with instant traffic-shift rollback",
        rationale:
          "Restores baseline quality in seconds if a new release underperforms.",
      },
    ],
    deliverables: [
      "Prompt/model registry and CI evaluation pipeline",
      "Cost, latency (P50/P95), error-rate, and drift monitoring dashboards",
      "Automated alerting on hallucination/refusal spikes or data-distribution drift",
      "Canary rollout and rollback playbooks",
    ],
    pitfalls: [
      "Updating system prompts in production databases without version control or regression tests.",
      "Logging raw unredacted PII inside third-party LLM tracing tools.",
      "Zero visibility into per-feature token spend until the monthly invoice arrives.",
    ],
    relatedLinks: [
      { label: "LLM Evaluation Frameworks", href: "/blog/llm-evaluation-frameworks-for-production-teams" },
      { label: "Production-Grade LLM & Agent Architecture", href: "/blog/production-grade-llm-agent-architecture-2026" },
    ],
  },
}

export function getSubServiceBlueprint(path: string): SubServiceBlueprint | undefined {
  return subServiceBlueprints[path]
}
