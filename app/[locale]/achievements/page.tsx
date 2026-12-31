import React from "react"
import type { Metadata } from "next"
import { AchievementsPage } from "@/features/achievements"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isId = locale === "id"
  const safeLocale = isId ? "id" : "en"

  return {
    title: isId ? "Prestasi & Sertifikasi" : "Achievements & Certifications",
    description: isId
      ? "20 sertifikasi terverifikasi Dicoding Indonesia dan penghargaan kompetisi inovasi Nuril Anwar di bidang Full-Stack & Applied AI."
      : "20 verified Dicoding certifications, competition honors, and technical credentials achieved by Nuril Anwar in Full-Stack and Applied AI Engineering.",
    alternates: {
      canonical: `/${safeLocale}/achievements`,
      languages: {
        en: "/en/achievements",
        id: "/id/achievements",
        "x-default": "/id/achievements",
      },
    },
  }
}

export default function Page() {
  return <AchievementsPage />
}
