import type { Locale } from "@/components/LocaleProvider";
import {
  experienceFr,
  navItemsFr,
  profileFr,
  projectsFr,
  skillGroupsFr,
  uiFr,
  type UIStrings,
} from "@/data/portfolio.fr";

export type ProjectCategory = "All" | "Full-Stack" | "Systems" | "Tools";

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
  /** Short label shown left of the dot in the projects timeline. */
  timelineTitle?: string;
  /** Essential key languages/frameworks shown on the timeline row (no +N truncation). */
  timelineTech?: string[];
  /** 1–2 line description shown right of the dot in the projects timeline. */
  timelineSummary?: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  /** Context shown on the card: personal project, or 1337 project with team size. */
  status: string;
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
 * PORTFOLIO DATA — YASSIR SBAI JOUILIL
 * ============================================================================
 */

export const profile: Profile = {
  name: "Yassir Sbai Jouilil",
  monogram: "YS",
  role: "Full-Stack & Backend Software Engineer",
  tagline:
    "Full-Stack Developer trained at 1337 Coding School (UM6P), combining modern web technologies (Next.js, React, TypeScript, Express, Django, PostgreSQL) with systems programming.",
  location: "Kenitra, Morocco",
  timezone: "Africa/Casablanca",
  email: "ysbai-jo.pro@outlook.com",
  resumeUrl: "/resume.pdf",
  availability: {
    label: "Open to work",
    available: true,
  },
  currentFocus: "Next.js, TypeScript, Node.js/Express, Django & PostgreSQL",
  yearsOfCraft: "2023 — 2026",
  aboutParagraphs: [
    "I'm a software engineering student at 1337 Coding School (UM6P) in Morocco, combining modern web technologies with systems programming. Through 1337's peer-to-peer Common Core and full-stack product builds, I focus on delivering clean, reliable solutions from concept to deployment.",
    "Recently I built PC Craft—a full-stack PC hardware store and 8-slot compatibility builder with Next.js, Express, Prisma, and PostgreSQL—and Atlas Walk, a trilingual (EN/FR/AR) Django e-commerce platform backed by an automated test suite. I speak Arabic (native), English (Upper-Intermediate), and French (Intermediate), and I'm available immediately for a 4 to 6 month Full-Stack or Backend internship.",
  ],
  principles: [
    {
      title: "Correctness by design",
      detail:
        "Atomic transactions, server-side Decimal pricing, Zod validation, and automated test coverage.",
    },
    {
      title: "Full-stack ownership",
      detail:
        "From PostgreSQL GIN indexes and JWT rotation to responsive, progressively enhanced UIs.",
    },
    {
      title: "Systems mindset",
      detail:
        "Grounded in C/C++ internals, HTTP protocols, Linux, and multi-container Docker Compose setups.",
    },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/VICTORxEVO",
      handle: "github.com/VICTORxEVO",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/ysbai-jo",
      handle: "in/ysbai-jo",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:ysbai-jo.pro@outlook.com",
      handle: "ysbai-jo.pro@outlook.com",
      icon: "mail",
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "C",
      "C++",
      "Bash",
    ],
  },
  {
    title: "Frontend & UI",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Vanilla JS",
    ],
  },
  {
    title: "Backend & Data",
    items: [
      "Node.js",
      "Express",
      "Django",
      "REST APIs",
      "JWT Authentication",
      "PostgreSQL",
      "Supabase",
      "MariaDB",
      "SQLite",
      "Prisma",
    ],
  },
  {
    title: "Systems & Tools",
    items: [
      "Docker",
      "Linux",
      "Git",
      "Bash Scripting",
      "AI-assisted coding",
    ],
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Systems",
  "Tools",
];

