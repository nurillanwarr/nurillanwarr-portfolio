export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://nurillanwarr.vercel.app"

export const SITE_CONFIG = {
  name: "Nuril Anwar — Anwar.dev",
  author: "Nuril Anwar",
  role: "Software Engineer | Full-Stack & Applied AI",
  location: "Surakarta, Central Java, Indonesia",
  email: "nurillanwarr.2005@gmail.com",
  url: SITE_URL,
  keywords: [
    "Nuril Anwar",
    "Nuril Anwar Portofolio",
    "Portofolio Nuril Anwar",
    "Nuril Anwar Portfolio",
    "M. Nuril Anwar",
    "nurillanwarr",
    "Anwar.dev",
    "Nuril Anwar UMS",
    "Nuril Anwar Surakarta",
    "Software Engineer Surakarta",
    "Full-Stack Developer Indonesia",
    "Applied AI Engineer",
    "Next.js Developer",
    "TypeScript",
    "NestJS",
    "FastAPI",
    "Flutter Developer",
    "PostgreSQL",
    "RAG",
    "Universitas Muhammadiyah Surakarta",
    "Muhammadiyah University of Surakarta",
  ],
  socials: {
    github: "https://github.com/nurillanwarr",
    linkedin: "https://www.linkedin.com/in/nurilanwar",
    instagram:
      "https://www.instagram.com/nurill.anwarrr?utm_source=qr&obrf=c2NuNTRrcmhtaHEw",
  },
} as const
