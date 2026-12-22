"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion"
import { Link } from "@/i18n/navigation"
import { DrawingSheet } from "@/components/shared/DrawingSheet"
import { useTranslations, useLocale } from "next-intl"

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

interface AboutHeroProps {
  locale?: string
}

/**
 * Komponen AboutHero
 * Bagian pembuka halaman Tentang Saya (/about) yang diselaraskan dengan /public/resume.pdf:
 * - Identitas profesional, ringkasan eksekutif, dan metadata akademik/lokasi
 * - Tombol Scroll ke Dossier + tautan langsung Unduh Resume (PDF)
 * - Kartu potret interaktif 3D Tilt berbasis useSpring
 */
export default function AboutHero({ locale: localeProp }: AboutHeroProps) {
  const t = useTranslations("aboutPage")
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const cardRef = useRef<HTMLDivElement>(null)

  const rotateXTarget = useMotionValue(0)
  const rotateYTarget = useMotionValue(0)
  const scaleTarget = useMotionValue(1)

  const springConfig = { stiffness: 240, damping: 24, mass: 0.7 }
  const rotateX = useSpring(rotateXTarget, springConfig)
  const rotateY = useSpring(rotateYTarget, springConfig)
  const scale = useSpring(scaleTarget, springConfig)

  const glareX = useTransform(rotateY, [-10, 10], [80, 20])
  const glareY = useTransform(rotateX, [-10, 10], [20, 80])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateXTarget.set(-py * 12)
    rotateYTarget.set(px * 12)
    scaleTarget.set(1.02)
  }

  const handlePointerLeave = () => {
    rotateXTarget.set(0)
    rotateYTarget.set(0)
    scaleTarget.set(1)
  }

  const handleScrollDown = () => {
    const nextEl = document.getElementById("who-am-i")
    const lenis = typeof window !== "undefined" ? window.__lenis : null
    if (nextEl) {
      if (lenis) {
        lenis.scrollTo(nextEl, { offset: -88, duration: 1.1 })
      } else {
        nextEl.scrollIntoView({ behavior: "smooth" })
      }
    } else if (lenis) {
      lenis.scrollTo(window.innerHeight * 0.85, { duration: 1.1 })
    } else {
      window.scrollTo({ top: window.innerHeight * 0.85, behavior: "smooth" })
    }
  }

  return (
    <DrawingSheet id="about-hero" className="mt-3 md:mt-4">
      <div className="px-5 pt-5 pb-8 md:px-8 md:pt-6 md:pb-12 lg:px-10">
        {/* Top Bar Navigasi & Stempel Gambar Kerja CAD */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: -10 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          className="relative mb-8 pb-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#about"
              className="group inline-flex items-center gap-2 rounded-full border border-[#18181B]/25 bg-[#FAF9F6] px-4 py-1.5 text-[10.5px] font-medium text-[#18181B] transition-all duration-300 hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FFFFFF]"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                ←
              </span>
              <span>{t("backToOverview")}</span>
            </Link>

            <div className="hidden sm:block text-[10px] text-[#71717A]/80">
              {t("dossier")}
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-block border border-[#18181B] bg-[#FFFFFF] px-2 py-0.5 font-semibold text-[#18181B]">
                01
              </span>
              <span className="hidden md:inline">
                {isId ? "NURIL ANWAR — PROFIL" : "NURIL ANWAR — PROFILE"}
              </span>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="absolute inset-x-0 bottom-0 h-px bg-[#18181B]/15"
          />
        </motion.div>

        {/* Konten Utama Hero 2-Kolom */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]"
            >
              <span className="font-semibold text-[#3B5B78]">(01)</span>
              <span>
                {isId
                  ? "SOFTWARE ENGINEER • FULL-STACK & APPLIED AI"
                  : "SOFTWARE ENGINEER • FULL-STACK & APPLIED AI"}
              </span>
              <span className="text-[#3B5B78]">•</span>
              <span>SURAKARTA, ID</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-[clamp(2.9rem,6vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.04em] text-[#18181B]"
            >
              <span className="mr-[0.2em] inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: "0.6em", skewX: -7, filter: "blur(4px)" },
                    show: {
                      opacity: 1,
                      y: "0em",
                      skewX: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className="inline-block will-change-[transform,opacity,filter]"
                >
                  {isId ? "Tentang" : "About"}
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: "0.6em", skewX: -7, filter: "blur(4px)" },
                    show: {
                      opacity: 1,
                      y: "0em",
                      skewX: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className="inline-block font-serif italic font-normal text-[#3B5B78] will-change-[transform,opacity,filter]"
                >
                  {isId ? "Saya" : "Me"}
                </motion.span>
              </span>
              <motion.span
                variants={itemVariants}
                className="ml-0.5 inline-block text-[#4A6D8C]"
              >
                .
              </motion.span>
            </motion.h1>

            {/* Garis Aksen Tembaga */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex items-center gap-2"
            >
              <motion.div
                variants={{
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                style={{ originX: 0 }}
                className="h-[2.5px] w-20 bg-[#3B5B78]"
              />
              <motion.div
                variants={{
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                style={{ originX: 0 }}
                className="h-[1px] w-12 bg-[#18181B]/25"
              />
            </motion.div>

            {/* Ringkasan Eksekutif Profesional (dari resume.pdf) */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#44423D] md:text-lg"
            >
              {isId ? (
                <>
                  Software Engineer dengan fokus{" "}
                  <span className="border-b border-[#3B5B78] font-medium text-[#18181B]">
                    full-stack dan applied AI
                  </span>
                  . Membangun sistem web, mobile, dan backend yang bersih, terukur, dan siap produksi.
                </>
              ) : (
                <>
                  Software Engineer specializing in{" "}
                  <span className="border-b border-[#3B5B78] font-medium text-[#18181B]">
                    full-stack development and applied AI
                  </span>
                  . Building maintainable web, mobile, and backend systems ready for production.
                </>
              )}
            </motion.p>

            {/* Baris Metadata Ringkas */}
            <motion.div
              variants={itemVariants}
              className="mt-6 grid max-w-xl grid-cols-3 gap-px border border-[#18181B]/15 bg-[#18181B]/15"
            >
              <div className="bg-[#FFFFFF]/80 px-3.5 py-2.5">
                <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#2C465E]">
                  {isId ? "PERAN" : "ROLE"}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#18181B]">
                  Software Engineer
                </div>
              </div>
              <div className="bg-[#FFFFFF]/80 px-3.5 py-2.5">
                <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#2C465E]">
                  {isId ? "SPESIALISASI" : "SPECIALTY"}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#18181B]">
                  Full-Stack &amp; AI
                </div>
              </div>
              <div className="bg-[#FFFFFF]/80 px-3.5 py-2.5">
                <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#2C465E]">
                  {isId ? "DOMISILI" : "LOCATION"}
                </div>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#18181B]">
                  Surakarta, ID
                </div>
              </div>
            </motion.div>

            {/* Tombol Aksi: Scroll ke Dossier + Unduh Resume */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.button
                type="button"
                onClick={handleScrollDown}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#18181B] py-2 pr-2 pl-6 text-[14px] font-medium text-[#F2EFE8] transition-colors duration-300 hover:bg-[#2C465E] hover:shadow-md"
              >
                <span className="font-mono text-xs uppercase tracking-wider">
                  {t("scrollForDossier")}
                </span>
                <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#F2EFE8] text-[#18181B]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="absolute h-4 w-4 -translate-y-7 opacity-0 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 translate-y-0 opacity-100 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-7 group-hover:opacity-0"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </span>
              </motion.button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-[#18181B]/30 bg-[#FFFFFF]/70 px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#18181B] transition-colors duration-300 hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FFFFFF]"
              >
                <span>{isId ? "Unduh Resume (PDF)" : "Download Resume (PDF)"}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Kolom Kanan: Foto Potret 3D Tilt Interaktif */}
          <div
            className="flex justify-center lg:col-span-5 lg:justify-end"
            style={{ perspective: "1100px" }}
          >
            <motion.div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              initial={{ opacity: 0, scale: 0.9, rotate: 2, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
              className="group relative w-full max-w-[380px] border border-[#18181B]/30 bg-[#FAF9F6] p-3.5 shadow-[0_14px_34px_rgba(24,24,27,0.12)]"
            >
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717A]">
                <span>{isId ? "PROFIL — 01" : "PROFILE — 01"}</span>
                <span>SURAKARTA, ID</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#18181B]/20 bg-[#ECEBE6]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(24,24,27,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.12) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <Image
                  src="/profile.jpg"
                  alt="Nuril Anwar — Software Engineer"
                  fill
                  sizes="(max-width: 768px) 80vw, 380px"
                  className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <motion.span
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="font-serif text-6xl italic text-[#3B5B78]"
                  >
                    N
                  </motion.span>
                  <span className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#71717A]">
                    {isId ? "NURIL ANWAR • POTRET" : "NURIL ANWAR • PORTRAIT"}
                  </span>
                </div>

                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-25"
                  style={{
                    background: useTransform(
                      [glareX, glareY],
                      ([x, y]) =>
                        `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.8), transparent 60%)`
                    ),
                  }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#52525B]">
                <span className="font-semibold text-[#18181B]">NURIL ANWAR</span>
                <span className="flex items-center gap-1.5 text-[#3B5B78]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16A34A]" />
                  {isId ? "TERBUKA UNTUK PELUANG" : "OPEN TO OPPORTUNITIES"}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DrawingSheet>
  )
}
