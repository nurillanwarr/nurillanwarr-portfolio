"use client"

import React from "react"
import { useTranslations } from "next-intl"

interface ProjectsProgressBarProps {
  activeIndex: number
  totalSheets: number
  onSelectSlide?: (index: number) => void
  onPrev?: () => void
  onNext?: () => void
}

/**
 * Komponen ProjectsProgressBar
 * Menampilkan bilah indikator slide interaktif di bagian bawah seksi Projects:
 * - Segmen indikator slide yang bisa diklik langsung untuk berpindah antar lembar (01..06)
 * - Tombol navigasi Prev (←) dan Next (→) bergaya arsitektural
 * - Nomor lembar aktif "01 / 06" di sisi kanan
 */
export const ProjectsProgressBar: React.FC<ProjectsProgressBarProps> = ({
  activeIndex,
  totalSheets,
  onSelectSlide,
  onPrev,
  onNext,
}) => {
  const t = useTranslations("projects")

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#55534E]">
      {/* Label Kiri */}
      <span className="hidden shrink-0 sm:inline">{t("progressBar")}</span>

      {/* Segmen Indikator Slide Interaktif (Seperti Slide Indicator Iqmal) */}
      <div className="flex flex-1 items-center gap-2">
        {Array.from({ length: totalSheets }, (_, i) => {
          const slideNum = i + 1
          const isActive = slideNum === activeIndex
          return (
            <button
              key={slideNum}
              type="button"
              onClick={() => onSelectSlide?.(i)}
              aria-label={`Go to project sheet ${slideNum}`}
              className="group relative flex h-5 flex-1 cursor-pointer items-center"
            >
              <span
                className={`block w-full rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-[3px] bg-[#1C1C1A]"
                    : "h-[1.5px] bg-[#1C1C1A]/20 group-hover:bg-[#A3724B]/60"
                }`}
              />
            </button>
          )
        })}
      </div>

      {/* Kontrol Prev / Next + Nomor Lembar Aktif (01 / 06) */}
      <div className="flex shrink-0 items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrev}
            disabled={activeIndex <= 1}
            aria-label="Previous project sheet"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1A]/30 bg-[#F5F2EB] text-[#1C1C1A] transition-all duration-200 hover:border-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={activeIndex >= totalSheets}
            aria-label="Next project sheet"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1A]/30 bg-[#F5F2EB] text-[#1C1C1A] transition-all duration-200 hover:border-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>
        </div>

        <span className="min-w-[48px] text-right font-semibold text-[#1C1C1A]">
          {String(activeIndex).padStart(2, "0")} /{" "}
          {String(totalSheets).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}

export default ProjectsProgressBar
