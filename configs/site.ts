export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://nurilanwar.dev"

export const SITE_CONFIG = {
  name: "N28/Labs — Nuril Anwar",
  author: "Nuril Anwar",
  role: "Software Engineer | Full-Stack & Applied AI",
  location: "Surakarta, Indonesia",
  url: SITE_URL,
  socials: {
    github: "https://github.com/nurillanwarr",
    linkedin: "https://www.linkedin.com/in/nurilanwar/",
    instagram: "https://www.instagram.com/nurill.anwarrr?utm_source=qr&obrf=c2NuNTRrcmhtaHEw",
  },
} as const
