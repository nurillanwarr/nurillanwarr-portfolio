export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://nurillanwarr.my.id"

export const SITE_CONFIG = {
  name: "N28/Labs — Nuril Anwar",
  author: "Nuril Anwar",
  role: "Software Engineer | Full-Stack & Applied AI",
  location: "Surakarta, Central Java, Indonesia",
  email: "nurillanwarr.2005@gmail.com",
  url: SITE_URL,
  keywords: [
    "Nuril Anwar",
    "N28/Labs",
    "Software Engineer",
    "Full-Stack Developer",
    "Applied AI Engineer",
    "Next.js Developer",
    "TypeScript",
    "NestJS",
    "FastAPI",
    "Flutter Developer",
    "PostgreSQL",
    "RAG",
    "Surakarta",
    "Indonesia",
    "Muhammadiyah University of Surakarta",
  ],
  socials: {
    github: "https://github.com/nurillanwarr",
    linkedin: "https://www.linkedin.com/in/nurillanwarr",
    instagram:
      "https://www.instagram.com/nurill.anwarrr?utm_source=qr&obrf=c2NuNTRrcmhtaHEw",
  },
} as const
