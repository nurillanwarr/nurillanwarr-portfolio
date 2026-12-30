"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { PROJECTS } from "../data"
import { getLocalizedProject } from "../translations"
import { HeroProjectPreview, SubSheetModulePreview } from "./ProjectBlueprintPreview"

const EASE = [0.22, 1, 0.36, 1] as const
const AUTOPLAY_MS = 8000

const COPY = {
  en: {
    eyebrow: "(03) Portfolio Showcase // Selected Systems",
    title: ["Selected", "Projects"],
    viewAll: "View all projects",
    highlights: "Highlights",
    viewProject: "View project",
    prev: "Prev",
    next: "Next project",
    overview: "System overview",
    register: "System register",
    autoplay: "Auto",
    paused: "Paused",
  },
  id: {
    eyebrow: "(03) Etalase Portofolio // Sistem Pilihan",
    title: ["Proyek", "Pilihan"],
    viewAll: "Lihat semua proyek",
    highlights: "Sorotan",
    viewProject: "Lihat proyek",
    prev: "Kembali",
    next: "Proyek berikutnya",
    overview: "Gambaran sistem",
    register: "Daftar sistem",
    autoplay: "Otomatis",
    paused: "Jeda",
  },
} as const

const pad = (n: number) => String(n).padStart(2, "0")

/** Teks yang muncul kata-per-kata dari balik "mask" (garis bawah). */
const MaskedWords: React.FC<{ text: string; className?: string; delay?: number }> = ({
  text,
  className,
  delay = 0,
}) => (
  <span className={className} aria-label={text}>
    {text.split(" ").map((word, i) => (
      <span key={word + i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.7, delay: delay + i * 0.06, ease: EASE }}
        >
          {word}
          {"\u00A0"}
        </motion.span>
      </span>
    ))}
  </span>
)

/**
 * SelectedProjectsSection — Feature Showcase (tema N28/Labs)
 *
 * Layout 7/5 asimetris:
 *  - Kiri (7): bingkai pratinjau CAD dengan tilt 3D, wipe clip-path + scan line saat berganti
 *  - Kanan (5): nomor besar bergulir, judul mask-reveal, ringkasan, highlights bertahap, stack, CTA
 *  - Bawah: "Drawing Register" 6 proyek dengan progress autoplay (berhenti saat hover / di luar layar)
 */
