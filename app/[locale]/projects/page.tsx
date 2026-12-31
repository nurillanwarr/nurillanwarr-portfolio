import type { Metadata } from "next"
import { ProjectsArchivePage } from "@/features/projects"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isId = locale === "id"
  const safeLocale = isId ? "id" : "en"

  return {
    title: isId ? "Proyek & Studi Kasus" : "Projects & Case Studies",
    description: isId
      ? "Arsip proyek web full-stack, aplikasi mobile Flutter, dan sistem applied AI karya Nuril Anwar lengkap dengan studi kasus teknis."
      : "Curated archive of full-stack web platforms, mobile applications, and applied AI systems engineered by Nuril Anwar.",
    alternates: {
      canonical: `/${safeLocale}/projects`,
      languages: {
        en: "/en/projects",
        id: "/id/projects",
        "x-default": "/id/projects",
      },
    },
  }
}

export default function ProjectsPage() {
  return <ProjectsArchivePage />
}
