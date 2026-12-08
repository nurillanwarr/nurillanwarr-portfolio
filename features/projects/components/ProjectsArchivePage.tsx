"use client"

import React, { useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useLocale } from "next-intl"
import { ArrowLeft, ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { DrawingSheet } from "@/components/shared/DrawingSheet"
import { PROJECTS, type ProjectData } from "../data"
import { HeroProjectPreview } from "./ProjectBlueprintPreview"
import { StatusDot } from "./ProjectPrimitives"

type FilterKey = "all" | "fullstack" | "applied-ai" | "mobile" | "blockchain-ai"
type ViewMode = "grid" | "ledger"

const EASE = [0.22, 1, 0.36, 1] as const

const FILTERS: { key: FilterKey; en: string; id: string }[] = [
  { key: "all", en: "All Sheets", id: "Semua Lembar" },
  { key: "fullstack", en: "Full-Stack", id: "Full-Stack" },
  { key: "applied-ai", en: "Applied AI", id: "AI Terapan" },
  { key: "mobile", en: "Mobile", id: "Mobile" },
  { key: "blockchain-ai", en: "Federated & Web3", id: "Federated & Web3" },
]

function matchesFilter(project: ProjectData, filter: FilterKey): boolean {
  if (filter === "all") return true
  if (filter === "fullstack") {
    return project.category === "fullstack" || project.category === "fullstack-ai"
  }
  if (filter === "applied-ai") {
    return (
      project.category === "applied-ai" ||
      project.category === "fullstack-ai" ||
      project.category === "mobile-ai" ||
      project.category === "blockchain-ai"
    )
  }
  if (filter === "mobile") {
    return project.category === "mobile" || project.category === "mobile-ai"
  }
  return project.category === filter
}

const pad = (n: number) => String(n).padStart(2, "0")

/**
 * Kartu Lead Spotlight (Full-width 12 kolom untuk proyek unggulan pertama pada tampilan Grid)
 */
function FeaturedLeadSheet({
  project,
  isId,
}: {
  project: ProjectData
  isId: boolean
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="group relative overflow-hidden border border-[#1C1C1A]/20 bg-[#FAF6F0] transition-colors duration-300 hover:border-[#A3724B]"
    >
      {/* Top CAD Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1C1A]/12 bg-[#F2ECE1]/70 px-5 py-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#736E65]">
        <div className="flex items-center gap-2.5">
          <span className="bg-[#1C1C1A] px-2 py-0.5 font-semibold text-[#FAF6F0]">
            {isId ? "LEMBAR UTAMA" : "FEATURED SHEET"}
          </span>
          <span className="font-semibold text-[#A3724B]">{project.sheetCode}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[#3D3A35]">
          <StatusDot type={project.statusType} />
          <span>{project.status}</span>
        </span>
      </div>

      {/* 12-Col Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Kiri: Bingkai Blueprint 7 kolom */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden border-b border-[#1C1C1A]/12 bg-[#F2ECE1] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] lg:border-r lg:border-b-0"
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <HeroProjectPreview project={project} />
          </div>

          {/* Hover Spec Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#1C1C1A]/15 bg-[#FAF6F0]/92 px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#524E47] backdrop-blur-xs transition-transform duration-300 lg:translate-y-full lg:group-hover:translate-y-0">
            <span>{project.experienceLabel}</span>
            <span className="font-semibold text-[#A3724B]">
              {project.dimWidth} × {project.dimHeight}
            </span>
          </div>
        </Link>

        {/* Kanan: Brief Eksekutif 5 kolom */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#A3724B]">
              {project.categoryLabel} · {project.role}
            </p>
            <Link href={`/projects/${project.slug}`} className="mt-2 block">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1C1A] transition-colors group-hover:text-[#A3724B] sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#736E65]">{project.subtitle}</p>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4742]">
              {project.summary}
            </p>

            {/* 3 Highlight Utama */}
            <ul className="mt-5 space-y-2 border-t border-[#1C1C1A]/10 pt-4">
              {project.highlights.slice(0, 3).map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3D3A35]"
                >
                  <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#A3724B]">
                    {pad(idx + 1)}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="border border-[#1C1C1A]/15 bg-[#EBE3D7]/65 px-2.5 py-0.5 font-mono text-[10.5px] text-[#3D3A35]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#1C1C1A]/10 pt-4">
            <span className="font-mono text-[10.5px] tracking-wider uppercase text-[#736E65]">
              {project.scaleBadge}
            </span>
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#1C1C1A] px-5 py-2 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0] transition-colors duration-300 hover:bg-[#8C5E38]"
            >
              <span>{isId ? "Buka Studi Kasus" : "Inspect Case Study"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/**
 * Kartu Arsitektur Blueprint (untuk grid 2 kolom — header CAD berada di atas pratinjau agar bersih)
 */
function BlueprintGridCard({
  project,
  index,
  isId,
}: {
  project: ProjectData
  index: number
  isId: boolean
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
      className="group relative flex flex-col overflow-hidden border border-[#1C1C1A]/18 bg-[#FAF6F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#A3724B] hover:shadow-[0_18px_40px_-24px_rgba(28,28,26,0.35)]"
    >
      {/* Top CAD Bar (tidak menimpa isi pratinjau) */}
      <div className="flex items-center justify-between border-b border-[#1C1C1A]/12 bg-[#F2ECE1]/70 px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#736E65]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#1C1C1A]">{project.sheetCode}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[#4A4742]">
          <StatusDot type={project.statusType} />
          <span className="max-w-[160px] truncate">{project.status}</span>
        </span>
      </div>

      {/* Preview Frame */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#1C1C1A]/12 bg-[#F2ECE1]"
      >
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <HeroProjectPreview project={project} />
        </div>

        {/* Copper Corner Brackets on Hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-[#A3724B] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r-2 border-b-2 border-[#A3724B] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#A3724B]">
            {project.categoryLabel}
          </div>

          <Link href={`/projects/${project.slug}`} className="mt-1.5 block">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#1C1C1A] transition-colors group-hover:text-[#A3724B]">
              {project.title}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-[#736E65]">
              {project.subtitle} — {project.role}
            </p>
          </Link>

          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#524E47]">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="border border-[#1C1C1A]/15 bg-[#EBE3D7]/60 px-2 py-0.5 font-mono text-[10.5px] text-[#3D3A35]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#1C1C1A]/10 pt-3.5">
          <span className="truncate pr-3 font-mono text-[10.5px] text-[#736E65]">
            {project.experienceLabel}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1C1C1A] transition-colors hover:text-[#A3724B]"
          >
            <span>{isId ? "Studi Kasus" : "Case Study"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

/**
 * Tampilan Index Ledger (Daftar Gambar Kerja CAD + Live Blueprint Inspector di sisi kanan)
 */
function IndexLedgerView({
  projects,
  isId,
}: {
  projects: ProjectData[]
  isId: boolean
}) {
  const [hoveredSlug, setHoveredSlug] = useState<string>(projects[0]?.slug ?? "")
  const activeProject =
    projects.find((p) => p.slug === hoveredSlug) ?? projects[0]

  if (!activeProject) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
    >
      {/* Kiri: Tabel Daftar Gambar Kerja (7 Kolom) */}
      <div className="lg:col-span-7">
        <div className="hidden grid-cols-12 border-b border-[#1C1C1A]/20 pb-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#736E65] sm:grid">
          <span className="col-span-2">{isId ? "KODE" : "SHEET"}</span>
          <span className="col-span-5">{isId ? "PROYEK & PERAN" : "PROJECT & ROLE"}</span>
          <span className="col-span-3">{isId ? "DISIPLIN" : "DISCIPLINE"}</span>
          <span className="col-span-2 text-right">{isId ? "TAHUN" : "YEAR"}</span>
        </div>

        <div className="divide-y divide-[#1C1C1A]/12 border-b border-[#1C1C1A]/15">
          {projects.map((project) => {
            const isSelected = project.slug === activeProject.slug
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onFocus={() => setHoveredSlug(project.slug)}
                className={`group relative grid grid-cols-1 gap-2 px-3 py-4 transition-colors duration-200 sm:grid-cols-12 sm:items-center ${
                  isSelected
                    ? "bg-[#FAF6F0]"
                    : "bg-transparent hover:bg-[#FAF6F0]/60"
                }`}
              >
                {/* Copper Active Indicator Bar */}
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-200 ${
                    isSelected ? "bg-[#A3724B]" : "bg-transparent"
                  }`}
                />

                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#1C1C1A] sm:col-span-2">
                  <span className={isSelected ? "text-[#A3724B]" : "text-[#1C1C1A]"}>
                    {project.sheetCode}
                  </span>
                </div>

                <div className="sm:col-span-5 sm:pr-3">
                  <div className="font-serif text-xl font-medium text-[#1C1C1A] transition-colors group-hover:text-[#A3724B]">
                    {project.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px] text-[#736E65]">
                    {project.role}
                  </div>
                </div>

                <div className="font-mono text-[10.5px] tracking-wider uppercase text-[#524E47] sm:col-span-3">
                  {project.categoryLabel}
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-[#736E65] sm:col-span-2 sm:justify-end sm:gap-2">
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A3724B] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Kanan: Live Blueprint Inspector Sticky (5 Kolom) */}
      <div className="lg:col-span-5">
        <div className="sticky top-28 border border-[#1C1C1A]/20 bg-[#FAF6F0] p-4 shadow-[0_20px_48px_-28px_rgba(28,28,26,0.3)]">
          <div className="mb-3 flex items-center justify-between border-b border-[#1C1C1A]/12 pb-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#8C5E38]">
            <span>{isId ? "INSPEKTOR LANGSUNG" : "LIVE SHEET INSPECTOR"}</span>
            <span>{activeProject.sheetCode}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <Link
                href={`/projects/${activeProject.slug}`}
                className="relative block aspect-[16/10] overflow-hidden border border-[#1C1C1A]/15 bg-[#F2ECE1]"
              >
                <HeroProjectPreview project={activeProject} />
              </Link>

              <div className="mt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-[#1C1C1A]">
                    {activeProject.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#524E47]">
                    <StatusDot type={activeProject.statusType} />
                    <span>{activeProject.year}</span>
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#524E47]">
                  {activeProject.summary}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {activeProject.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#1C1C1A]/15 bg-[#EBE3D7]/70 px-2 py-0.5 font-mono text-[10px] text-[#3D3A35]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#1C1C1A] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0] transition-colors hover:bg-[#8C5E38]"
                >
                  <span>{isId ? "Buka Detail Lembar" : "Open Full Case Study"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsArchivePage() {
  const locale = useLocale()
  const isId = locale === "id"
  const reduce = useReducedMotion()

  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [query, setQuery] = useState("")

  const filterCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: PROJECTS.length,
      fullstack: 0,
      "applied-ai": 0,
      mobile: 0,
      "blockchain-ai": 0,
    }
    for (const p of PROJECTS) {
      if (matchesFilter(p, "fullstack")) counts.fullstack++
      if (matchesFilter(p, "applied-ai")) counts["applied-ai"]++
      if (matchesFilter(p, "mobile")) counts.mobile++
      if (matchesFilter(p, "blockchain-ai")) counts["blockchain-ai"]++
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      if (!matchesFilter(project, activeFilter)) return false
      if (!q) return true
      const haystack = [
        project.title,
        project.subtitle,
        project.sheetCode,
        project.role,
        project.categoryLabel,
        project.summary,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeFilter, query])

  const showLeadSpotlight =
    viewMode === "grid" && activeFilter === "all" && query.trim() === "" && filteredProjects.length > 0
  const leadProject = showLeadSpotlight ? filteredProjects[0] : null
  const gridProjects = showLeadSpotlight ? filteredProjects.slice(1) : filteredProjects

  return (
    <main className="min-h-screen bg-transparent pb-28 pt-20 text-[#1C1C1A] sm:pt-24">
      <DrawingSheet variant="second" className="mt-2">
        <div className="relative overflow-hidden px-5 py-7 sm:px-8 sm:py-10 lg:px-14 lg:py-12">
            {/* Subtle Architectural Watermark */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-2 right-6 select-none font-serif text-[13vw] leading-none tracking-tight text-[#1C1C1A]/[0.03] lg:text-[150px]"
            >
              INDEX
            </div>

            {/* Top Navigation & Sheet Stamp */}
            <div className="relative flex flex-wrap items-center justify-between gap-4 pb-5">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 rounded-full border border-[#1C1C1A]/20 bg-[#FAF6F0] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#1C1C1A] uppercase transition-colors hover:border-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-[#FAF6F0]"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>{isId ? "Kembali ke Beranda" : "Back to Overview"}</span>
              </Link>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-[#736E65] uppercase">
                <span className="border border-[#1C1C1A] bg-[#FAF6F0] px-2.5 py-0.5 font-semibold text-[#1C1C1A]">
                  A-301
                </span>
                <span>{isId ? "ARSIP PROYEK // N28 LABS" : "PROJECT ARCHIVE // N28 LABS"}</span>
              </div>

              <motion.div
                aria-hidden
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: EASE }}
                style={{ originX: 0 }}
                className="absolute inset-x-0 bottom-0 h-px bg-[#1C1C1A]/15"
              />
            </div>

            {/* Editorial Header + 3-Cell CAD Summary */}
            <div className="relative mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="lg:col-span-8"
              >
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#A3724B] uppercase">
                  {isId ? "(03) KATALOG REKAYASA" : "(03) ENGINEERING INDEX"}
                </p>
                <h1 className="mt-2 font-serif text-4xl font-medium leading-[1.04] tracking-tight text-[#1C1C1A] sm:text-5xl lg:text-[54px]">
                  {isId ? (
                    <>
                      Katalog Proyek &amp;{" "}
                      <span className="italic text-[#A3724B]">Studi Kasus.</span>
                    </>
                  ) : (
                    <>
                      Selected Projects &amp;{" "}
                      <span className="italic text-[#A3724B]">Case Studies.</span>
                    </>
                  )}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#524E47] sm:text-base">
                  {isId
                    ? "Arsip terkurasi berisi sistem full-stack, aplikasi mobile, dan platform AI terapan — lengkap dengan dokumentasi arsitektur, alur kerja, dan studi kasus rekayasa."
                    : "A curated engineering register of full-stack platforms, mobile applications, and applied AI systems — documented with system architecture, workflows, and end-to-end case studies."}
                </p>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                className="lg:col-span-4"
              >
                <div className="grid grid-cols-2 gap-px border border-[#1C1C1A]/18 bg-[#1C1C1A]/18 font-mono">
                  <div className="bg-[#FAF6F0] px-4 py-3">
                    <div className="text-[9.5px] tracking-[0.16em] uppercase text-[#8C5E38]">
                      {isId ? "LEMBAR AKTIF" : "ACTIVE SHEETS"}
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-2xl font-bold text-[#1C1C1A]">
                        {pad(filteredProjects.length)}
                      </span>
                      <span className="text-[11px] text-[#736E65]">
                        / {pad(PROJECTS.length)}
                      </span>
                    </div>
                  </div>
                  <div className="bg-[#FAF6F0] px-4 py-3">
                    <div className="text-[9.5px] tracking-[0.16em] uppercase text-[#8C5E38]">
                      {isId ? "MODE TAMPILAN" : "VIEW MODE"}
                    </div>
                    <div className="mt-1.5 text-xs font-semibold uppercase text-[#1C1C1A]">
                      {viewMode === "grid"
                        ? isId
                          ? "Grid Lembar"
                          : "Sheet Grid"
                        : isId
                        ? "Daftar Indeks"
                        : "Index Ledger"}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Interactive Command Toolbar: Filters + Search + View Mode Switcher */}
            <div className="mt-8 flex flex-col gap-4 border-y border-[#1C1C1A]/15 py-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Filter Pills with sliding ink background */}
              <div className="flex flex-wrap items-center gap-1.5" role="tablist">
                {FILTERS.map((f) => {
                  const active = activeFilter === f.key
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(f.key)}
                      className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide transition-colors ${
                        active
                          ? "text-[#FAF6F0]"
                          : "border border-[#1C1C1A]/15 bg-[#FAF6F0]/80 text-[#3D3A35] hover:border-[#A3724B] hover:text-[#A3724B]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="archive-filter-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1C1C1A]"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>{isId ? f.id : f.en}</span>
                        <span
                          className={`text-[9.5px] ${
                            active ? "text-[#D49B6A]" : "text-[#736E65]"
                          }`}
                        >
                          {filterCounts[f.key]}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Search + View Mode Toggle */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-64 sm:flex-none">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#736E65]" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isId ? "Cari proyek, stack, kode..." : "Search title, stack, code..."
                    }
                    aria-label={isId ? "Cari proyek" : "Search projects"}
                    className="w-full rounded-full border border-[#1C1C1A]/20 bg-[#FAF6F0] py-1.5 pr-8 pl-8.5 font-mono text-xs text-[#1C1C1A] placeholder:text-[#736E65] focus:border-[#A3724B] focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label={isId ? "Hapus pencarian" : "Clear search"}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#736E65] hover:text-[#1C1C1A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Grid / Ledger Switcher */}
                <div
                  className="inline-flex items-center border border-[#1C1C1A]/20 bg-[#FAF6F0] p-0.5"
                  role="group"
                  aria-label={isId ? "Mode tampilan" : "View mode"}
                >
                  {(
                    [
                      {
                        mode: "grid" as const,
                        icon: LayoutGrid,
                        label: isId ? "Grid" : "Grid",
                      },
                      {
                        mode: "ledger" as const,
                        icon: List,
                        label: isId ? "Indeks" : "Ledger",
                      },
                    ]
                  ).map(({ mode, icon: Icon, label }) => {
                    const active = viewMode === mode
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setViewMode(mode)}
                        className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                          active
                            ? "text-[#FAF6F0]"
                            : "text-[#524E47] hover:text-[#1C1C1A]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="archive-view-mode"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                            className="absolute inset-0 bg-[#1C1C1A]"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10 hidden sm:inline">{label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Content Area */}
            {filteredProjects.length === 0 ? (
              <div className="mt-12 border border-dashed border-[#1C1C1A]/25 bg-[#FAF6F0]/70 p-10 text-center">
                <p className="font-mono text-sm text-[#524E47]">
                  {isId
                    ? "Tidak ada lembar proyek yang cocok dengan filter atau kata kunci tersebut."
                    : "No project sheets match the current filter or search query."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all")
                    setQuery("")
                  }}
                  className="mt-4 rounded-full bg-[#1C1C1A] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FAF6F0] transition-colors hover:bg-[#8C5E38]"
                >
                  {isId ? "Reset Filter" : "Reset Filters"}
                </button>
              </div>
            ) : viewMode === "ledger" ? (
              <IndexLedgerView projects={filteredProjects} isId={isId} />
            ) : (
              <div className="mt-8 space-y-6">
                <AnimatePresence mode="popLayout">
                  {leadProject && (
                    <FeaturedLeadSheet
                      key={`lead-${leadProject.slug}`}
                      project={leadProject}
                      isId={isId}
                    />
                  )}
                </AnimatePresence>

                {gridProjects.length > 0 && (
                  <motion.div layout className="grid gap-6 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                      {gridProjects.map((project, idx) => (
                        <BlueprintGridCard
                          key={project.slug}
                          project={project}
                          index={idx}
                          isId={isId}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            )}
          </div>
      </DrawingSheet>
    </main>
  )
}

export default ProjectsArchivePage
