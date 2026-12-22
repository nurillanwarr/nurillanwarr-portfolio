# Anwar.dev — Nuril Anwar Portfolio (`nurillanwarr-portfolio`)

Personal software engineering portfolio for **Nuril Anwar** (`Anwar.dev`) — **Software Engineer specializing in Full-Stack Web, Mobile, IoT & Applied AI**, designed in the **Soft Engineering Lab** aesthetic: calm neutral surfaces, crisp typography, interactive Three.js 3D system visuals, and GSAP + Framer Motion choreography.

---

## 1. Brand Identity & Design System (`Anwar.dev`)

- **Brand Name:** `Anwar.dev`
- **Logo Mark:** Geometric white **`A`** with `#93C5FD` AI-core dot on a `#18181B` rounded square (`app/icon.svg`, `TopBrandBar`, `AboutStudioStamp`).
- **Color Palette (Soft Neutral + Muted Steel Accent):**

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Canvas** | `#F5F4F0` | Primary page background (*soft warm alabaster*) |
| **Pure Surface** | `#FFFFFF` | Solid cards, `TopBrandBar`, `BottomDock` (non-glass) |
| **Soft Surface** | `#FAF9F6` / `#ECEBE6` | Inset panels, preview frames, subtle badges |
| **Primary Ink** | `#18181B` | Headings, primary buttons, brand mark background |
| **Body / Muted** | `#52525B` / `#71717A` | Narrative text, monospace labels, metadata |
| **Primary Accent** | `#3B5B78` (hover `#2C465E`) | `.dev` accent, active indicators, Three.js geometry |
| **AI Core Highlight** | `#93C5FD` | Logo AI-core dot & dark-surface highlights |
| **Live Status** | `#2F7D57` | Availability & verified credential indicators |

---

## 2. Tech Stack

- **Framework:** Next.js 16.3.7 (App Router, Turbopack, React 19, TypeScript 5)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), `clsx`, `tailwind-merge`
- **3D & Motion:**
  - **Three.js (`three`)**: Interactive 3D Kinetic System Core in Hero (`HeroThreeCanvas.tsx`) with dual geodesic wireframes, 3 orbital telemetry rings, constellation nodes, pointer parallax, offscreen auto-pause, and `prefers-reduced-motion` guard.
  - **GSAP + ScrollTrigger + Lenis**: Smooth inertia scrolling (`SmoothScroll.tsx` with dual route-change refresh), hardened `gsap.matchMedia()` reveals (`ContactCta.tsx`), and parallax cards.
  - **Framer Motion**: Shared-element layout transitions, 3D tilt frames, interactive project showcases, and route transitions.
- **Internationalization (i18n):** `next-intl` (English `/en` & Indonesian `/id`)
- **Security & SEO:** CSP/HSTS/X-Frame-Options/Permissions-Policy headers in `next.config.ts`, bilingual metadata + JSON-LD `Person`/`WebSite`, dynamic `sitemap.ts`, `robots.ts`, and PWA `manifest.ts`.

---

## 3. Portfolio Scope

- **Home (`/[locale]`):** Hero + 3D Kinetic Core → About & 4 Engineering Pillars (Frontend, Backend & Data, Mobile, Applied AI) → Selected Projects Showcase → Achievements Highlights (3 featured credentials) → GitHub Contributions & `Anwar.dev` Contact Colophon.
- **About (`/[locale]/about`):** Profile Hero → Engineering Overview → 4-Domain Skill Matrix → Experience Timeline → Education (UMS Informatics) & Credentials → Closing Principle.
- **Projects (`/[locale]/projects` & `/projects/[slug]`):** 10 verified real projects (`SIPASI PDAM`, `NusaTerminal`, `FedCaretex`, `Synexa Apps`, `SEGER Exergame`, `Girantra`, `PhysioPulse IoT`, `Silancer`, `KOTAKFOTO`, `SmartWealth & ANN Insight`) with category filters, search, Grid/List toggle, and full MDX case studies.
- **Achievements (`/[locale]/achievements`):** 10 verified awards & Dicoding certificates with live search, filtering, and lightbox preview modal.

---

## 4. Local Development

```bash
# Install dependencies
pnpm install

# Run development server (http://localhost:3000)
pnpm dev

# Type-check & production build
pnpm exec tsc --noEmit
pnpm build
```
