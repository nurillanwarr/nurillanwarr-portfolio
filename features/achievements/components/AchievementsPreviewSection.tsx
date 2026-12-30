"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, Award, BadgeCheck, BookOpen } from "lucide-react"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { ScrollStage } from "@/components/shared/ScrollStage"
import { ACHIEVEMENTS } from "../data"
import { formatAchievementDate } from "../translations"
import type { Achievement } from "../types"
import { AchievementModal } from "./AchievementModal"

const EASE = [0.22, 1, 0.36, 1] as const

// 3 sertifikat unggulan untuk spill di beranda: I2ASPO Silver Medal + 2 Dicoding AI/LLM unggulan
const FEATURED_IDS = ["ach-01", "ach-08", "ach-10"]

/**
 * Komponen AchievementsPreviewSection
 * Tampilan singkat ("spill") 3 prestasi & sertifikasi unggulan di halaman Beranda,
 * ditempatkan antara SelectedProjectsSection dan ContactSection dalam tema N28/Labs.
 */
export const AchievementsPreviewSection: React.FC = () => {
  const locale = useLocale()
  const isId = locale === "id"
  const [selected, setSelected] = useState<Achievement | null>(null)

  const featured = FEATURED_IDS.map((id) =>
    ACHIEVEMENTS.find((item) => item.id === id)
  ).filter((item): item is Achievement => Boolean(item))

  return (
    <section
      id="achievements"
      aria-labelledby="home-achievements-title"
      className="relative w-full scroll-mt-24 bg-transparent px-4 py-12 text-[#18181B] md:px-8 md:py-16 lg:px-12"
    >
      <ScrollStage className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="relative pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="font-mono text-[10px] tracking-[0.22em] text-[#3B5B78] uppercase"
              >
                {isId
                  ? "(04) KREDENSIAL TERVERIFIKASI // RINGKASAN"
                  : "(04) VERIFIED CREDENTIALS // HIGHLIGHTS"}
              </motion.p>
              <motion.h2
                id="home-achievements-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.65, ease: EASE }}
                className="mt-2 font-serif text-3xl leading-none tracking-tight sm:text-4xl lg:text-5xl"
              >
                {isId ? "Prestasi & Sertifikasi" : "Achievements"}
                <span className="text-[#3B5B78]">.</span>
              </motion.h2>
            </div>

            <Link
              href="/achievements"
              className="group inline-flex items-center gap-2.5 self-start font-mono text-[11px] tracking-[0.18em] uppercase text-[#18181B] transition-colors hover:text-[#3B5B78] sm:self-auto"
            >
              <span>
                {isId
                  ? `Lihat Semua (${ACHIEVEMENTS.length})`
                  : `View All Achievements (${ACHIEVEMENTS.length})`}
              </span>
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.85, ease: EASE }}
            style={{ originX: 0 }}
            className="absolute inset-x-0 bottom-0 h-px bg-[#18181B]/15"
          />
        </div>

        {/* 3-Card Certificate Spill Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((item, idx) => {
            const isAward = item.type === "award"
            return (
              <motion.article
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 52,
                  scale: 0.86,
                  rotateY: idx === 0 ? -9 : idx === 2 ? 9 : 0,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                viewport={{ once: false, amount: 0.16, margin: "0px 0px -60px 0px" }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 18,
                  delay: idx * 0.09,
                }}
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setSelected(item)
                  }
                }}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#18181B]/12 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#3B5B78]/60 hover:shadow-[0_18px_38px_-24px_rgba(24,24,27,0.20)]"
              >
                {/* Top Strip */}
                <div className="flex items-center justify-between border-b border-[#18181B]/8 bg-[#FAF9F6] px-4 py-2 font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#71717A]">
                  <span className="font-semibold text-[#18181B]">{item.sheet_code}</span>
                  <span className="inline-flex items-center gap-1 text-[#3B5B78]">
                    {isAward ? (
                      <Award className="h-3 w-3" />
                    ) : (
                      <BookOpen className="h-3 w-3" />
                    )}
                    <span>{isAward ? (isId ? "Penghargaan" : "Award") : (isId ? "Sertifikasi" : "Course")}</span>
                  </span>
                </div>

                {/* Certificate Thumbnail */}
                <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#18181B]/8 bg-[#ECEBE6]">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                  {/* Siku Sudut Tembaga saat Hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t-2 border-l-2 border-[#3B5B78] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r-2 border-b-2 border-[#3B5B78] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>

                {/* Footer Info */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78] sm:text-[15px]">
                      {item.name}
                    </h3>
                    <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#71717A]">
                      <span className="truncate">{item.issuing_organization}</span>
                      {item.verified && (
                        <BadgeCheck
                          className="h-3.5 w-3.5 shrink-0 text-[#3B5B78]"
                          aria-label={isId ? "Terverifikasi" : "Verified"}
                        />
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#18181B]/10 pt-2.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717A]">
                    <span>{formatAchievementDate(item.issue_date, isId)}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#18181B] transition-colors group-hover:text-[#3B5B78]">
                      <span>{isId ? "Pratinjau" : "Inspect"}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Centered CTA Button (seperti Arsaludin dalam gaya N28/Labs) */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/achievements"
            className="group inline-flex items-center gap-3 rounded-full border border-[#18181B]/25 bg-[#FFFFFF] px-6 py-2.5 font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#18181B] transition-all duration-300 hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FFFFFF]"
          >
            <span>
              {isId ? "Lihat Semua Prestasi & Sertifikat" : "View All Achievements"}
            </span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </ScrollStage>

      {/* Modal Pratinjau Sertifikat Langsung dari Beranda */}
      <AchievementModal
        achievement={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}

export default AchievementsPreviewSection
