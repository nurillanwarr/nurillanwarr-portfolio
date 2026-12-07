"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { PROJECTS } from "../data"
import { ProjectCard } from "./ProjectCard"
import { ProjectsIntroColumn } from "./ProjectsIntroColumn"
import { ProjectsProgressBar } from "./ProjectsProgressBar"
import { StatusDot } from "./ProjectPrimitives"

/**
 * Komponen Utama ProjectsSection — Interactive Horizontal Slide Deck
 * Menggunakan pola slide horizontal bebas tanpa mengunci scroll vertikal (seperti iqmal.dev):
 * - Pengunjung tetap bebas scroll ke bawah menuju Contact kapan saja tanpa terjebak pin scroll
 * - Navigasi slide melalui tombol ← / →, klik segmen progress bar, swipe sentuh, atau trackpad horizontal
 * - Efek snap-x snap-mandatory dengan pratinjau tepi kartu berikutnya di sisi kanan
 */
export const ProjectsSection: React.FC = () => {
  const t = useTranslations("projects")
  const sliderRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<Array<HTMLDivElement | null>>([])
  const [activeIndex, setActiveIndex] = useState(1)

  const totalSheets = PROJECTS.length

  const legendItems: Array<{
    type: "internship" | "competition" | "thesis" | "coursework"
    label: string
  }> = [
    { type: "internship", label: t("status.internship") },
    { type: "competition", label: t("status.competition") },
    { type: "thesis", label: t("status.thesis") },
    { type: "coursework", label: t("status.coursework") },
  ]

  const scrollToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSheets - 1, index))
      const container = sliderRef.current
      const targetSlide = slideRefs.current[clamped]
      if (container && targetSlide) {
        container.scrollTo({
          left: targetSlide.offsetLeft - container.offsetLeft,
          behavior: "smooth",
        })
      }
      setActiveIndex(clamped + 1)
    },
    [totalSheets]
  )

  const handlePrev = useCallback(() => {
    scrollToSlide(activeIndex - 2)
  }, [activeIndex, scrollToSlide])

  const handleNext = useCallback(() => {
    scrollToSlide(activeIndex)
  }, [activeIndex, scrollToSlide])

  // Sinkronkan activeIndex saat pengguna menggeser/swipe track secara manual
  useEffect(() => {
    const container = sliderRef.current
    if (!container) return

    let rafId = 0
    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const scrollLeft = container.scrollLeft
        let closestIdx = 0
        let minDistance = Infinity

        slideRefs.current.forEach((slideEl, idx) => {
          if (!slideEl) return
          const slideLeft = slideEl.offsetLeft - container.offsetLeft
          const dist = Math.abs(slideLeft - scrollLeft)
          if (dist < minDistance) {
            minDistance = dist
            closestIdx = idx
          }
        })

        setActiveIndex(closestIdx + 1)
      })
    }

    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section
      id="projects"
      className="relative w-full scroll-mt-24 bg-transparent py-16 md:py-20"
    >
      {/* Anchor identifier untuk navigasi #process */}
      <span
        id="process"
        className="pointer-events-none absolute -top-24 opacity-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-12">
        {/* Header Seksi Bergaya Editorial Slide (Mirip Header Archive Iqmal) */}
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-[#1C1C1A]/20 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 flex items-center gap-3 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#A3724B]">
              <span>
                {t("sectionIndex")} {t("sectionLabel")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8C5E38]/30 bg-[#F5F2EB] px-2.5 py-0.5 text-[9px] font-semibold text-[#8C5E38]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8C5E38]" />
                {t("statusBadge")}
              </span>
            </div>

            <h2 className="text-3xl font-medium leading-[1.06] tracking-[-0.035em] text-[#1C1C1A] sm:text-4xl md:text-[46px]">
              {t("heading")}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#55534E] md:text-[15px]">
              {t("introDesc")}
            </p>
          </div>

          {/* Legenda Kategori Asal di Sisi Kanan */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#55534E]">
            {legendItems.map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <StatusDot type={item.type} />
                <span className="font-medium text-[#1C1C1A]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Track Slide Horizontal (Bebas Scroll Vertikal, Snap Halus per Kartu) */}
        <div
          ref={sliderRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") handleNext()
            if (e.key === "ArrowLeft") handlePrev()
          }}
          aria-label="Project blueprints carousel"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth focus:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-8"
        >
          {PROJECTS.map((project, idx) => (
            <div
              key={project.slug}
              ref={(el) => {
                slideRefs.current[idx] = el
              }}
              className="shrink-0 snap-start"
            >
              <ProjectCard project={project} index={idx} />
            </div>
          ))}
        </div>

        {/* Bilah Indikator Slide Interaktif + Tombol ← / → + 01 / 06 */}
        <ProjectsProgressBar
          activeIndex={activeIndex}
          totalSheets={totalSheets}
          onSelectSlide={scrollToSlide}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </section>
  )
}

export * from "../data"
export * from "./ProjectPrimitives"
export * from "./ProjectsIntroColumn"
export * from "./ProjectCard"
export * from "./ProjectsProgressBar"
export default ProjectsSection
