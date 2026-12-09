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
  const [isDragging, setIsDragging] = useState(false)

  // State ref untuk mouse click-and-drag agar responsif tanpa re-render per piksel
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
    lastDeltaX: 0,
  })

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

  // Mouse Click & Drag horizontal (geser kiri/kanan dengan klik tahan mouse)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const container = sliderRef.current
    if (!container) return

    dragStateRef.current = {
      isDown: true,
      startX: e.pageX,
      startScrollLeft: container.scrollLeft,
      hasDragged: false,
      lastDeltaX: 0,
    }
    setIsDragging(true)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const state = dragStateRef.current
    if (!state.isDown) return
    const container = sliderRef.current
    if (!container) return

    const dx = e.pageX - state.startX
    state.lastDeltaX = dx
    if (Math.abs(dx) > 6) {
      state.hasDragged = true
    }
    container.scrollLeft = state.startScrollLeft - dx * 1.15
  }

  const finishDrag = () => {
    const state = dragStateRef.current
    if (!state.isDown) return
    state.isDown = false
    setIsDragging(false)

    // Jika geseran cukup jauh (> 55px), langsung snap ke slide berikutnya / sebelumnya
    if (state.hasDragged) {
      if (state.lastDeltaX < -55) {
        scrollToSlide(activeIndex)
      } else if (state.lastDeltaX > 55) {
        scrollToSlide(activeIndex - 2)
      } else {
        scrollToSlide(activeIndex - 1)
      }
    }
  }

  // Cegah Link terbuka secara tidak sengaja saat pengguna baru saja selesai drag
  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.hasDragged) {
      e.preventDefault()
      e.stopPropagation()
      dragStateRef.current.hasDragged = false
    }
  }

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
      className="relative w-full scroll-mt-24 bg-transparent pt-14 pb-8 md:pt-16 md:pb-10"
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

        {/* Track Slide Horizontal (Bebas Scroll Vertikal + Mouse Click & Drag Kiri/Kanan) */}
        <div
          ref={sliderRef}
          tabIndex={0}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={finishDrag}
          onMouseLeave={finishDrag}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") handleNext()
            if (e.key === "ArrowLeft") handlePrev()
          }}
          aria-label="Project blueprints carousel"
          className={`flex gap-6 overflow-x-auto pb-4 focus:outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-8 ${
            isDragging
              ? "cursor-grabbing select-none"
              : "cursor-grab snap-x snap-mandatory scroll-smooth"
          }`}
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
