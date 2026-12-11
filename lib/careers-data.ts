export const RECRUITMENT_EMAIL = "hr@rayonweb.com"
export const RECRUITMENT_CAMPAIGN = "December 2026"
export const DEFAULT_APPLICATION_MAILTO =
  "mailto:hr@rayonweb.com?subject=Application%20-%20December%202026"

export type CareerRoleId =
  | "frontend-developer"
  | "python-developer"
  | "cybersecurity-engineer"
  | "devops-cloud-engineer"

export interface CareerPosition {
  id: CareerRoleId
  title: string
  category: string
  summary: string
  skills: readonly string[]
  iconKey: "code" | "terminal" | "shield" | "cloud"
  accentClass: string
  badgeClass: string
  relatedLink: {
    label: string
    href: string
  }
}

export const OPEN_POSITIONS: readonly CareerPosition[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    category: "Web & UI Engineering",
    summary:
      "Build responsive, accessible, and high-performance user interfaces and integrate modern web applications with backend APIs.",
    skills: [
      "HTML5, CSS3, JavaScript",
      "React.js, Next.js",
      "TypeScript, Tailwind CSS",
      "Responsive UI development",
      "REST API integration",
    ],
    iconKey: "code",
    accentClass: "text-cyan-300 border-cyan-400/25 bg-cyan-500/10",
    badgeClass: "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
    relatedLink: {
      label: "Explore Web Development",
      href: "/services/web-development",
    },
  },
  {
    id: "python-developer",
    title: "Python Developer",
    category: "Backend & API Engineering",
    summary:
      "Architect clean, maintainable backend services, relational database models, and scalable RESTful APIs using modern Python frameworks.",
    skills: [
      "Core Python and OOP",
      "Django and Django REST Framework",
      "FastAPI and REST APIs",
      "PostgreSQL and MySQL",
      "Backend development",
    ],
    iconKey: "terminal",
    accentClass: "text-blue-300 border-blue-400/25 bg-blue-500/10",
    badgeClass: "border-blue-400/30 bg-blue-500/10 text-blue-200",
    relatedLink: {
      label: "Explore AI & Backend",
      href: "/services/ai-ml",
    },
  },
  {
    id: "cybersecurity-engineer",
    title: "Cybersecurity Engineer",
    category: "Security Engineering",
    summary:
      "Protect web applications and infrastructure by applying security fundamentals, system hardening, and structured vulnerability assessments.",
    skills: [
      "Networking fundamentals",
      "Linux and system security",
      "Web application security",
      "OWASP Top 10",
      "Vulnerability assessment",
    ],
    iconKey: "shield",
    accentClass: "text-emerald-300 border-emerald-400/25 bg-emerald-500/10",
    badgeClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
    relatedLink: {
      label: "View Security Practices",
      href: "/security",
    },
  },
  {
    id: "devops-cloud-engineer",
    title: "DevOps & Cloud Engineer",
    category: "Cloud & Infrastructure",
    summary:
      "Manage reliable Linux server environments, AWS cloud infrastructure, containerized workloads, and automated CI/CD release workflows.",
    skills: [
      "Linux and server administration",
      "AWS cloud infrastructure",
      "Docker and Kubernetes",
      "CI/CD pipelines",
      "GitHub Actions",
    ],
    iconKey: "cloud",
    accentClass: "text-indigo-300 border-indigo-400/25 bg-indigo-500/10",
    badgeClass: "border-indigo-400/30 bg-indigo-500/10 text-indigo-200",
    relatedLink: {
      label: "Explore DevOps & Cloud",
      href: "/services/devops-cloud",
    },
  },
] as const

export function buildApplicationSubject(positionTitle?: string): string {
  if (!positionTitle) {
    return `Application - ${RECRUITMENT_CAMPAIGN}`
  }
  return `Application – ${positionTitle} – ${RECRUITMENT_CAMPAIGN}`
}

export function buildApplicationMailto(positionTitle?: string): string {
  if (!positionTitle) {
    return DEFAULT_APPLICATION_MAILTO
  }
  return `mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent(buildApplicationSubject(positionTitle))}`
}

export const ELIGIBLE_APPLICANTS = [
  {
    title: "Fresh Graduates & Entry-Level Candidates",
    description:
      "Recent graduates ready to transition strong academic and practical foundations into production software engineering.",
  },
  {
    title: "Final-Year Students",
    description:
      "Students in their final academic term seeking to apply their technical coursework and project experience.",
  },
  {
    title: "Candidates Pursuing Technical Qualifications",
    description:
      "Learners actively completing degrees, diplomas, or structured technical certifications in software or security.",
  },
  {
    title: "Self-Taught Developers with Practical Skills",
    description:
      "Independent builders who demonstrate real-world capability through codebases, deployments, and problem solving.",
  },
  {
    title: "Experienced Professionals",
    description:
      "Engineers and specialists bringing proven industry delivery, system ownership, and technical depth.",
  },
] as const

export const EVALUATION_PILLARS = [
  {
    title: "Practical Knowledge",
    description: "Ability to build, debug, and reason about real-world software, APIs, security, or infrastructure.",
  },
  {
    title: "Technical Fundamentals",
    description: "Clarity on core principles across programming, networking, architecture, and systems.",
  },
  {
    title: "Problem-Solving Abilities",
    description: "Structured thinking when breaking down requirements, edge cases, and technical bottlenecks.",
  },
  {
    title: "Role Suitability",
    description: "Alignment between your core strengths, project portfolio, and the responsibilities of the chosen track.",
  },
] as const

export const WHAT_WE_LOOK_FOR = [
  {
    title: "Strong Technical Fundamentals",
    description:
      "A clear command of core engineering concepts, data flow, and system behavior beyond surface-level syntax.",
    iconKey: "layers",
  },
  {
    title: "Hands-On Project Experience",
    description:
      "Demonstrated practical work through personal applications, production systems, labs, or open-source repositories.",
    iconKey: "wrench",
  },
  {
    title: "Problem-Solving & Analytical Thinking",
    description:
      "Methodical debugging, logical reasoning, and the ability to evaluate tradeoffs under real constraints.",
    iconKey: "cpu",
  },
  {
    title: "Familiarity with Development Tools",
    description:
      "Comfort navigating modern IDEs, Git workflows, browser or system diagnostics, and collaborative tooling.",
    iconKey: "git",
  },
  {
    title: "Communication & Collaboration",
    description:
      "Clear, respectful communication when documenting decisions, asking questions, and working across teams.",
    iconKey: "users",
  },
  {
    title: "Continuous Learning Mindset",
    description:
      "Curiosity and discipline to adapt to evolving technologies, incorporate feedback, and sharpen your craft.",
    iconKey: "trending",
  },
] as const

export const APPLICATION_STEPS = [
  {
    step: "01",
    title: "Select your preferred position",
    description:
      "Review the four technical openings above and identify the role that best matches your skills and project background.",
  },
  {
    step: "02",
    title: "Prepare your updated resume",
    description:
      "Highlight your core technical skills, hands-on projects, and links to GitHub, portfolios, or live work where relevant.",
  },
  {
    step: "03",
    title: "Submit your application through official email",
    description:
      "Email your resume to hr@rayonweb.com using the required subject format: Application – [Position Name] – December 2026.",
  },
] as const
