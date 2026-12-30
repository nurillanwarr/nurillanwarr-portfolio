"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import gsap from "gsap"
import { useLocale } from "next-intl"
import { ArrowLeft, ArrowUpRight, LayoutGrid, List, Search, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { PROJECTS, type ProjectData } from "../data"
import { getLocalizedProject } from "../translations"
import { HeroProjectPreview } from "./ProjectBlueprintPreview"
import { StatusDot } from "./ProjectPrimitives"

type FilterKey = "all" | "fullstack" | "applied-ai" | "mobile" | "blockchain-ai"
type ViewMode = "grid" | "ledger"

const EASE = [0.22, 1, 0.36, 1] as const

const FILTERS: { key: FilterKey; en: string; id: string }[] = [
  { key: "all", en: "All Projects", id: "Semua Proyek" },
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
      className="group relative overflow-hidden rounded-3xl border border-[#FFFFFF]/10 bg-[#111113] text-[#FAF9F6] shadow-[0_24px_60px_-24px_rgba(17,17,19,0.5)] transition-colors duration-300 hover:border-[#93C5FD]/40"
    >
      {/* Top Dark Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/10 bg-[#17171B] px-5 py-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#FAF9F6]/60">
        <div className="flex items-center gap-2.5">
          <span className="rounded-full bg-[#93C5FD] px-2.5 py-0.5 font-semibold text-[#111113]">
            {isId ? "PROYEK UNGGULAN" : "FEATURED"}
          </span>
          <span className="font-semibold text-[#93C5FD]">{project.sheetCode}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[#FAF9F6]/80">
          <StatusDot type={project.statusType} />
          <span>{project.status}</span>
        </span>
      </div>

      {/* 12-Col Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Kiri: Bingkai Preview 7 kolom */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden border-b border-[#FFFFFF]/10 bg-[#FAF9F6] text-[#18181B] lg:col-span-7 lg:aspect-auto lg:min-h-[380px] lg:border-r lg:border-b-0"
        >
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <HeroProjectPreview project={project} />
          </div>

          {/* Hover Spec Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#18181B]/15 bg-[#FFFFFF]/92 px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#524E47] backdrop-blur-xs transition-transform duration-300 lg:translate-y-full lg:group-hover:translate-y-0">
            <span>{project.experienceLabel}</span>
            <span className="font-semibold text-[#3B5B78]">
              {project.year}
            </span>
          </div>
        </Link>

        {/* Kanan: Brief Eksekutif 5 kolom */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#93C5FD]">
              {project.categoryLabel} · {project.role}
            </p>
            <Link href={`/projects/${project.slug}`} className="mt-2 block">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#FFFFFF] transition-colors group-hover:text-[#93C5FD] sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 font-mono text-xs text-[#FAF9F6]/60">{project.subtitle}</p>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/75">
              {project.summary}
            </p>

            {/* 3 Highlight Utama */}
            <ul className="mt-5 space-y-2 border-t border-[#FFFFFF]/10 pt-4">
              {project.highlights.slice(0, 3).map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#FAF9F6]/80"
                >
                  <span className="mt-0.5 font-mono text-[10px] font-semibold text-[#93C5FD]">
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
                  className="rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/[0.06] px-2.5 py-0.5 font-mono text-[10.5px] text-[#FAF9F6]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#FFFFFF]/10 pt-4">
            <span className="font-mono text-[10.5px] tracking-wider uppercase text-[#FAF9F6]/55">
              {project.scaleBadge}
            </span>
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#111113] transition-colors duration-300 hover:bg-[#93C5FD]"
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
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#18181B]/10 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#3B5B78]/50 hover:shadow-[0_18px_40px_-24px_rgba(24,24,27,0.20)]"
    >
      {/* Top CAD Bar (tidak menimpa isi pratinjau) */}
      <div className="flex items-center justify-between border-b border-[#18181B]/12 bg-[#FAF9F6]/70 px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#18181B]">{project.sheetCode}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[#52525B]">
          <StatusDot type={project.statusType} />
          <span className="max-w-[160px] truncate">{project.status}</span>
        </span>
      </div>

      {/* Preview Frame */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#18181B]/12 bg-[#FAF9F6]"
      >
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <HeroProjectPreview project={project} />
        </div>

        {/* Copper Corner Brackets on Hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-[#3B5B78] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r-2 border-b-2 border-[#3B5B78] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#3B5B78]">
            {project.categoryLabel}
          </div>

          <Link href={`/projects/${project.slug}`} className="mt-1.5 block">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78]">
              {project.title}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-[#71717A]">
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
                className="border border-[#18181B]/15 bg-[#F5F4F0]/60 px-2 py-0.5 font-mono text-[10.5px] text-[#3D3A35]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#18181B]/10 pt-3.5">
          <span className="truncate pr-3 font-mono text-[10.5px] text-[#71717A]">
            {project.experienceLabel}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#18181B] transition-colors hover:text-[#3B5B78]"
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
        <div className="hidden grid-cols-12 border-b border-[#18181B]/20 pb-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#71717A] sm:grid">
          <span className="col-span-2">{isId ? "KODE" : "CODE"}</span>
          <span className="col-span-5">{isId ? "PROYEK & PERAN" : "PROJECT & ROLE"}</span>
          <span className="col-span-3">{isId ? "DISIPLIN" : "DISCIPLINE"}</span>
          <span className="col-span-2 text-right">{isId ? "TAHUN" : "YEAR"}</span>
        </div>

        <div className="divide-y divide-[#18181B]/12 border-b border-[#18181B]/15">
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
                    ? "bg-[#FFFFFF]"
                    : "bg-transparent hover:bg-[#FFFFFF]/60"
                }`}
              >
                {/* Copper Active Indicator Bar */}
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-200 ${
                    isSelected ? "bg-[#3B5B78]" : "bg-transparent"
                  }`}
                />

                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#18181B] sm:col-span-2">
                  <span className={isSelected ? "text-[#3B5B78]" : "text-[#18181B]"}>
                    {project.sheetCode}
                  </span>
                </div>

                <div className="sm:col-span-5 sm:pr-3">
                  <div className="font-serif text-xl font-medium text-[#18181B] transition-colors group-hover:text-[#3B5B78]">
                    {project.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px] text-[#71717A]">
                    {project.role}
                  </div>
                </div>

                <div className="font-mono text-[10.5px] tracking-wider uppercase text-[#524E47] sm:col-span-3">
                  {project.categoryLabel}
                </div>

                <div className="flex items-center justify-between font-mono text-xs text-[#71717A] sm:col-span-2 sm:justify-end sm:gap-2">
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#3B5B78] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Kanan: Live Blueprint Inspector Sticky (5 Kolom) */}
      <div className="lg:col-span-5">
        <div className="sticky top-28 rounded-2xl border border-[#18181B]/12 bg-[#FFFFFF] p-4 shadow-[0_20px_48px_-28px_rgba(24,24,27,0.18)]">
          <div className="mb-3 flex items-center justify-between border-b border-[#18181B]/12 pb-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#2C465E]">
            <span>{isId ? "PRATINJAU LANGSUNG" : "LIVE PREVIEW"}</span>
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
                className="relative block aspect-[16/10] overflow-hidden border border-[#18181B]/15 bg-[#FAF9F6]"
              >
                <HeroProjectPreview project={activeProject} />
              </Link>

              <div className="mt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-[#18181B]">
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
                      className="border border-[#18181B]/15 bg-[#F5F4F0]/70 px-2 py-0.5 font-mono text-[10px] text-[#3D3A35]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#18181B] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#2C465E]"
                >
                  <span>{isId ? "Buka Studi Kasus" : "Open Case Study"}</span>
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

  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")
  const [viewMode, setViewMode] = useState<ViewMode>("grid")
  const [query, setQuery] = useState("")
  const mastheadRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!mastheadRef.current) return
      const els = mastheadRef.current.querySelectorAll(".prj-gsap-in")
      if (!els.length) return
      gsap.fromTo(
        els,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out", clearProps: "transform" }
      )
    })
    return () => mm.revert()
  }, [])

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

  const localizedProjects = useMemo(
    () => PROJECTS.map((p) => getLocalizedProject(p, isId)),
    [isId]
  )

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return localizedProjects.filter((project, idx) => {
      if (!matchesFilter(project, activeFilter)) return false
      if (!q) return true
      const raw = PROJECTS[idx]
      const haystack = [
        project.title,
        project.subtitle,
        raw.subtitle,
        project.sheetCode,
        project.role,
        project.categoryLabel,
        raw.categoryLabel,
        project.summary,
        raw.summary,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeFilter, query, localizedProjects])

  const showLeadSpotlight =
    viewMode === "grid" && activeFilter === "all" && query.trim() === "" && filteredProjects.length > 0
  const leadProject = showLeadSpotlight ? filteredProjects[0] : null
  const gridProjects = showLeadSpotlight ? filteredProjects.slice(1) : filteredProjects

  return (
    <main className="min-h-screen bg-transparent pt-4 pb-28 text-[#18181B] sm:pt-6">
      <div className="relative mx-auto w-full max-w-[1440px] overflow-hidden px-4 py-4 md:px-8 lg:px-12">
            {/* Asymmetric Magazine Masthead (Kiri: Monolithic Count + H1 | Kanan: Deskripsi + Integrated Search & Filters) */}
            <div ref={mastheadRef} className="relative pb-6">
              <div className="prj-gsap-in mb-6 flex items-center justify-between border-b border-[#18181B]/12 pb-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 text-[#18181B] transition-colors hover:text-[#3B5B78]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{isId ? "Beranda" : "Home"}</span>
                </Link>
                <span>{isId ? "KATALOG PROYEK · ANWAR.DEV" : "PROJECT INDEX · ANWAR.DEV"}</span>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                {/* Kiri (5 col): Monolithic Number + Editorial Title */}
                <div className="prj-gsap-in lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-6xl leading-none font-normal text-[#3B5B78] sm:text-7xl">
                      {pad(filteredProjects.length)}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#71717A] uppercase">
                      / {pad(PROJECTS.length)} {isId ? "SISTEM" : "SYSTEMS"}
                    </span>
                  </div>
                  <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.03] tracking-tight text-[#18181B] sm:text-5xl">
                    {isId ? (
                      <>
                        Proyek &amp;{" "}
                        <span className="italic text-[#3B5B78]">Studi Kasus.</span>
                      </>
                    ) : (
                      <>
                        Selected{" "}
                        <span className="italic text-[#3B5B78]">Projects.</span>
                      </>
                    )}
                  </h1>
                </div>

                {/* Kanan (7 col): Deskripsi + Integrated Command Panel */}
                <div className="prj-gsap-in space-y-4 lg:col-span-7">
                  <p className="max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                    {isId
                      ? "Sistem full-stack, mobile, IoT, dan applied AI — dilengkapi arsitektur, tech stack, dan studi kasus rekayasa."
                      : "Full-stack, mobile, IoT, and applied AI systems — documented with architecture, tech stack, and case studies."}
                  </p>

                  {/* Search + View Toggle Row */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative min-w-[220px] flex-1">
                      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                          isId ? "Cari proyek, stack, kode..." : "Search title, stack, code..."
                        }
                        aria-label={isId ? "Cari proyek" : "Search projects"}
                        className="w-full rounded-full border border-[#18181B]/15 bg-[#FFFFFF] py-2 pr-8 pl-9 font-mono text-xs text-[#18181B] placeholder:text-[#71717A] focus:border-[#3B5B78] focus:outline-none"
                      />
                      {query && (
                        <button
                          type="button"
                          onClick={() => setQuery("")}
                          aria-label={isId ? "Hapus pencarian" : "Clear search"}
                          className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] hover:text-[#18181B]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Grid / Ledger Switcher */}
                    <div
                      className="inline-flex items-center rounded-full border border-[#18181B]/15 bg-[#FFFFFF] p-0.5"
                      role="group"
                      aria-label={isId ? "Mode tampilan" : "View mode"}
                    >
                      {(
                        [
                          {
                            mode: "grid" as const,
                            icon: LayoutGrid,
                            label: "Grid",
                          },
                          {
                            mode: "ledger" as const,
                            icon: List,
                            label: isId ? "Daftar" : "List",
                          },
                        ]
                      ).map(({ mode, icon: Icon, label }) => {
                        const active = viewMode === mode
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setViewMode(mode)}
                            className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                              active
                                ? "text-[#FFFFFF]"
                                : "text-[#524E47] hover:text-[#18181B]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="archive-view-mode"
                                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[#18181B]"
                              />
                            )}
                            <Icon className="relative z-10 h-3.5 w-3.5" />
                            <span className="relative z-10 hidden sm:inline">{label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Category Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1" role="tablist">
                    {FILTERS.map((f) => {
                      const active = activeFilter === f.key
                      return (
                        <button
                          key={f.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveFilter(f.key)}
                          className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide transition-colors ${
                            active
                              ? "text-[#FFFFFF]"
                              : "border border-[#18181B]/12 bg-[#FFFFFF] text-[#52525B] hover:border-[#3B5B78] hover:text-[#3B5B78]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="archive-filter-pill"
                              transition={{ type: "spring", stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#18181B]"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center gap-1.5">
                            <span>{isId ? f.id : f.en}</span>
                            <span
                              className={`text-[9.5px] ${
                                active ? "text-[#93C5FD]" : "text-[#71717A]"
                              }`}
                            >
                              {filterCounts[f.key]}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {filteredProjects.length === 0 ? (
              <div className="mt-12 border border-dashed border-[#18181B]/25 bg-[#FFFFFF]/70 p-10 text-center">
                <p className="font-mono text-sm text-[#524E47]">
                  {isId
                    ? "Tidak ada proyek yang cocok dengan filter atau pencarian."
                    : "No projects match the current filter or search query."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all")
                    setQuery("")
                  }}
                  className="mt-4 rounded-full bg-[#18181B] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#2C465E]"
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
    </main>
  )
}

export default ProjectsArchivePage
