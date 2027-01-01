"use client"

import React, { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useLocale } from "next-intl"
import { ArrowLeft, ArrowUpRight, Search, Sparkles, X } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { INSPIRATIONS_DATA } from "../data"
import type { InspirationCategory } from "../types"

type FilterKey = "all" | InspirationCategory

const EASE = [0.22, 1, 0.36, 1] as const

const FILTERS: { key: FilterKey; en: string; id: string }[] = [
  { key: "all", en: "All References", id: "Semua Referensi" },
  { key: "portfolio", en: "Portfolios", id: "Portofolio" },
  { key: "studio", en: "Studios & Systems", id: "Studio & Sistem" },
]

const pad = (n: number) => String(n).padStart(2, "0")

export function InspirationsPage() {
  const locale = useLocale()
  const isId = locale === "id"

  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")
  const [query, setQuery] = useState("")

  const counts = useMemo(() => {
    return {
      all: INSPIRATIONS_DATA.length,
      portfolio: INSPIRATIONS_DATA.filter((i) => i.category === "portfolio").length,
      studio: INSPIRATIONS_DATA.filter((i) => i.category === "studio").length,
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INSPIRATIONS_DATA.filter((item) => {
      if (activeFilter !== "all" && item.category !== activeFilter) return false
      if (!q) return true
      const haystack = [
        item.name,
        item.author,
        item.role,
        item.location,
        item.code,
        item.description.en,
        item.description.id,
        ...item.adoptedFor.en,
        ...item.adoptedFor.id,
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeFilter, query])

  return (
    <main className="min-h-screen bg-transparent pt-4 pb-28 text-[#18181B] sm:pt-6">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-4 md:px-8 lg:px-12">
        {/* Compact Breadcrumb */}
        <div className="mb-7 flex items-center justify-between border-b border-[#18181B]/12 pb-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[#18181B] transition-colors hover:text-[#3B5B78]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>{isId ? "Beranda" : "Home"}</span>
          </Link>
          <span>{isId ? "INSPIRASI & KREDIT · ANWAR.DEV" : "INSPIRATIONS & CREDITS · ANWAR.DEV"}</span>
        </div>

        {/* Asymmetric Editorial Masthead */}
        <div className="grid grid-cols-1 gap-8 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-6xl leading-none font-normal text-[#3B5B78] sm:text-7xl">
                {pad(filtered.length)}
              </span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#71717A] uppercase">
                / {pad(INSPIRATIONS_DATA.length)} {isId ? "REFERENSI" : "REFERENCES"}
              </span>
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.03] tracking-tight text-[#18181B] sm:text-5xl">
              {isId ? (
                <>
                  Inspirasi &amp;{" "}
                  <span className="italic text-[#3B5B78]">Referensi.</span>
                </>
              ) : (
                <>
                  Design{" "}
                  <span className="italic text-[#3B5B78]">Inspirations.</span>
                </>
              )}
            </h1>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
              {isId
                ? "Kurasi portofolio developer, studio arsitektur, dan design system yang menginspirasi tata letak, tipografi, serta interaksi di Anwar.dev."
                : "A curated list of developer portfolios, architecture studios, and design systems that shaped the layout, typography, and interactions of Anwar.dev."}
            </p>

            {/* Search */}
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isId ? "Cari kreator, fitur, atau gaya..." : "Search creator, idea, or style..."
                }
                aria-label={isId ? "Cari referensi" : "Search references"}
                className="w-full rounded-full border border-[#18181B]/15 bg-[#FFFFFF] py-2 pr-8 pl-9 font-mono text-xs text-[#18181B] placeholder:text-[#71717A] focus:border-[#3B5B78] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={isId ? "Hapus pencarian" : "Clear search"}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#71717A] hover:text-[#18181B]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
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
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide transition-colors ${
                      active
                        ? "text-[#FFFFFF]"
                        : "border border-[#18181B]/12 bg-[#FFFFFF] text-[#52525B] hover:border-[#3B5B78] hover:text-[#3B5B78]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="inspirations-filter-pill"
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
                        {counts[f.key]}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#18181B]/25 bg-[#FFFFFF]/70 p-12 text-center">
            <p className="font-mono text-xs tracking-wider text-[#52525B] uppercase">
              {isId
                ? "Tidak ada referensi yang cocok dengan pencarian."
                : "No references match your search."}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all")
                setQuery("")
              }}
              className="mt-4 cursor-pointer rounded-full bg-[#18181B] px-5 py-2 font-mono text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#3B5B78]"
            >
              {isId ? "Reset Filter" : "Reset Filters"}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.a
                  key={item.id}
                  layout
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#18181B]/14 bg-[#FFFFFF] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B5B78]/65 hover:shadow-[0_16px_36px_-22px_rgba(24,24,27,0.18)] sm:p-6"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#18181B]/10 pb-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#3B5B78]">{item.code}</span>
                        <span>·</span>
                        <span>{item.location}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#71717A] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3B5B78]" />
                    </div>

                    {/* Title & Author */}
                    <div className="mt-4">
                      <div className="flex items-center gap-2">
                        <h2 className="font-serif text-2xl font-medium tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78]">
                          {item.name}
                        </h2>
                        {item.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#3B5B78]/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#3B5B78] uppercase">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>{isId ? "Utama" : "Core"}</span>
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[#71717A]">
                        {item.author} · {item.role}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="mt-3.5 text-sm leading-relaxed text-[#52525B]">
                      {isId ? item.description.id : item.description.en}
                    </p>
                  </div>

                  {/* Adopted For Tags */}
                  <div className="mt-5 border-t border-[#18181B]/10 pt-3.5">
                    <span className="block font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#3B5B78] uppercase">
                      {isId ? "Diambil untuk:" : "Adopted for:"}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(isId ? item.adoptedFor.id : item.adoptedFor.en).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#18181B]/12 bg-[#F5F4F0] px-2.5 py-0.5 font-mono text-[10px] text-[#3D3A35]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </main>
  )
}

export default InspirationsPage
