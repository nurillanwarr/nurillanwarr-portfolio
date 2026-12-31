"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { Link } from "@/i18n/navigation"
import { useLocale } from "next-intl"
import { ArrowUpRight, Award, Search, X } from "lucide-react"
import { ACHIEVEMENTS } from "../data"
import { ACHIEVEMENT_DESC_EN, ACHIEVEMENT_NAME_EN, formatAchievementDate, getAchievementName } from "../translations"
import type { Achievement } from "../types"
import { AchievementCard } from "./AchievementCard"
import { AchievementModal } from "./AchievementModal"

/**
 * Komponen AchievementsPage
 * Halaman katalog sertifikasi & penghargaan Nuril Anwar bergaya N28/Labs Architectural Sheet
 * dengan kejelasan filter, pencarian live, dan tautan verifikasi resmi Dicoding seperti Arsaludin.
 */
export const AchievementsPage: React.FC = () => {
  const locale = useLocale()
  const isId = locale === "id"
  const [selectedAchievement, setSelectedAchievement] =
    useState<Achievement | null>(null)
  const [filterType, setFilterType] = useState<"all" | "course" | "award">("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const heroStageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!heroStageRef.current) return
      const nodes = heroStageRef.current.querySelectorAll(".ach-gsap-in")
      if (!nodes.length) return
      gsap.fromTo(
        nodes,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", clearProps: "transform" }
      )
    })
    return () => mm.revert()
  }, [])

  const totalDicoding = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.type === "course").length,
    []
  )
  const totalAwards = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.type === "award").length,
    []
  )

  const totalHours = useMemo(
    () => ACHIEVEMENTS.reduce((sum, a) => sum + (a.duration_hours ?? 0), 0),
    []
  )

  const topCategories = useMemo(() => {
    const counts = new Map<string, number>()
    ACHIEVEMENTS.forEach((a) => {
      a.categories.forEach((c) => counts.set(c, (counts.get(c) || 0) + 1))
    })
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([cat]) => cat)
  }, [])

  const filteredAchievements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return ACHIEVEMENTS.filter((item) => {
      if (filterType !== "all" && item.type !== filterType) return false
      if (
        selectedCategory !== "all" &&
        !item.categories.includes(selectedCategory)
      ) {
        return false
      }
      if (q) {
        const haystack = [
          item.name,
          ACHIEVEMENT_NAME_EN[item.id] ?? "",
          item.issuing_organization,
          item.credential_id,
          item.description,
          ACHIEVEMENT_DESC_EN[item.id] ?? "",
          ...item.categories,
        ]
          .join(" ")
          .toLowerCase()
        return haystack.includes(q)
      }
      return true
    })
  }, [filterType, selectedCategory, searchQuery])

  const hasActiveFilters =
    filterType !== "all" ||
    selectedCategory !== "all" ||
    searchQuery.trim() !== ""

  const handleReset = () => {
    setFilterType("all")
    setSelectedCategory("all")
    setSearchQuery("")
  }

  return (
    <main className="min-h-screen bg-transparent pt-4 pb-28 text-[#18181B] sm:pt-6">
      <div
        id="achievements"
        className="mx-auto w-full max-w-[1440px] px-4 py-4 md:px-8 lg:px-12"
      >
        <div ref={heroStageRef}>
          {/* Compact Breadcrumb */}
          <div className="ach-gsap-in mb-7 flex items-center justify-between border-b border-[#18181B]/12 pb-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
            <Link
              href="/#achievements"
              className="group inline-flex items-center gap-2 text-[#18181B] transition-colors hover:text-[#3B5B78]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              <span>{isId ? "Beranda" : "Home"}</span>
            </Link>
            <span>{isId ? "KREDENSIAL TERVERIFIKASI · ANWAR.DEV" : "VERIFIED CREDENTIALS · ANWAR.DEV"}</span>
          </div>

          {/* Split-Stage Asymmetric Hero (Kiri 5 col: Judul + Stats | Kanan 7 col: Obsidian Award Spotlight) */}
          <div className="grid grid-cols-1 items-stretch gap-8 pb-8 lg:grid-cols-12">
            {/* Kiri (5 col): Editorial Header + 3 Inline Counters */}
            <div className="ach-gsap-in flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#3B5B78]">
                  {isId ? "PRESTASI & SERTIFIKASI" : "ACHIEVEMENTS & CREDENTIALS"}
                </div>
                <h1 className="mt-2 text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#18181B] sm:text-5xl">
                  {isId ? "Sertifikasi & " : "Certifications & "}
                  <span className="font-serif italic font-normal text-[#3B5B78]">
                    {isId ? "Penghargaan" : "Awards"}
                  </span>
                  <span className="text-[#4A6D8C]">.</span>
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#52525B] md:text-base">
                  {isId
                    ? "Sertifikat kompetensi resmi Dicoding Indonesia (terverifikasi tautan langsung) dan penghargaan kompetisi inovasi."
                    : "Verified Dicoding Indonesia competency credentials (with direct verification links) alongside competition awards."}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#18181B]/12 py-4 font-mono">
                <div>
                  <span className="block text-[9.5px] tracking-widest text-[#71717A] uppercase">
                    TOTAL
                  </span>
                  <span className="mt-1 block text-2xl font-semibold text-[#18181B]">
                    {String(ACHIEVEMENTS.length).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <span className="block text-[9.5px] tracking-widest text-[#2F7D57] uppercase">
                    DICODING
                  </span>
                  <span className="mt-1 block text-2xl font-semibold text-[#18181B]">
                    {String(totalDicoding).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <span className="block text-[9.5px] tracking-widest text-[#3B5B78] uppercase">
                    {isId ? "JAM BELAJAR" : "STUDY HRS"}
                  </span>
                  <span className="mt-1 block text-2xl font-semibold text-[#18181B]">
                    {totalHours}+
                  </span>
                </div>
              </div>
            </div>

            {/* Kanan (7 col): Light Editorial Featured Honor Card */}
            {ACHIEVEMENTS[0] && (
              <button
                type="button"
                onClick={() => setSelectedAchievement(ACHIEVEMENTS[0])}
                className="ach-gsap-in group grid w-full cursor-pointer grid-cols-1 items-center gap-5 overflow-hidden rounded-3xl border border-[#18181B]/14 bg-[#FFFFFF] p-5 text-left text-[#18181B] shadow-[0_18px_48px_-28px_rgba(24,24,27,0.14)] transition-colors hover:border-[#3B5B78]/60 sm:grid-cols-12 md:p-6 lg:col-span-7"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#18181B]/10 bg-[#F5F4F0] sm:col-span-5">
                  {ACHIEVEMENTS[0].image && (
                    <Image
                      src={ACHIEVEMENTS[0].image}
                      alt={getAchievementName(ACHIEVEMENTS[0], isId)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 30vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="sm:col-span-7">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#3B5B78]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#3B5B78] uppercase">
                    <Award className="h-3 w-3" />
                    <span>{isId ? "UNGGULAN" : "FEATURED HONOR"}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-xl font-medium leading-snug tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78] sm:text-2xl">
                    {getAchievementName(ACHIEVEMENTS[0], isId)}
                  </h2>
                  <p className="mt-1.5 font-mono text-[11px] text-[#71717A]">
                    {ACHIEVEMENTS[0].issuing_organization} · {formatAchievementDate(ACHIEVEMENTS[0].issue_date, isId)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#18181B] px-4 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors group-hover:bg-[#3B5B78]">
                    <span>{isId ? "Perbesar Sertifikat" : "Inspect"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Search & Filter Control Bar */}
          <div className="my-7 space-y-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              {/* Type Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  {
                    id: "all" as const,
                    label: isId
                      ? `SEMUA (${ACHIEVEMENTS.length})`
                      : `ALL (${ACHIEVEMENTS.length})`,
                  },
                  {
                    id: "course" as const,
                    label: isId
                      ? `DICODING (${totalDicoding})`
                      : `DICODING (${totalDicoding})`,
                  },
                  {
                    id: "award" as const,
                    label: isId
                      ? `LOMBA & PENGHARGAAN (${totalAwards})`
                      : `AWARDS (${totalAwards})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterType(tab.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 font-mono text-[11px] font-semibold tracking-wider transition-all duration-200 ${
                      filterType === tab.id
                        ? "bg-[#18181B] text-[#FFFFFF]"
                        : "border border-[#18181B]/20 bg-[#FFFFFF] text-[#52525B] hover:border-[#3B5B78] hover:text-[#18181B]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isId
                      ? "Cari sertifikat, ID, atau skill..."
                      : "Search certificate, ID, or skill..."
                  }
                  className="w-full rounded-full border border-[#18181B]/25 bg-[#FFFFFF] py-2 pr-9 pl-9 font-mono text-xs text-[#18181B] placeholder:text-[#8B8983] focus:border-[#3B5B78] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label={isId ? "Hapus pencarian" : "Clear search"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#71717A] hover:text-[#18181B]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase">
              <span className="mr-1 text-[#71717A]">
                {isId ? "Topik:" : "Topic:"}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                  selectedCategory === "all"
                    ? "border-[#18181B] bg-[#18181B] text-[#FFFFFF]"
                    : "border-[#18181B]/15 bg-[#FAF9F6] text-[#52525B] hover:border-[#3B5B78]"
                }`}
              >
                {isId ? "Semua" : "All"}
              </button>
              {topCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat ? "all" : cat))
                  }
                  className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                    selectedCategory === cat
                      ? "border-[#3B5B78] bg-[#3B5B78] text-[#FFFFFF]"
                      : "border-[#18181B]/15 bg-[#FAF9F6] text-[#52525B] hover:border-[#3B5B78]"
                  }`}
                >
                  {cat}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-auto cursor-pointer text-[#2C465E] underline underline-offset-4 hover:text-[#18181B]"
                >
                  {isId ? "Reset Filter" : "Reset Filters"}
                </button>
              )}
            </div>
          </div>

          {/* Certificates Grid or Clean Empty State */}
          {filteredAchievements.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAchievements.map((item) => (
                <AchievementCard
                  key={item.id}
                  achievement={item}
                  onSelect={setSelectedAchievement}
                />
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-[#18181B]/30 bg-[#FAF9F6] py-16 text-center">
              <p className="font-mono text-xs tracking-wider text-[#52525B] uppercase">
                {isId
                  ? "Tidak ada sertifikat yang cocok dengan pencarian."
                  : "No credentials match your current filter."}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 cursor-pointer rounded-full bg-[#18181B] px-5 py-2 font-mono text-xs text-[#FFFFFF] hover:bg-[#2C465E]"
              >
                {isId ? "Tampilkan Semua Sertifikat" : "Show All Credentials"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Zoomable Detail Modal */}
      <AchievementModal
        key={selectedAchievement?.id ?? "closed"}
        isOpen={selectedAchievement !== null}
        onClose={() => setSelectedAchievement(null)}
        achievement={selectedAchievement}
      />
    </main>
  )
}

export default AchievementsPage
