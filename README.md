# Yassir Sbai Jouilil — Personal Portfolio

Personal developer portfolio showcasing my projects, technical background, and education at **1337 Coding School (UM6P)**. Built with Next.js, TypeScript, and Tailwind CSS in an **Obsidian & Copper** editorial theme with a **Warm Paper** light mode.

## Features

- **Bento Hero & Live Signal Cards** — Availability status, local time (`Africa/Casablanca`), current technical focus, one-click email copy, and direct resume PDF link.
- **Filterable Project Showcase & Case Study Drawer** — Category filtering (`All`, `Full-Stack`, `Systems`, `Tools`) with an accessible slide-over drawer detailing architecture, highlights, and metrics.
- **Keyboard-First Command Palette (`⌘K` / `Ctrl+K`)** — Quick jump to sections, open project case studies, copy email, toggle dark/light theme, or open external profiles.
- **Obsidian Dark & Warm Paper Light Themes** — CSS-variable-driven theming with zero-flash persistence and `Space Grotesk`, `Inter`, and `JetBrains Mono` typography.
- **Single-Source Content Config** — All profile info, skills, projects, and education data live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Tech Stack

- **Framework**: Next.js (App Router), React, TypeScript
- **Styling & UI**: Tailwind CSS, Lucide Icons, `next/font/google`
- **Package Manager**: `pnpm`

## Project Structure

```text
├── public/
│   └── resume.pdf                 # Downloadable CV
└── src/
    ├── app/
    │   ├── globals.css            # Obsidian & Warm Paper theme tokens
    │   ├── layout.tsx             # Fonts, metadata, and no-flash theme script
    │   └── page.tsx               # Entry page
    ├── components/
    │   ├── BentoHero.tsx          # Editorial hero & live status cards
    │   ├── ProjectsSection.tsx    # Filterable project grid
    │   ├── ProjectDrawer.tsx      # Slide-over case study drawer
    │   ├── AboutSection.tsx       # Bio, principles & technical stack
    │   ├── ExperienceTimeline.tsx # Education & engineering timeline
    │   ├── ContactSection.tsx     # Direct email copy & social links
    │   ├── CommandPalette.tsx     # ⌘K / Ctrl+K navigation modal
    │   ├── Navbar.tsx             # Sticky navigation & theme toggle
    │   ├── ScrollIndexRail.tsx    # Desktop section progress indicator
    │   └── AmbientGlow.tsx        # Subtle cursor-tracking radial glow
    └── data/
        └── portfolio.ts           # Centralized portfolio content
```

## Local Development

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
pnpm exec tsc --noEmit   # TypeScript check
pnpm run lint            # ESLint check
pnpm run build           # Production build
```

## Contact

- **Email**: [ysbai-jo.pro@outlook.com](mailto:ysbai-jo.pro@outlook.com)
- **GitHub**: [github.com/VICTORxEVO](https://github.com/VICTORxEVO)
- **LinkedIn**: [linkedin.com/in/ysbai-jo](https://linkedin.com/in/ysbai-jo)

## License

**All Rights Reserved** — see [`LICENSE`](LICENSE) for full terms. This repository is public for evaluation by recruiters and collaborators; copying, redistributing, or reusing the code or design without explicit written permission is prohibited.