export const projects: Project[] = [
  {
    id: "pc-craft",
    title: "PC Craft",
    tagline:
      "Full-stack PC hardware store & interactive 8-slot custom PC builder with live compatibility checks.",
    timelineTitle: "PC Craft",
    timelineSummary:
      "Full-stack PC hardware store and custom 8-slot PC builder built with Next.js, React, Express, and PostgreSQL.",
    timelineTech: ["TypeScript", "Next.js", "React", "Express", "PostgreSQL", "Prisma"],
    category: "Full-Stack",
    year: "2026",
    role: "Full-Stack Developer",
    status: "Personal Project",
    featured: true,
    summary:
      "TypeScript e-commerce platform built with Next.js, React, Express, Prisma, and PostgreSQL 16 (Docker), featuring a shared hardware compatibility engine.",
    description:
      "PC Craft is a complete PC parts store and custom configurator. Users can assemble builds across 8 component slots with real-time compatibility validation (CPU sockets, RAM generation, case form factors, and PSU wattage) while browsing specs filtered directly on PostgreSQL JSONB columns.",
    architecture:
      "Next.js + React front end with TanStack Query and Zustand, paired with an Express REST API, Prisma ORM, PostgreSQL 16 (Docker) with GIN-indexed JSONB specs, Helmet, rate limiting, and Zod validation.",
    highlights: [
      "Interactive 8-slot PC builder with live compatibility checks shared between front end and back end.",
      "JWT authentication in HTTP-only cookies with rotated multi-device refresh tokens and role-based admin access.",
      "Cash-on-delivery checkout flow with atomic stock decrement, price-drift checks, and Moroccan retailer price comparison.",
    ],
    metrics: [
      { label: "Builder Slots", value: "8 Slots" },
      { label: "DB Indexing", value: "JSONB + GIN" },
      { label: "Auth", value: "JWT + Refresh" },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL 16",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Zod",
    ],
    repoUrl: "https://github.com/VICTORxEVO/PC-Craft",
  },
  {
    id: "atlas-walk",
    title: "Atlas Walk",
    tagline:
      "Modular 6-app trilingual e-commerce platform in English, French, and Arabic (RTL) with Stripe Checkout.",
    timelineTitle: "Atlas Walk",
    timelineSummary:
      "Trilingual e-commerce store (EN/FR/AR) built with Python and Django, featuring RTL support and variant stock tracking.",
    timelineTech: ["Python", "Django", "JavaScript", "SQLite", "Stripe"],
    category: "Full-Stack",
    year: "2026",
    role: "Full-Stack & Backend Developer",
    status: "Personal Project",
    featured: true,
    summary:
      "Built with Python, Django, Vanilla JS, and CSS logical properties—featuring variant-level stock, verified-buyer reviews, and automated tests.",
    description:
      "Atlas Walk is a modular 6-app Django store (catalog, cart, accounts, orders, reviews, favorites) supporting seamless English, French, and RTL Arabic layouts. It pairs a progressively enhanced Fetch API UI and light/dark themes with a strict, transactional back end.",
    architecture:
      "Django modular architecture with N+1-free product queries, server-side pricing in Decimal, Stripe Checkout (test mode) with verified webhook signatures and idempotent order payment, plus a custom Django Admin sales dashboard.",
    highlights: [
      "Trilingual support (EN / FR / AR) with full RTL layout powered by CSS logical properties.",
      "Variant-level stock tracking, session cart, wishlist, verified-buyer reviews, and Stripe webhook verification.",
      "Backed by an automated test suite using Django TestCase and unittest.mock.",
    ],
    metrics: [
      { label: "Test Suite", value: "Automated" },
      { label: "Languages", value: "EN / FR / AR" },
      { label: "Django Apps", value: "6 Modular" },
    ],
    tech: [
      "Python",
      "Django",
      "Stripe API",
      "SQLite",
      "Vanilla JS",
      "CSS3 (RTL)",
      "unittest.mock",
    ],
    repoUrl: "https://github.com/VICTORxEVO/atlas-walk",
  },
  {
    id: "webserv",
    title: "Custom HTTP Web Server",
    tagline:
      "Concurrent HTTP/1.1 web server engineered from scratch in standard C++98.",
    timelineTitle: "webserv",
    timelineSummary:
      "Custom HTTP/1.1 web server built from scratch in C++ to parse and serve requests.",
    timelineTech: ["C++", "HTTP/1.1", "Linux"],
    category: "Systems",
    year: "2025",
    role: "Systems Programmer · Team of 3",
    status: "1337 · Team of 3",
    summary:
      "Built with a team of three: a server core that reliably receives, parses, routes, and responds to concurrent HTTP requests.",
    description:
      "A 1337 team project built without high-level web frameworks to master TCP/IP socket programming, non-blocking I/O multiplexing, and HTTP protocol semantics from the ground up.",
    architecture:
      "Event-driven C++98 socket server handling concurrent client connections, incremental HTTP request parsing, static/CGI response generation, and error handling.",
    highlights: [
      "Engineered from scratch in strict standard C++98 with zero external web dependencies.",
      "Reliable concurrent request parsing, routing, and response lifecycle management.",
      "Deep practical mastery of HTTP/1.1 headers, status codes, and network protocols.",
    ],
    metrics: [
      { label: "Standard", value: "C++98" },
      { label: "Protocol", value: "HTTP / 1.1" },
      { label: "I/O Model", value: "Concurrent" },
    ],
    tech: ["C++98", "TCP/IP Sockets", "HTTP/1.1", "Linux", "Non-blocking I/O"],
    repoUrl: "https://github.com/FsHub-Major/webserv",
  },
  {
    id: "inception",
    title: "Complete Docker Web Infrastructure",
    tagline:
      "Multi-container web stack running NGINX, WordPress, MariaDB, Redis, and FTP with Docker Compose.",
    timelineTitle: "inception",
    timelineSummary:
      "Multi-container Docker stack running WordPress, NGINX, MariaDB, Redis, and FTP.",
    timelineTech: ["Docker", "NGINX", "MariaDB", "Redis", "WordPress"],
    category: "Tools",
    year: "2025",
    role: "Infrastructure Engineer",
    status: "1337 Project",
    summary:
      "Designed and deployed an isolated, containerized web infrastructure with custom Dockerfiles, TLS termination, and Redis caching.",
    description:
      "Inception orchestrates a production-style multi-service web environment where each service runs in its own hardened container connected over a private Docker network.",
    architecture:
      "Docker Compose setup coordinating an NGINX reverse proxy, WordPress application container, MariaDB relational database, Redis object cache, and an FTP server for the site's files.",
    highlights: [
      "Isolated service containers built from custom Dockerfiles with persistent volumes.",
      "NGINX entry point routing requests cleanly to WordPress and PHP-FPM.",
      "Integrated Redis caching layer to accelerate backend database performance.",
    ],
    metrics: [
      { label: "Containers", value: "5 Services" },
      { label: "Cache Layer", value: "Redis" },
      { label: "Orchestration", value: "Compose" },
    ],
    tech: ["Docker", "Docker Compose", "NGINX", "WordPress", "MariaDB", "Redis", "FTP"],
    repoUrl: "https://github.com/VICTORxEVO/inception",
  },
  {
    id: "minishell",
    title: "Command-Line Shell Program",
    tagline:
      "Custom Bash-like command-line interpreter built from scratch in C.",
    timelineTitle: "minishell",
    timelineSummary:
      "Bash-like UNIX command-line shell built from scratch in C.",
    timelineTech: ["C", "Linux", "POSIX"],
    category: "Systems",
    year: "2024",
    role: "Systems Programmer · Team of 2",
    status: "1337 · Team of 2",
    summary:
      "Built in a pair: a Unix shell interpreter implementing command parsing, process execution, pipelines, redirections, and environment variable management.",
    description:
      "Built in C to explore how POSIX shells tokenize input, manage file descriptors, fork child processes, and handle signals.",
    architecture:
      "Modular lexer/parser feeding an execution engine built on POSIX syscalls (`fork`, `execve`, `pipe`, `dup2`, `waitpid`) and custom built-in commands.",
    highlights: [
      "Custom tokenizer and parser handling quotes, environment variable expansion, and pipelines.",
      "Process lifecycle and file-descriptor management for redirections and multi-stage pipes.",
      "Implemented core shell built-ins and clean memory management in C.",
    ],
    metrics: [
      { label: "Language", value: "C" },
      { label: "Target", value: "POSIX / Bash" },
      { label: "Core", value: "Pipes & Env" },
    ],
    tech: ["C", "POSIX Syscalls", "Linux", "Shell Parsing", "Process Management"],
    repoUrl: "https://github.com/VICTORxEVO/minishell",
  },
];

