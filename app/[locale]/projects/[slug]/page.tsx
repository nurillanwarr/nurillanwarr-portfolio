import React from "react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { routing } from "@/i18n/routing"
import { PROJECTS, ProjectDetailHeroNew, ProjectDetailColophon, SubSheetModulePreview } from "@/features/projects"
import { getLocalizedProject } from "@/features/projects/translations"
import { TableOfContents } from "@/components/shared/TableOfContents"

interface ProjectDetailPageProps {
  params: Promise<{
    locale: string
    slug: string
  }>
}

/**
 * Pre-generate static params for all supported locales and project slugs.
 */
export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of routing.locales) {
    for (const project of PROJECTS) {
      params.push({
        locale,
        slug: project.slug,
      })
    }
    // Backward compatibility for previously cached / bookmarked slug
    params.push({
      locale,
      slug: "sipasi-pdam-sukoharjo",
    })
  }
  return params
}

function findProjectBySlug(slug: string) {
  const normalized = slug === "sipasi-pdam-sukoharjo" ? "sipasi-pdam-surakarta" : slug
  return PROJECTS.find((p) => p.slug === slug || p.slug === normalized)
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const project = findProjectBySlug(slug)
  if (!project) {
    return { title: "Sheet Not Found" }
  }
  const safeLocale = locale === "id" ? "id" : "en"
  const localized = getLocalizedProject(project, safeLocale === "id")
  const title = `${project.title} — ${localized.subtitle}`
  const description = localized.summary || localized.description
  return {
    title,
    description,
    keywords: [...project.techStack, localized.categoryLabel, project.role, "Nuril Anwar"],
    alternates: {
      canonical: `/${safeLocale}/projects/${project.slug}`,
      languages: {
        en: `/en/projects/${project.slug}`,
        id: `/id/projects/${project.slug}`,
        "x-default": `/id/projects/${project.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/${safeLocale}/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}

async function resolveMdx(validSlug: string, rawLocale: string) {
  const safeLocale = rawLocale === "id" ? "id" : "en"
  try {
    const mod = await import(`@/features/projects/markdown/${validSlug}-${safeLocale}.mdx`)
    return mod.default
  } catch {
    try {
      const fallback = safeLocale === "id" ? "en" : "id"
      const fallbackMod = await import(`@/features/projects/markdown/${validSlug}-${fallback}.mdx`)
      return fallbackMod.default
    } catch {
      return null
    }
  }
}

/**
 * Halaman Detail Studi Kasus Proyek (`/projects/[slug]`)
 * Mengadopsi arsitektur 2 kolom Arsaludin dengan palet kertas sketsa arsitektur hangat (#F5F4F0 & #FFFFFF):
 * - Kolom Kiri:
 *   1. Bar navigasi Breadcrumbs (Home > Projects > Title)
 *   2. Banner Pratinjau Sistem aspect-video
 *   3. Overlapping metadata card bertekstur kertas vellum (#FFFFFF)
 *   4. Narasi studi kasus 8 bab lengkap via MDX berkinerja tinggi
 *   5. Modul cetak biru CAD (SubSheetModulePreview)
 * - Kolom Kanan (Sticky Sidebar):
 *   1. Navigasi Sticky "ON THIS PAGE" (Table of Contents) dengan scroll-spy aktif
 *   2. Kartu Side Informasi Proyek (Sheet Code, Status, Organisasi, Peran, Tech Stack, & Aksi)
 * - Bagian Bawah:
 *   Footer kolofon arsitektur N28 studio bergaya lembar gambar teknik
 */
export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug, locale } = await params
  const project = findProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const isId = locale === "id"
  const MdxContent = await resolveMdx(project.slug, locale)

  return (
    <main className="min-h-screen bg-[#F5F4F0] text-[#18181B] pt-20 pb-16 md:pt-24 md:pb-24">
      <div className="mx-auto w-full max-w-[1380px] px-4 md:px-6 lg:px-8">
        {/* 2-Column Responsive Layout: Left Article & Right Sticky Sidebar (TOC + Side Info) */}
        <div className="flex flex-col items-start gap-8 lg:flex-row">
          {/* Main Left Column (Article) */}
          <article className="w-full flex-1 min-w-0 pb-12 lg:pb-20">
            {/* Header, Aspect-Video Banner & Overlapping Card */}
            <ProjectDetailHeroNew project={project} locale={locale} />

            {/* MDX Case Study Content */}
            {MdxContent && (
              <div className="mt-10 md:mt-14 space-y-6 text-[#52525B]">
                <MdxContent />
              </div>
            )}

            {/* Technical Blueprint CAD Modules (Miracle Preview Style) */}
            <div className="mt-16 pt-10 border-t border-[#18181B]/15">
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.2em] text-[#2C465E] uppercase">
                {"// "}
                {isId ? "CETAK BIRU TEKNIS & MODUL SISTEM" : "TECHNICAL BLUEPRINT & SYSTEM MODULES"}
              </div>
              <h3
                id="cad-blueprint-modules"
                className="mt-2 text-xl font-bold tracking-tight text-[#18181B] sm:text-2xl"
              >
                {isId ? "Spesifikasi Modul & Pratinjau CAD" : "Module Specifications & CAD Previews"}
              </h3>
              <p className="mt-2 text-sm text-[#71717A]">
                {isId
                  ? "Diagram cetak biru interaktif yang merepresentasikan komponen arsitektur utama dari sistem ini:"
                  : "Interactive blueprint schematics representing the primary architectural components of this system:"}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#18181B]/15 bg-[#FFFFFF] p-4 shadow-sm transition-all hover:border-[#2C465E]/50">
                  <SubSheetModulePreview
                    sheet={project.subSheetLeft}
                    projectTitle={project.title}
                  />
                </div>
                <div className="rounded-2xl border border-[#18181B]/15 bg-[#FFFFFF] p-4 shadow-sm transition-all hover:border-[#2C465E]/50">
                  <SubSheetModulePreview
                    sheet={project.subSheetRight}
                    projectTitle={project.title}
                  />
                </div>
              </div>
            </div>
          </article>

          {/* Right Sidebar: Sticky Table of Contents (Arsaludin Standard) */}
          <aside className="sticky top-28 hidden w-64 xl:w-72 shrink-0 lg:block">
            <TableOfContents locale={locale} />
          </aside>
        </div>

        {/* Footer Arsitektur Studio */}
        <ProjectDetailColophon locale={locale} />
      </div>
    </main>
  )
}
