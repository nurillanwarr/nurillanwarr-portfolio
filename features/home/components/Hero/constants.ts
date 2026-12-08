/**
 * Konstanta konfigurasi dan konten teks untuk Section 01 — Hero
 * Diselaraskan langsung dengan data resmi pada /public/resume.pdf.
 */

export const HERO_BADGE = {
  code: "A-101",
  caption: "NURIL ANWAR — SOFTWARE ENGINEER | FULL-STACK & APPLIED AI",
}

export const HERO_HEADLINE = {
  greeting: "Hi, I'm",
  name: "Nuril Anwar",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Applied AI Engineer",
    "Mobile & Backend Developer",
  ],
}

export const HERO_PORTRAIT = {
  src: "/profile.jpg",
  alt: "Nuril Anwar — Software Engineer",
  fig: "FIG. 01 — PORTRAIT",
  name: "Nuril Anwar",
  role: "Software Engineer · Full-Stack & Applied AI",
  status: "Open to work",
}

export const HERO_SOCIALS = [
  { label: "GitHub", href: "https://github.com/nurillanwarr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nurillanwarr" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nurill.anwarrr?utm_source=qr&obrf=c2NuNTRrcmhtaHEw",
  },
]

export const HERO_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "FastAPI",
  "Flutter",
  "PostgreSQL",
  "Applied AI",
]

export const HERO_ACTIONS = {
  primary: { label: "Download Resume", href: "/resume.pdf" },
  secondary: { label: "Start a Conversation", href: "#contact" },
}