/** Display order for the projects timeline (does not reorder the data arrays). */
export const projectTimelineOrder = [
  "minishell",
  "webserv",
  "inception",
  "atlas-walk",
  "pc-craft",
];

export const experience: ExperienceItem[] = [
  {
    id: "1337-education",
    period: "2023 — Present",
    role: "Software Engineering — Common Core",
    company: "1337 Coding School (UM6P)",
    location: "Morocco",
    current: true,
    summary:
      "Peer-to-peer, project-driven software engineering curriculum (42 Network) covering systems programming, algorithms, networking, containerization, and full-stack web architecture.",
    highlights: [
      "Built low-level systems in C and C++98 in team projects, including a custom Bash-like shell (minishell, pair) and a concurrent HTTP/1.1 web server (webserv, team of 3).",
      "Designed and deployed multi-container Docker infrastructure (NGINX, WordPress, MariaDB, Redis).",
      "Built full-stack web platforms in TypeScript (Next.js, Express, Prisma, PostgreSQL) and Python (Django, Stripe, automated tests).",
      "Seeking a 4 to 6 month end-of-studies internship as a Full-Stack or Backend Web Developer with an internship agreement provided by 1337.",
    ],
    tech: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Python",
      "Django",
      "PostgreSQL",
      "Docker",
      "C / C++",
    ],
  },
];

