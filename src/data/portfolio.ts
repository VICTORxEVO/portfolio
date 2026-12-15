export type ProjectCategory = "All" | "Full-Stack" | "Frontend" | "Systems" | "Tools";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "twitter" | "mail";
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  status: "Live" | "Open Source" | "Case Study";
  summary: string;
  description: string;
  architecture: string;
  highlights: string[];
  metrics: ProjectMetric[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  current?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  location: string;
  timezone: string;
  email: string;
  resumeUrl: string;
  availability: {
    label: string;
    available: boolean;
  };
  currentFocus: string;
  yearsOfCraft: string;
  aboutParagraphs: string[];
  principles: { title: string; detail: string }[];
  socials: SocialLink[];
}

/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * Edit this file to personalize your name, bio, links, projects, and timeline.
 * ============================================================================
 */

export const profile: Profile = {
  name: "Alex Morgan",
  monogram: "AM",
  role: "Full-Stack Software Engineer",
  tagline:
    "I engineer fast, resilient web applications and craft interfaces where precision meets clarity.",
  location: "Remote · Worldwide",
  timezone: "UTC",
  email: "hello@alexmorgan.dev",
  resumeUrl: "#contact", // Replace with "/resume.pdf" once you add your CV to /public
  availability: {
    label: "Available for select roles & projects",
    available: true,
  },
  currentFocus: "Next.js, TypeScript, Design Systems & Edge APIs",
  yearsOfCraft: "4+ yrs",
  aboutParagraphs: [
    "I'm a software engineer focused on building thoughtful digital products from database schema to final pixel. I care deeply about performance budgets, readable architecture, and interfaces that feel effortless under your fingertips.",
    "Whether I'm architecting a full-stack application, refining a component library, or untangling a tricky latency bottleneck, I aim for software that stays maintainable long after launch day.",
  ],
  principles: [
    {
      title: "Clarity over cleverness",
      detail: "Clean types, predictable state, and code that teammates enjoy reading.",
    },
    {
      title: "Speed is a feature",
      detail: "Sub-second loads, crisp transitions, and lean bundles by default.",
    },
    {
      title: "Craft in the details",
      detail: "Keyboard shortcuts, accessible semantics, and tactile micro-interactions.",
    },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/yourusername",
      handle: "github.com/yourusername",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/yourusername",
      handle: "in/yourusername",
      icon: "linkedin",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/yourusername",
      handle: "@yourusername",
      icon: "twitter",
    },
    {
      label: "Email",
      href: "mailto:hello@alexmorgan.dev",
      handle: "hello@alexmorgan.dev",
      icon: "mail",
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES2024)", "Python", "SQL", "HTML5 / CSS3"],
  },
  {
    title: "Frontend & UI",
    items: ["Next.js", "React", "Tailwind CSS", "Design Systems", "Accessibility (WCAG)"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "PostgreSQL", "REST & GraphQL", "Redis", "Prisma / Drizzle"],
  },
  {
    title: "Tooling & Workflow",
    items: ["Git & GitHub Actions", "Docker", "Playwright / Vitest", "Vercel", "Linux"],
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Frontend",
  "Systems",
  "Tools",
];

