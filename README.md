# Anwar.dev — Nuril Anwar Portfolio

Personal software engineering portfolio for **Nuril Anwar** (`Anwar.dev`) — **Software Engineer specializing in Full-Stack Web, Mobile, IoT, and Applied AI**, built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Three.js, Framer Motion, and GSAP.

[![Next.js](https://img.shields.io/badge/Next.js-16.4-18181B?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-3B5B78?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3B5B78?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-18181B?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![i18n](https://img.shields.io/badge/i18n-EN%20%7C%20ID-2F7D57?style=flat-square)](https://next-intl.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-3B5B78?style=flat-square)](./LICENSE)

**Live Site:** [nurillanwarr.vercel.app](https://nurillanwarr.vercel.app) · **LinkedIn:** [linkedin.com/in/nurilanwar](https://www.linkedin.com/in/nurilanwar) · **GitHub:** [@nurillanwarr](https://github.com/nurillanwarr)

---

## Highlights

- **Soft Engineering Lab Design System:** Warm paper canvas (`#F5F4F0`), crisp ink (`#18181B`), muted steel-blue accent (`#3B5B78`), and subtle millimeter grid surfaces — consistent across light pages, modals, and transitions.
- **Full Bilingual Support (`EN` & `ID`):** Powered by `next-intl` with Next.js 16 `proxy.ts` routing (`/en`, `/id`), localized project & achievement catalogs, bilingual MDX case studies, and a smooth language-switch loading overlay.
- **Interactive 3D & Scroll Choreography:**
  - **Three.js Kinetic System Core** (`HeroThreeCanvas.tsx`) with dual geodesic wireframes, orbital telemetry rings, pointer parallax, offscreen auto-pause, and `prefers-reduced-motion` support.
  - **Scroll-Linked Stages** (`ScrollStage.tsx`) with 3D perspective tilt, aperture splash reveal, spring pop-ins, and Lenis smooth scrolling.
  - **Editorial Preloader & Page Transitions** (`InitialPreloader.tsx`, `PageTransition.tsx`) with progressive left-to-right ink fill synced to a full-width bottom progress bar.
- **Command Palette (`⌘K` / `Ctrl+K`):** Instant keyboard navigation across all pages, featured projects, CV download, email copy, and locale switching.
- **Live Telemetry & Security:** Real-time GitHub Contributions heatmap (`/api/github-contributions`), live Surakarta clock & temperature (`Open-Meteo`), CSP/HSTS/X-Frame-Options headers, dynamic `sitemap.xml`, `robots.txt`, and localized `opengraph-image`.

---

## Portfolio Sections

| Route | Description |
| :--- | :--- |
| `/[locale]` | Hero + 3D Kinetic Core, About & 4 Engineering Pillars, compact Featured Projects Showcase, Achievements Preview, GitHub Contributions & Contact Colophon |
| `/[locale]/about` | Engineering overview, 4-domain skill matrix, industry & organizational timeline, UMS Informatics education & honors |
| `/[locale]/projects` | Filterable archive of featured software engineering projects with live search, Grid/List switcher, and vector architecture previews |
| `/[locale]/projects/[slug]` | Bilingual **MDX case studies** covering problem framing, system architecture, stack, and outcomes |
| `/[locale]/achievements` | **20 verified credentials** (3 competition awards + 17 Dicoding certifications totaling 805 verified study hours) with zoomable lightbox & official verification links |

---

## Featured Projects

1. **SIPASI PDAM** (`PRJ-01`) — Paperless correspondence & QR-signed PDF disposition system for PDAM Tirta Makmur SKH (*Next.js 16, Prisma, PostgreSQL*)
2. **FedCaretex** (`PRJ-02`) — Privacy-preserving federated diabetes detection with Opacus DP, Solidity & XAI (*PyTorch, Ethereum, Flutter, Next.js*)
3. **Synexa Apps** (`PRJ-03`) — Silver Medal I2ASPO UGM 2025 stroke monitoring & smartwatch companion (*Flutter, NestJS, TypeScript*)

---

## Project Structure

```text
├── app/
│   ├── [locale]/           # Localized App Router pages (home, about, projects, achievements, OG image)
│   └── api/                # Live GitHub contributions API route
├── components/
│   ├── layout/             # Navbar (TopBrandBar, BottomDock, CommandPalette), PageTransition, SmoothScroll
│   └── shared/             # InitialPreloader, ScrollStage, LanguageTransitionOverlay, MusicPlayer
├── configs/                # Site URL, metadata, and social links
├── features/
│   ├── home/               # Hero (Three.js), About, Contact (GitHub heatmap + Colophon)
│   ├── about/              # Detailed profile, skills, experience, education
│   ├── projects/           # Projects catalog, EN/ID translations, vector previews, bilingual MDX case studies
│   └── achievements/       # 20 verified credentials data, EN/ID translations, zoomable modal
├── i18n/                   # next-intl routing & request configuration
├── messages/               # en.json & id.json UI dictionaries
└── proxy.ts                # Next.js 16 locale routing proxy
```

---

## Local Development

```bash
# 1. Install dependencies
pnpm install

# 2. Run development server (http://localhost:3000)
pnpm dev

# 3. Type-check & production build
pnpm exec tsc --noEmit
pnpm build
```

---

## License

This project's source code is licensed under the [MIT License](./LICENSE) © 2026 **Nuril Anwar** (`Anwar.dev`). Personal content, resume, photos, and certificates remain the property of Nuril Anwar — please replace them with your own if you fork this repository.
