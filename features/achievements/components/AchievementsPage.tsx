"use client"

import React, { useMemo, useState } from "react"
import { Link } from "@/i18n/navigation"
import { useLocale } from "next-intl"
import { Search, X } from "lucide-react"
import { DrawingSheet } from "@/components/shared/DrawingSheet"
import { ACHIEVEMENTS } from "../data"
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

  const totalDicoding = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.type === "course").length,
    []
  )
  const totalAwards = useMemo(
    () => ACHIEVEMENTS.filter((a) => a.type === "award").length,
    []
  )

  const topCategories = useMemo(() => {
    const counts = new Map<string, number>()
    ACHIEVEMENTS.forEach((a) => {
      a.categories.forEach((c) => counts.set(c, (counts.get(c) || 0) + 1))
    })
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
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
          item.issuing_organization,
          item.credential_id,
          item.description,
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
    <div className="min-h-screen bg-transparent pt-16 pb-28 text-[#1C1C1A] md:pt-20">
      <DrawingSheet id="achievements" className="mt-2">
        <div className="px-5 pt-6 pb-10 md:px-8 md:pt-8 md:pb-12 lg:px-12">
          {/* Top CAD Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1C1A]/15 pb-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#736E65]">
            <Link
              href="/#about"
              className="group inline-flex items-center gap-2 rounded-full border border-[#1C1C1A]/25 bg-[#F5F2EB] px-4 py-1.5 text-[10.5px] font-medium text-[#1C1C1A] transition-all duration-300 hover:border-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-[#FAF8F5]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              <span>{isId ? "Kembali ke Beranda" : "Back to Overview"}</span>
            </Link>

            <div className="hidden text-[10px] text-[#736E65]/85 sm:block">
              {isId
                ? "ARSIP // SERTIFIKASI RESMI & PENGHARGAAN"
                : "ARCHIVE // VERIFIED CREDENTIALS & AWARDS"}
            </div>

            <div className="flex items-center gap-2">
              <span className="border border-[#1C1C1A] bg-[#FAF8F5] px-2 py-0.5 font-semibold text-[#1C1C1A]">
                A-501
              </span>
              <span className="hidden md:inline">
                {ACHIEVEMENTS.length} {isId ? "KREDENSIAL" : "RECORDS"}
              </span>
            </div>
          </div>

          {/* Editorial Header + Compact Stats */}
          <div className="grid grid-cols-1 items-end gap-6 border-b border-[#1C1C1A]/20 pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#A3724B]">
                (05) {isId ? "PRESTASI & SERTIFIKASI" : "ACHIEVEMENTS & CREDENTIALS"}
              </div>
              <h1 className="mt-2 text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#1C1C1A] sm:text-5xl md:text-6xl">
                {isId ? "Sertifikasi & " : "Certifications & "}
                <span className="font-serif italic font-normal text-[#A3724B]">
                  {isId ? "Penghargaan" : "Awards"}
                </span>
                <span className="text-[#B7835A]">.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#55534E] md:text-base">
                {isId
                  ? "Kumpulan sertifikat kompetensi resmi Dicoding Indonesia (terverifikasi tautan langsung) dan penghargaan kompetisi inovasi tingkat nasional maupun internasional."
                  : "Verified Dicoding Indonesia competency credentials (with direct official verification links) alongside national and international competition awards."}
              </p>
            </div>

            {/* 3 Architectural Summary Counters */}
            <div className="grid grid-cols-3 border border-[#1C1C1A]/25 bg-[#F5F2EB] font-mono lg:col-span-5">
              <div className="border-r border-[#1C1C1A]/15 p-3.5">
                <span className="block text-[9.5px] tracking-widest text-[#736E65] uppercase">
                  {isId ? "TOTAL" : "TOTAL"}
                </span>
                <span className="mt-1 block text-2xl font-semibold text-[#1C1C1A]">
                  {String(ACHIEVEMENTS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="border-r border-[#1C1C1A]/15 p-3.5">
                <span className="block text-[9.5px] tracking-widest text-[#15803D] uppercase">
                  DICODING
                </span>
                <span className="mt-1 block text-2xl font-semibold text-[#1C1C1A]">
                  {String(totalDicoding).padStart(2, "0")}
                </span>
              </div>
              <div className="p-3.5">
                <span className="block text-[9.5px] tracking-widest text-[#A3724B] uppercase">
                  {isId ? "LOMBA" : "AWARDS"}
                </span>
                <span className="mt-1 block text-2xl font-semibold text-[#1C1C1A]">
                  {String(totalAwards).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          {/* Arsaludin-style Search & Filter Control Bar */}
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
                        ? "bg-[#1C1C1A] text-[#FAF6F0]"
                        : "border border-[#1C1C1A]/20 bg-[#FAF6F0] text-[#55534E] hover:border-[#A3724B] hover:text-[#1C1C1A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#736E65]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isId
                      ? "Cari sertifikat, ID, atau skill..."
                      : "Search certificate, ID, or skill..."
                  }
                  className="w-full rounded-full border border-[#1C1C1A]/25 bg-[#FAF6F0] py-2 pr-9 pl-9 font-mono text-xs text-[#1C1C1A] placeholder:text-[#8B8983] focus:border-[#A3724B] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#736E65] hover:text-[#1C1C1A]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase">
              <span className="mr-1 text-[#736E65]">
                {isId ? "Topik:" : "Topic:"}
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`cursor-pointer border px-2.5 py-1 transition-colors ${
                  selectedCategory === "all"
                    ? "border-[#1C1C1A] bg-[#1C1C1A] text-[#FAF6F0]"
                    : "border-[#1C1C1A]/15 bg-[#F5F2EB] text-[#55534E] hover:border-[#A3724B]"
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
                      ? "border-[#A3724B] bg-[#A3724B] text-[#FAF6F0]"
                      : "border-[#1C1C1A]/15 bg-[#F5F2EB] text-[#55534E] hover:border-[#A3724B]"
                  }`}
                >
                  {cat}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-auto cursor-pointer text-[#8C5E38] underline underline-offset-4 hover:text-[#1C1C1A]"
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
            <div className="border border-dashed border-[#1C1C1A]/30 bg-[#F5F2EB] py-16 text-center">
              <p className="font-mono text-xs tracking-wider text-[#55534E] uppercase">
                {isId
                  ? "Tidak ada sertifikat yang cocok dengan pencarian."
                  : "No credentials match your current filter."}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 cursor-pointer rounded-full bg-[#1C1C1A] px-5 py-2 font-mono text-xs text-[#FAF6F0] hover:bg-[#8C5E38]"
              >
                {isId ? "Tampilkan Semua Sertifikat" : "Show All Credentials"}
              </button>
            </div>
          )}
        </div>
      </DrawingSheet>

      {/* Zoomable Detail Modal */}
      <AchievementModal
        key={selectedAchievement?.id ?? "closed"}
        isOpen={selectedAchievement !== null}
        onClose={() => setSelectedAchievement(null)}
        achievement={selectedAchievement}
      />
    </div>
  )
}

export default AchievementsPage
