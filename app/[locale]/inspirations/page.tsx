import type { Metadata } from "next"
import { InspirationsPage } from "@/features/inspirations"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isId = locale === "id"
  const safeLocale = isId ? "id" : "en"

  return {
    title: isId ? "Inspirasi & Referensi" : "Design Inspirations",
    description: isId
      ? "Daftar website portofolio, studio arsitektur, dan design system yang menginspirasi rancangan Anwar.dev milik Nuril Anwar."
      : "Curated developer portfolios, architecture studios, and design systems that inspired Nuril Anwar's Anwar.dev portfolio.",
    alternates: {
      canonical: `/${safeLocale}/inspirations`,
      languages: {
        en: "/en/inspirations",
        id: "/id/inspirations",
        "x-default": "/id/inspirations",
      },
    },
  }
}

export default function Page() {
  return <InspirationsPage />
}
