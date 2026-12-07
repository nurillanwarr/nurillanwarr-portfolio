"use client"

import React, { useMemo, useState } from "react"
import { useLocale } from "next-intl"
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { DrawingSheet } from "@/components/shared/DrawingSheet"
import { PROJECTS, type ProjectData } from "../data"
import { HeroProjectPreview } from "./ProjectBlueprintPreview"
import { StatusDot } from "./ProjectPrimitives"

type FilterKey = "all" | "fullstack" | "applied-ai" | "mobile" | "blockchain-ai"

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

export function ProjectsArchivePage() {
  const locale = useLocale()
  const isId = locale === "id"
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")
  const [query, setQuery] = useState("")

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

  return (
    <main className="min-h-screen bg-transparent pb-24 pt-28 text-[#1C1C1A] sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <DrawingSheet variant="second">
          <div className="p-6 sm:p-10 lg:p-12">
            {/* Top Navigation & Sheet Stamp */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1C1A]/15 pb-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#736E65] uppercase transition-colors hover:text-[#A3724B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{isId ? "Kembali ke Beranda" : "Back to Overview"}</span>
              </Link>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-[#736E65] uppercase">
                <span className="rounded border border-[#1C1C1A]/20 bg-[#FAF6F0] px-2.5 py-0.5 font-semibold text-[#1C1C1A]">
                  A-301
                </span>
                <span>{isId ? "ARSIP PROYEK // N28 LABS" : "PROJECT ARCHIVE // N28 LABS"}</span>
              </div>
            </div>

            {/* Header */}
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A3724B] uppercase">
                  {isId ? "(03) KATALOG REKAYASA" : "(03) ENGINEERING INDEX"}
                </p>
                <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1C1A] sm:text-5xl">
                  {isId ? "Katalog Proyek & Studi Kasus." : "Selected Projects & Case Studies."}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#524E47] sm:text-base">
                  {isId
                    ? "Kumpulan sistem full-stack, aplikasi mobile, dan kecerdasan buatan terapan yang dirancang dan dibangun dengan dokumentasi arsitektur lengkap."
                    : "A curated index of full-stack platforms, mobile applications, and applied AI systems built with end-to-end engineering case studies."}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <div className="inline-flex items-baseline gap-2 rounded-xl border border-[#1C1C1A]/15 bg-[#FAF6F0] px-4 py-3 font-mono">
                  <span className="text-2xl font-bold text-[#1C1C1A]">
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                  <span className="text-xs tracking-wider text-[#736E65] uppercase">
                    / {String(PROJECTS.length).padStart(2, "0")}{" "}
                    {isId ? "Lembar Aktif" : "Active Sheets"}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="mt-8 flex flex-col gap-4 border-y border-[#1C1C1A]/12 py-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {FILTERS.map((f) => {
                  const active = activeFilter === f.key
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide transition-all ${
                        active
                          ? "border-[#1C1C1A] bg-[#1C1C1A] text-[#FAF6F0]"
                          : "border-[#1C1C1A]/20 bg-[#FAF6F0] text-[#3D3A35] hover:border-[#A3724B] hover:text-[#A3724B]"
                      }`}
                    >
                      {isId ? f.id : f.en}
                    </button>
                  )
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736E65]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isId ? "Cari proyek, stack, kode..." : "Search title, stack, code..."}
                  aria-label={isId ? "Cari proyek" : "Search projects"}
                  className="w-full rounded-full border border-[#1C1C1A]/20 bg-[#FAF6F0] py-2 pl-9 pr-4 font-mono text-xs text-[#1C1C1A] placeholder:text-[#736E65] focus:border-[#A3724B] focus:outline-none"
                />
              </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="mt-12 rounded-2xl border border-dashed border-[#1C1C1A]/20 bg-[#FAF6F0]/70 p-10 text-center">
                <p className="font-mono text-sm text-[#524E47]">
                  {isId
                    ? "Tidak ada proyek yang cocok dengan filter atau kata kunci tersebut."
                    : "No project sheets match the current filter or search query."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all")
                    setQuery("")
                  }}
                  className="mt-4 rounded-full bg-[#1C1C1A] px-4 py-2 font-mono text-xs font-semibold text-[#FAF6F0] transition-colors hover:bg-[#A3724B]"
                >
                  {isId ? "Reset Filter" : "Reset Filters"}
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <article
                    key={project.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#1C1C1A]/15 bg-[#FAF6F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#A3724B]/60 hover:shadow-xl"
                  >
                    {/* Blueprint Preview */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#1C1C1A]/12 bg-[#F2ECE1]"
                    >
                      <HeroProjectPreview project={project} />
                      <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md border border-[#1C1C1A]/20 bg-[#FAF6F0]/95 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-[#1C1C1A]">
                        <span>{project.sheetCode}</span>
                        <span className="text-[#736E65]">·</span>
                        <span className="text-[#736E65]">{project.year}</span>
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#A3724B] uppercase">
                            {project.categoryLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#524E47]">
                            <StatusDot type={project.statusType} />
                            <span>{project.status}</span>
                          </span>
                        </div>

                        <Link href={`/projects/${project.slug}`} className="mt-2 block">
                          <h2 className="font-serif text-2xl font-semibold text-[#1C1C1A] transition-colors group-hover:text-[#A3724B]">
                            {project.title}
                          </h2>
                          <p className="mt-1 font-mono text-xs text-[#736E65]">
                            {project.subtitle} — {project.role}
                          </p>
                        </Link>

                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#524E47]">
                          {project.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-[#1C1C1A]/15 bg-[#EBE3D7]/70 px-2 py-0.5 font-mono text-[11px] text-[#3D3A35]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#1C1C1A]/10 pt-4">
                        <span className="font-mono text-[11px] text-[#736E65]">
                          {project.experienceLabel}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#1C1C1A] uppercase transition-colors hover:text-[#A3724B]"
                        >
                          <span>{isId ? "Baca Studi Kasus" : "Read Case Study"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </DrawingSheet>
      </div>
    </main>
  )
}

export default ProjectsArchivePage
