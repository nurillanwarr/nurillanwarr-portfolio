import React from "react"
import type { Metadata } from "next"
import { AchievementsPage } from "@/features/achievements"

export const metadata: Metadata = {
  title: "Achievements & Certifications",
  description:
    "Verified Dicoding certifications, competition honors, and technical credentials achieved by Nuril Anwar in Full-Stack and Applied AI Engineering.",
  alternates: {
    languages: {
      en: "/en/achievements",
      id: "/id/achievements",
    },
  },
}

export default function Page() {
  return <AchievementsPage />
}