export const navItems = [
  { id: "about", index: "01", label: "About" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Education" },
  { id: "contact", index: "04", label: "Contact" },
] as const;

export const uiEn: UIStrings = {
  skipToContent: "Skip to content",
  nav: {
    menu: "Menu",
    switchThemeLight: "Switch to light mode",
    switchThemeDark: "Switch to dark mode",
    switchLanguage: "Passer en Français",
    toggleMenu: "Toggle navigation menu",
    backToTop: "back to top",
  },
  hero: {
    getInTouch: "Get in touch",
    viewProjects: "View Projects",
    copyEmail: "Copy Email",
    emailCopied: "Email Copied",
    resume: "Resume",
    baseAndTime: "Base & Local Time",
    currentFocus: "Current Focus",
    curriculum: "1337 UM6P",
  },
  about: {
    eyebrow: "About",
    title: "Engineering with intention",
    stackHeading: "Technical Stack",
    stackBadge: "Core Toolkit",
  },
  projects: {
    eyebrow: "Selected Work",
    title: "Projects built with craft",
    description:
      "A curated set of applications, infrastructure setups, and systems projects. Select any project to inspect its architecture and engineering notes.",
    caseStudy: "Case Study",
    code: "Code",
    live: "Live",
    categoryLabels: {
      All: "All",
      "Full-Stack": "Full-Stack",
      Systems: "Systems",
      Tools: "Tools",
    },
  },
  drawer: {
    close: "Close project details",
    overview: "Overview",
    architecture: "Architecture",
    highlights: "Key Highlights",
    stack: "Stack",
    visitLive: "Visit Live Project",
    viewSource: "View Source",
  },
  education: {
    eyebrow: "Education",
    title: "Where I've trained & built",
    description:
      "My software engineering curriculum at 1337 Coding School (UM6P) and the technical milestones behind my projects.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    description:
      "Whether you're hiring for an engineering team, planning a product, or just want to connect, my inbox is open.",
    directEmail: "Direct Email",
    copyEmail: "Copy email",
    copied: "Copied to clipboard",
    openMail: "Open Mail App",
    footerBuiltWith: "Crafted with Next.js & TypeScript.",
    quickNav: "Quick navigation:",
    copyright: "© 2026 Yassir Sbai Jouilil. All rights reserved.",
  },
  commandPalette: {
    placeholder: "Jump to section, open project, or run action...",
    noResults: "No matching commands for",
    jumpTo: "Jump to",
    emailCopied: "Email copied to clipboard",
    copyEmail: "Copy email",
    switchToLight: "Switch to Warm Paper Light theme",
    switchToDark: "Switch to Obsidian Dark theme",
    switchLanguage: "Switch language to Français (FR)",
    openSocial: "Open",
    footerHint: "↑↓ Navigate · ↵ Select",
  },
};

export function getPortfolioContent(locale: Locale) {
  if (locale === "fr") {
    return {
      profile: profileFr,
      skillGroups: skillGroupsFr,
      projects: projectsFr,
      experience: experienceFr,
      navItems: navItemsFr,
      ui: uiFr,
    };
  }
  return {
    profile,
    skillGroups,
    projects,
    experience,
    navItems,
    ui: uiEn,
  };
}