export const projects: Project[] = [
  {
    id: "meridian-workspace",
    title: "Meridian Workspace",
    tagline: "Real-time collaborative issue tracker and roadmap planner for engineering teams.",
    category: "Full-Stack",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    status: "Live",
    featured: true,
    summary:
      "A keyboard-first project management workspace with optimistic updates, instant filtering, and live presence indicators.",
    description:
      "Built to explore how fast a web-based workspace can feel when local-first state patterns meet server-rendered Next.js routes. Meridian supports custom workflows, command-palette actions, and real-time multi-user sync without sluggish page reloads.",
    architecture:
      "Next.js App Router with Server Actions for mutations, PostgreSQL for relational data, and an optimistic client cache layer that reconciles conflicts cleanly on reconnect.",
    highlights: [
      "Keyboard-first navigation with full Cmd+K command palette and Vim-style list traversal.",
      "Optimistic UI updates keeping median interaction latency under 30ms.",
      "Role-based workspace permissions and shareable read-only roadmap views.",
    ],
    metrics: [
      { label: "Interaction Latency", value: "< 30ms" },
      { label: "Lighthouse Perf", value: "99 / 100" },
      { label: "Test Coverage", value: "92%" },
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "WebSockets"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/meridian",
  },
  {
    id: "foundry-ui",
    title: "Foundry Design System",
    tagline: "Accessible, token-driven React component primitives for high-density web apps.",
    category: "Frontend",
    year: "2025",
    role: "Design Engineer",
    status: "Open Source",
    featured: true,
    summary:
      "A lightweight set of 24 composable UI primitives with zero runtime CSS overhead, strict ARIA compliance, and dark/light token themes.",
    description:
      "Foundry bridges visual polish and strict accessibility. Every component ships with predictable keyboard navigation, focus management, and CSS custom property hooks so product teams can theme interfaces without fighting specificity.",
    architecture:
      "Published as tree-shakeable ESM modules built with TypeScript and Tailwind CSS v4 tokens, verified with automated Playwright accessibility audits.",
    highlights: [
      "24 composable primitives including Dialog, Drawer, Command, Combobox, and DataTable.",
      "Zero-flash theme switching driven purely by semantic CSS variables.",
      "Interactive documentation playground with live prop inspection.",
    ],
    metrics: [
      { label: "Core Bundle", value: "6.4 kB" },
      { label: "Components", value: "24" },
      { label: "A11y Score", value: "100%" },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "ARIA", "Storybook"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/foundry-ui",
  },
  {
    id: "pulse-telemetry",
    title: "Pulse Edge Telemetry",
    tagline: "Lightweight uptime monitoring and latency analytics across global regions.",
    category: "Systems",
    year: "2025",
    role: "Backend & Systems Engineer",
    status: "Case Study",
    summary:
      "Distributed HTTP health-check collector that aggregates p50/p95/p99 latency curves and dispatches webhook alerts within seconds.",
    description:
      "Designed as a lean alternative to bloated observability suites for indie products and mid-size teams. Pulse schedules synthetic probes across edge regions, stores rolled-up time-series windows, and renders crisp status pages.",
    architecture:
      "Worker-based probe scheduler feeding a batched ingestion queue, time-bucketed PostgreSQL aggregations, and cached edge status endpoints.",
    highlights: [
      "Sub-second anomaly detection with configurable Slack, Discord, and webhook alerts.",
      "Automatic multi-region verification to eliminate single-node false positives.",
      "Public embeddable status badges with 90-day uptime history bars.",
    ],
    metrics: [
      { label: "Checks / Day", value: "1.2M+" },
      { label: "Alert Dispatch", value: "< 4s" },
      { label: "Regions", value: "8" },
    ],
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    repoUrl: "https://github.com/yourusername/pulse-telemetry",
  },
  {
    id: "git-chronicle",
    title: "Git Chronicle CLI",
    tagline: "Zero-config changelog generator and release notes assistant for monorepos.",
    category: "Tools",
    year: "2024",
    role: "Author",
    status: "Open Source",
    summary:
      "Parses conventional commits across workspaces to generate clean Markdown release notes, contributor credits, and SemVer bump suggestions.",
    description:
      "Created to remove the friction of cutting consistent releases across multi-package repositories. Git Chronicle analyzes commit ranges, groups breaking changes automatically, and integrates directly into GitHub Actions.",
    architecture:
      "Standalone Node.js CLI with zero heavy runtime dependencies, deterministic commit AST parser, and pluggable Markdown/JSON formatters.",
    highlights: [
      "Supports monorepo package scoping and conventional commit categories out of the box.",
      "Dry-run preview mode with colorized terminal diff output.",
      "Drop-in GitHub Action workflow for automated release drafting.",
    ],
    metrics: [
      { label: "Install Size", value: "140 kB" },
      { label: "Parse Speed", value: "10k commits/s" },
      { label: "Dependencies", value: "2" },
    ],
    tech: ["TypeScript", "Node.js", "Git", "CLI", "GitHub Actions"],
    repoUrl: "https://github.com/yourusername/git-chronicle",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "role-current",
    period: "2024 — PRESENT",
    role: "Senior Full-Stack Engineer",
    company: "Northstar Labs",
    companyUrl: "https://example.com",
    location: "Remote",
    current: true,
    summary:
      "Leading architecture and UI engineering for core customer-facing web applications and internal developer tooling.",
    highlights: [
      "Architected a Next.js + TypeScript application platform serving 40k+ monthly active users with 99.95% uptime.",
      "Reduced initial page load time by 42% through server-component streaming, bundle splitting, and query caching.",
      "Established a shared component library and PR review guidelines adopted across 3 product squads.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Docker"],
  },
  {
    id: "role-previous",
    period: "2022 — 2024",
    role: "Software Engineer",
    company: "Craftline Digital",
    companyUrl: "https://example.com",
    location: "Hybrid",
    summary:
      "Built full-stack SaaS features, interactive dashboards, and REST APIs for B2B analytics products.",
    highlights: [
      "Designed and shipped an interactive reporting studio supporting real-time filters and CSV/PDF exports.",
      "Migrated legacy JavaScript modules to strict TypeScript, cutting production runtime regressions by 35%.",
      "Collaborated closely with product designers to ship WCAG AA-compliant workflows and keyboard shortcuts.",
    ],
    tech: ["React", "TypeScript", "Node.js", "GraphQL", "Redis"],
  },
  {
    id: "role-early",
    period: "2020 — 2022",
    role: "Frontend Developer & CS Foundations",
    company: "Independent & Open Source",
    location: "Remote",
    summary:
      "Built bespoke web applications for early-stage startups while contributing to open-source TypeScript tooling.",
    highlights: [
      "Delivered 8+ responsive marketing and web app launches with strong SEO and accessibility scores.",
      "Contributed documentation, bug fixes, and unit tests to community React and Node.js packages.",
    ],
    tech: ["TypeScript", "React", "CSS", "Node.js", "Git"],
  },
];

export const navItems = [
  { id: "about", index: "01", label: "About" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "contact", index: "04", label: "Contact" },
] as const;