export const SelectedProjectsSection: React.FC = () => {
  const locale = useLocale()
  const isId = locale === "id"
  const c = isId ? COPY.id : COPY.en
  const reduce = useReducedMotion()

  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 0.35 })

  const [projectIndex, setProjectIndex] = useState(0)
  const [viewIndex, setViewIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [hovering, setHovering] = useState(false)

  const total = PROJECTS.length
  const project = getLocalizedProject(PROJECTS[projectIndex], isId)
  const autoplaying = inView && !hovering && !reduce

  /* ---------- Parallax watermark ---------- */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] })
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"])

  /* ---------- 3D tilt pada bingkai pratinjau ---------- */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 18 })
  const glareX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"])

  const onFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onFrameLeave = () => {
    mx.set(0)
    my.set(0)
  }

  /* ---------- Navigasi ---------- */
  const goTo = useCallback(
    (i: number, dir?: 1 | -1) => {
      const next = (i + total) % total
      if (next === projectIndex) return
      setDirection(dir ?? (next > projectIndex ? 1 : -1))
      setViewIndex(0)
      setProjectIndex(next)
    },
    [total, projectIndex]
  )

  const views = [
    { label: c.overview, caption: project.description, node: <HeroProjectPreview project={project} /> },
    {
      label: project.subSheetLeft.label,
      caption: project.subSheetLeft.caption,
      node: <SubSheetModulePreview sheet={project.subSheetLeft} projectTitle={project.title} />,
    },
    {
      label: project.subSheetRight.label,
      caption: project.subSheetRight.caption,
      node: <SubSheetModulePreview sheet={project.subSheetRight} projectTitle={project.title} />,
    },
  ]
  const view = views[viewIndex]
  const goView = (step: 1 | -1) => setViewIndex((v) => (v + step + views.length) % views.length)

  /* ---------- Autoplay (timer di callback, bukan setState sinkron di effect) ---------- */
  useEffect(() => {
    if (!autoplaying) return
    const id = window.setTimeout(() => goTo(projectIndex + 1, 1), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [autoplaying, projectIndex, goTo])

  /* ---------- Keyboard ← / → saat section difokuskan ---------- */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(projectIndex + 1, 1)
    if (e.key === "ArrowLeft") goTo(projectIndex - 1, -1)
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="selected-projects-title"
      onKeyDown={onKeyDown}
      className="relative mx-auto max-w-[1440px] scroll-mt-24 px-3 py-6 md:px-6 lg:px-8"
    >
      {/* Signature Dual-Tone Contrast Band: Deep Obsidian #111113 */}
      <div className="relative overflow-hidden rounded-3xl border border-[#FFFFFF]/10 bg-[#111113] px-5 pt-10 pb-12 text-[#FAF9F6] shadow-[0_28px_70px_-28px_rgba(17,17,19,0.55)] md:px-10 md:pt-14 md:pb-16 lg:px-14">
        {/* Watermark parallax */}
        <motion.div
          aria-hidden
          style={{ x: watermarkX }}
          className="pointer-events-none absolute inset-x-0 top-2 select-none whitespace-nowrap text-center font-serif text-[20vw] leading-none tracking-tight text-[#FFFFFF]/[0.03] lg:text-[13vw]"
        >
          PROJECTS
        </motion.div>

        <div className="relative">
          {/* ================= Header ================= */}
          <header className="relative pb-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="font-mono text-[10px] tracking-[0.22em] text-[#93C5FD] uppercase"
                >
                  {c.eyebrow}
                </motion.p>
                <h2
                  id="selected-projects-title"
                  className="mt-2 font-serif text-4xl leading-none tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[54px]"
                >
                  {c.title.map((w, i) => (
                    <span key={w} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                      <motion.span
                        className="inline-block"
                        initial={{ y: "100%", opacity: 0 }}
                        whileInView={{ y: "0%", opacity: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.75, delay: 0.06 + i * 0.07, ease: EASE }}
                      >
                        {w}
                        {i === c.title.length - 1 ? <span className="text-[#93C5FD]">.</span> : "\u00A0"}
                      </motion.span>
                    </span>
                  ))}
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 self-start font-mono text-[11px] tracking-[0.2em] uppercase text-[#FAF9F6]/85 transition-colors hover:text-[#93C5FD] sm:self-auto"
              >
                <span className="relative">
                  {c.viewAll}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-[#93C5FD] transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </span>
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#FFFFFF]/12"
            />
          </header>

        {/* ================= Showcase ================= */}
        <div
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
        >
          {/* -------- Kiri: pratinjau -------- */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-7"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onMouseMove={onFrameMove}
              onMouseLeave={onFrameLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative rounded-2xl border border-[#FFFFFF]/12 bg-[#1A1A1E] p-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]"
            >
              {/* Label kode proyek */}
              <div className="pointer-events-none absolute -top-6 left-2 right-2 hidden items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-[#FAF9F6]/40 uppercase sm:flex">
                <span>{project.sheetCode}</span>
                <span className="h-px flex-1 bg-[#FFFFFF]/12" />
                <span>{project.year}</span>
              </div>

              <div className="group/frame relative aspect-[16/10] overflow-hidden rounded-xl border border-[#FFFFFF]/10 bg-[#FAF9F6] text-[#18181B]">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.div
                    key={`${project.slug}-${viewIndex}`}
                    custom={direction}
                    initial={
                      reduce
                        ? { opacity: 0 }
                        : { clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", scale: 1.06 }
                    }
                    animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0% 0 0%)", scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0.4, scale: 0.97 }}
                    transition={{ duration: 0.85, ease: EASE }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    {view.node}
                  </motion.div>
                </AnimatePresence>

                {/* Scan line tembaga yang menyapu saat berganti */}
                {!reduce && (
                  <motion.div
                    key={`scan-${project.slug}-${viewIndex}`}
                    aria-hidden
                    initial={{ left: direction > 0 ? "100%" : "0%", opacity: 1 }}
                    animate={{ left: direction > 0 ? "0%" : "100%", opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE }}
                    className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[#3B5B78] shadow-[0_0_18px_4px_rgba(59,91,120,0.45)]"
                  />
                )}

                {/* Glare halus mengikuti kursor */}
                <motion.div
                  aria-hidden
                  style={{ left: glareX }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover/frame:opacity-100"
                />

                {(
                  [
                    { step: -1 as const, side: "left-3", label: isId ? "Tampilan sebelumnya" : "Previous view", glyph: "‹" },
                    { step: 1 as const, side: "right-3", label: isId ? "Tampilan berikutnya" : "Next view", glyph: "›" },
                  ]
                ).map((b) => (
                  <motion.button
                    key={b.side}
                    type="button"
                    aria-label={b.label}
                    onClick={() => {
                      setDirection(b.step)
                      goView(b.step)
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className={`absolute top-1/2 ${b.side} z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#18181B]/15 bg-[#FFFFFF]/85 text-xl text-[#18181B] backdrop-blur-sm transition-colors hover:border-[#3B5B78] hover:bg-[#18181B] hover:text-[#FFFFFF]`}
                  >
                    {b.glyph}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <div className="mt-5 flex items-start justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${project.slug}-cap-${viewIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="min-w-0"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                    {pad(viewIndex + 1)} / {pad(views.length)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase">{view.label}</p>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#FAF9F6]/65">{view.caption}</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex shrink-0 gap-1.5 pt-1">
                {views.map((v, i) => (
                  <button
                    key={v.label + i}
                    type="button"
                    aria-label={isId ? `Tampilan ${i + 1}` : `View ${i + 1}`}
                    onClick={() => {
                      setDirection(i > viewIndex ? 1 : -1)
                      setViewIndex(i)
                    }}
                    className="relative h-1 w-6 overflow-hidden rounded-full bg-[#FFFFFF]/15"
                  >
                    {i === viewIndex && (
                      <motion.span
                        layoutId="selected-view-indicator"
                        className="absolute inset-0 rounded-full bg-[#93C5FD]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* -------- Kanan: detail -------- */}
          <div className="relative flex flex-col lg:col-span-5">
            {/* Nomor besar bergulir */}
            <div className="flex items-end justify-between border-b border-[#FFFFFF]/12 pb-4">
              <div className="flex items-end gap-2 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={project.number}
                    custom={direction}
                    initial={{ y: direction > 0 ? "100%" : "-100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: direction > 0 ? "-100%" : "100%", opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="block font-serif text-7xl leading-none text-[#93C5FD] lg:text-8xl"
                  >
                    {pad(projectIndex + 1)}
                  </motion.span>
                </AnimatePresence>
                <span className="pb-2 font-mono text-[11px] tracking-[0.2em] text-[#FAF9F6]/45">/ {pad(total)}</span>
              </div>
              <span className="pb-2 font-mono text-[10px] tracking-[0.18em] text-[#FAF9F6]/55 uppercase">
                {project.year}
              </span>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={project.slug}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: direction * -24, transition: { duration: 0.25 } }}
                className="flex flex-1 flex-col pt-6"
              >
                <motion.p
                  initial={{ opacity: 0, x: direction * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="font-mono text-[10px] tracking-[0.22em] text-[#93C5FD] uppercase"
                >
                  {project.role}
                </motion.p>

                <Link href={`/projects/${project.slug}`} className="group mt-3 inline-flex items-start gap-3">
                  <h3 className="font-serif text-3xl leading-[1.05] tracking-tight text-[#FFFFFF] transition-colors group-hover:text-[#93C5FD] sm:text-4xl lg:text-[2.75rem]">
                    <MaskedWords text={project.title} delay={0.05} />
                  </h3>
                  <motion.span
                    aria-hidden
                    initial={{ opacity: 0, rotate: -45 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                    className="mt-2 text-xl text-[#FAF9F6]/45 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#93C5FD]"
                  >
                    ↗
                  </motion.span>
                </Link>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                  className="mt-4 text-base leading-relaxed text-[#FAF9F6]/70"
                >
                  {project.summary}
                </motion.p>

                <div className="mt-7">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#93C5FD] uppercase">{c.highlights}</p>
                  <ol className="mt-3">
                    {project.highlights.slice(0, 4).map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: EASE }}
                        className="group/hl relative flex gap-4 py-2.5 text-sm text-[#FAF9F6]/80"
                      >
                        <motion.span
                          aria-hidden
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.7, delay: 0.3 + i * 0.07, ease: EASE }}
                          className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#FFFFFF]/10"
                        />
                        <span className="pt-0.5 font-mono text-[10px] tracking-[0.14em] text-[#93C5FD] transition-transform group-hover/hl:translate-x-1">
                          {pad(i + 1)}
                        </span>
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <motion.li
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, delay: 0.55 + i * 0.04, ease: EASE }}
                      whileHover={{ y: -2 }}
                      className="cursor-default rounded-full border border-[#FFFFFF]/14 bg-[#FFFFFF]/[0.05] px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-[#FAF9F6]/80 transition-colors hover:border-[#93C5FD]/60 hover:text-[#93C5FD]"
                    >
                      {tech}
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative mt-9 inline-flex items-center gap-3 self-start overflow-hidden rounded-full border border-[#FFFFFF]/30 bg-[#FFFFFF] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#111113] uppercase transition-colors hover:border-[#93C5FD] hover:bg-[#93C5FD]"
                >
                  <span className="relative">{c.viewProject}</span>
                  <span
                    aria-hidden
                    className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ================= System Register (switcher) ================= */}
        <div className="border-t border-[#FFFFFF]/12 pt-5">
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-[#FAF9F6]/50">
            <span>{c.register}</span>
            <span className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${autoplaying ? "animate-pulse bg-[#93C5FD]" : "bg-[#FFFFFF]/30"}`}
              />
              {autoplaying ? c.autoplay : c.paused}
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#FFFFFF]/12 bg-[#FFFFFF]/10 sm:grid-cols-3 lg:grid-cols-6"
            role="tablist"
            aria-label={isId ? "Proyek" : "Projects"}
          >
            {PROJECTS.map((p, i) => {
              const active = i === projectIndex
              return (
                <button
                  key={p.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(i)}
                  className={`group relative flex cursor-pointer flex-col items-start gap-1 px-4 py-4 text-left transition-colors duration-300 ${
                    active ? "bg-[#1D1D22]" : "bg-[#141417] hover:bg-[#1B1B20]"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-[0.18em] ${active ? "text-[#93C5FD]" : "text-[#FAF9F6]/40"}`}
                  >
                    {p.sheetCode}
                  </span>
                  <span
                    className={`line-clamp-1 text-sm transition-colors ${
                      active ? "font-semibold text-[#FFFFFF]" : "text-[#FAF9F6]/65 group-hover:text-[#FFFFFF]"
                    }`}
                  >
                    {p.title}
                  </span>

                  {/* Progress autoplay */}
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-transparent">
                    {active && (
                      <motion.span
                        key={`${p.slug}-${autoplaying}`}
                        className="block h-full origin-left bg-[#93C5FD]"
                        initial={{ scaleX: autoplaying ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: autoplaying ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => goTo(projectIndex - 1, -1)}
              className="group inline-flex cursor-pointer items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[#FAF9F6]/60 transition-colors hover:text-[#93C5FD]"
            >
              <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
              {c.prev}
            </button>
            <button
              type="button"
              onClick={() => goTo(projectIndex + 1, 1)}
              className="group inline-flex cursor-pointer items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-[#FAF9F6]/85 transition-colors hover:text-[#93C5FD]"
            >
              {c.next} / {pad(((projectIndex + 1) % total) + 1)} / {pad(total)}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
