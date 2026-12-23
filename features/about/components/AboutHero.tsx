"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { useTranslations, useLocale } from "next-intl"

interface AboutHeroProps {
  locale?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen AboutHero — Layout Khas "Editorial Split-Rail" (Beda dari Alvalens/Iqmal/Arsaludin)
 * - Kiri (4 col): Dark Obsidian Profile Rail (#111113) berisi potret bersih (tanpa overlay huruf N),
 *   identitas, status live, dan tombol navigasi cepat ke tiap bagian /about
 * - Kanan (8 col): Editorial Masthead besar + GSAP masked timeline reveal + 3 metrik + CTA
 */
export default function AboutHero({ locale: localeProp }: AboutHeroProps) {
  const t = useTranslations("aboutPage")
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"

  const [imgError, setImgError] = useState(false)
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!containerRef.current) return
      const reveals = containerRef.current.querySelectorAll(".about-gsap-reveal")
      if (!reveals.length) return

      gsap.fromTo(
        reveals,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      )
    })

    return () => mm.revert()
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    const lenis = typeof window !== "undefined" ? window.__lenis : null
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -88, duration: 1.05 })
      } else {
        el.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const anchors = [
    { id: "who-am-i", num: "01", label: isId ? "Ringkasan" : "Overview" },
    { id: "skills", num: "02", label: isId ? "Keahlian" : "Capabilities" },
    { id: "experience", num: "03", label: isId ? "Pengalaman" : "Experience" },
    { id: "education", num: "04", label: isId ? "Pendidikan" : "Education" },
  ]

  return (
    <section
      id="about-hero"
      ref={containerRef}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-4 pb-12 md:px-8 md:pt-6 md:pb-16 lg:px-12"
    >
      {/* Layout Split-Rail Asimetris: Rail Gelap Kiri (4 col) + Editorial Kanan (8 col) */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* KIRI (4 Kolom): Dark Obsidian Profile Rail */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FFFFFF]/10 bg-[#111113] p-5 text-[#FAF9F6] shadow-[0_24px_60px_-24px_rgba(17,17,19,0.5)] lg:col-span-4"
        >
          <div>
            {/* Foto Potret Bersih — tanpa teks fallback tumpang tindih */}
            <div className="group relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-[#FFFFFF]/10 bg-[#1B1B1F]">
              {!imgError ? (
                <Image
                  src="/profile.jpg"
                  alt="Nuril Anwar — Software Engineer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-top grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-serif text-6xl italic text-[#93C5FD]">A</span>
                  <span className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#FAF9F6]/60">
                    Nuril Anwar
                  </span>
                </div>
              )}
            </div>

            {/* Identitas & Status */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <div>
                <div className="text-base font-semibold tracking-tight text-[#FFFFFF]">
                  Nuril Anwar
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] text-[#93C5FD] uppercase">
                  Anwar.dev · Surakarta, ID
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F7D57]/20 px-2.5 py-1 font-mono text-[9.5px] font-semibold text-[#6EE7B7] uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6EE7B7]" />
                {isId ? "Tersedia" : "Available"}
              </span>
            </div>
          </div>

          {/* Quick Section Jump Index */}
          <div className="mt-6 border-t border-[#FFFFFF]/10 pt-4">
            <div className="mb-2.5 font-mono text-[9.5px] tracking-[0.18em] text-[#FAF9F6]/45 uppercase">
              {isId ? "Lompat ke Bagian" : "On This Page"}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {anchors.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => scrollToSection(a.id)}
                  className="group flex cursor-pointer items-center justify-between rounded-xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.04] px-3 py-2 font-mono text-[10.5px] text-[#FAF9F6]/80 transition-colors hover:border-[#93C5FD]/50 hover:bg-[#FFFFFF]/[0.08] hover:text-[#FFFFFF]"
                >
                  <span>
                    <span className="mr-1.5 text-[#93C5FD]">{a.num}</span>
                    {a.label}
                  </span>
                  <ArrowDown className="h-3 w-3 opacity-50 transition-transform group-hover:translate-y-0.5 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* KANAN (8 Kolom): Editorial Masthead & Manifesto */}
        <div className="flex flex-col justify-between py-2 lg:col-span-8 lg:py-4">
          <div>
            {/* Compact Breadcrumb */}
            <div className="about-gsap-reveal mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#18181B]/12 pb-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-[#18181B] transition-colors hover:text-[#3B5B78]"
              >
                <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                <span>{t("backToOverview")}</span>
              </Link>
              <span>{t("dossier")}</span>
            </div>

            {/* Eyebrow */}
            <div className="about-gsap-reveal mb-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#3B5B78] uppercase">
              SOFTWARE ENGINEER · FULL-STACK &amp; APPLIED AI
            </div>

            {/* Massive Editorial Headline */}
            <h1 className="about-gsap-reveal text-[clamp(3rem,6.8vw,6rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[#18181B]">
              {isId ? "Tentang " : "About "}
              <span className="font-serif italic font-normal text-[#3B5B78]">
                {isId ? "Saya" : "Me"}
              </span>
              <span className="text-[#4A6D8C]">.</span>
            </h1>

            {/* Ringkasan Profesional */}
            <p className="about-gsap-reveal mt-7 max-w-2xl text-lg leading-relaxed text-[#52525B] md:text-xl">
              {isId ? (
                <>
                  Software Engineer dengan fokus{" "}
                  <span className="font-medium text-[#18181B]">
                    full-stack dan applied AI
                  </span>
                  . Merancang sistem web, mobile, dan backend yang bersih, terukur, dan siap produksi.
                </>
              ) : (
                <>
                  Software Engineer specializing in{" "}
                  <span className="font-medium text-[#18181B]">
                    full-stack development and applied AI
                  </span>
                  . Building maintainable web, mobile, and backend systems ready for production.
                </>
              )}
            </p>

            {/* 3 Spec Row */}
            <div className="about-gsap-reveal mt-8 grid max-w-2xl grid-cols-3 gap-6 border-y border-[#18181B]/12 py-4">
              <div>
                <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#71717A]">
                  {isId ? "PERAN" : "ROLE"}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#18181B]">
                  Software Engineer
                </div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#71717A]">
                  {isId ? "FOKUS UTAMA" : "CORE FOCUS"}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#18181B]">
                  Full-Stack &amp; AI
                </div>
              </div>
              <div>
                <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[#71717A]">
                  {isId ? "DOMISILI" : "LOCATION"}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#18181B]">
                  Surakarta, ID
                </div>
              </div>
            </div>
          </div>

          {/* CTA Row */}
          <div className="about-gsap-reveal mt-8 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection("who-am-i")}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#18181B] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#FFFFFF] uppercase transition-all duration-300 hover:bg-[#3B5B78]"
            >
              <span>{t("scrollForDossier")}</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#18181B]/20 bg-[#FFFFFF] px-6 py-3 font-mono text-xs font-medium tracking-wider text-[#18181B] uppercase transition-all duration-300 hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FFFFFF]"
            >
              <FileText className="h-3.5 w-3.5 text-[#3B5B78] transition-colors group-hover:text-[#93C5FD]" />
              <span>{isId ? "Unduh CV (PDF)" : "Download CV (PDF)"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
