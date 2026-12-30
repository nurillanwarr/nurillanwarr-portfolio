"use client"

import React, { useEffect, useRef } from "react"
import { Link } from "@/i18n/navigation"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { HIGHLIGHT_KEYWORDS } from "./constants"

const EASE = [0.16, 1, 0.3, 1] as const

const HighlightedParagraph: React.FC<{
  text: string
  highlightKeywords: string[]
}> = ({ text, highlightKeywords }) => {
  const words = text.split(" ")
  return (
    <>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, "")
        const isHighlight = highlightKeywords.includes(cleanWord)
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              className={
                isHighlight
                  ? "font-medium text-[#3B5B78] underline decoration-[#3B5B78]/35 decoration-1 underline-offset-4"
                  : undefined
              }
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        )
      })}
    </>
  )
}

/**
 * Komponen AboutManifesto (Quiet Systems — Anti-Slop Typographic Ledger)
 * - Pernyataan posisi utama dengan aksen serif italic #3B5B78
 * - Ringkasan kapabilitas dengan sorotan kata kunci teknis
 * - 4 Pilar Engineering ditampilkan sebagai baris tipografi bersih bergaris tipis
 *   (bukan 4 kotak SaaS generik), dianimasikan dengan GSAP ScrollTrigger stagger
 */
export const AboutManifesto: React.FC = () => {
  const t = useTranslations("about")
  const leadPrefix = t("leadPrefix")
  const leadHighlight = t("leadHighlight")
  const leadSuffix = t("leadSuffix")
  const description = t("description")
  const ledgerRef = useRef<HTMLDivElement>(null)

  const pillars = [
    {
      num: "01",
      label: t("metrics.origin.label"),
      value: t("metrics.origin.value"),
      desc: t("metrics.origin.desc"),
    },
    {
      num: "02",
      label: t("metrics.core.label"),
      value: t("metrics.core.value"),
      desc: t("metrics.core.desc"),
    },
    {
      num: "03",
      label: t("metrics.ai.label"),
      value: t("metrics.ai.value"),
      desc: t("metrics.ai.desc"),
    },
    {
      num: "04",
      label: t("metrics.credential.label"),
      value: t("metrics.credential.value"),
      desc: t("metrics.credential.desc"),
    },
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!ledgerRef.current) return
      const rows = ledgerRef.current.querySelectorAll(".capability-row")
      if (!rows.length) return

      gsap.fromTo(
        rows,
        { opacity: 0, x: -28, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.62,
          stagger: 0.09,
          ease: "back.out(1.6)",
          scrollTrigger: {
            trigger: ledgerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <div className="relative z-10 lg:col-span-10">
      {/* 1. Pernyataan Posisi Utama */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2, margin: "0px 0px -70px 0px" }}
        transition={{ duration: 0.72, ease: EASE }}
        className="max-w-4xl"
      >
        <p className="text-2xl font-normal leading-[1.3] tracking-[-0.025em] text-[#18181B] md:text-4xl lg:text-[42px]">
          {leadPrefix}{" "}
          <span className="font-serif italic text-[#3B5B78]">
            {leadHighlight}
          </span>
          {leadSuffix}
        </p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
          style={{ originX: 0 }}
          className="mt-5 h-[2px] w-16 bg-[#3B5B78]"
        />
      </motion.div>

      {/* 2. Ringkasan Engineering */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2, margin: "0px 0px -70px 0px" }}
        transition={{ duration: 0.68, delay: 0.08, ease: EASE }}
        className="my-6 max-w-4xl"
      >
        <p className="text-base font-light leading-[1.68] tracking-[-0.01em] text-[#18181B]/85 md:text-xl lg:text-[21px] lg:leading-[1.6]">
          <HighlightedParagraph
            text={description}
            highlightKeywords={HIGHLIGHT_KEYWORDS}
          />
        </p>
      </motion.div>

      {/* 3. Baris Kapabilitas Engineering (Typographic Ledger — Bukan Kartu Kotak SaaS) */}
      <div
        ref={ledgerRef}
        className="mt-8 divide-y divide-[#18181B]/10 border-y border-[#18181B]/14"
      >
        {pillars.map((item) => (
          <div
            key={item.num}
            className="capability-row group grid grid-cols-1 gap-1.5 py-3.5 transition-colors duration-200 hover:bg-[#FFFFFF]/65 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-2"
          >
            <div className="flex items-center gap-3 sm:col-span-3">
              <span className="font-mono text-[10px] text-[#71717A] transition-colors group-hover:text-[#3B5B78]">
                {item.num}
              </span>
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#3B5B78]">
                {item.label}
              </span>
            </div>
            <div className="text-[15px] font-semibold tracking-tight text-[#18181B] sm:col-span-4">
              {item.value}
            </div>
            <div className="font-mono text-[11px] text-[#52525B] sm:col-span-5 sm:text-right">
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {/* 4. Caption Kompetensi + CTA Menuju /about */}
      <div className="mt-7 flex flex-col items-start justify-between gap-4 pt-1 md:flex-row md:items-center">
        <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#71717A]">
          {t("caption")}
        </p>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2, margin: "0px 0px -50px 0px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="shrink-0"
        >
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#18181B] bg-[#18181B] py-2 pr-2 pl-6 font-mono text-xs font-medium uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:border-[#3B5B78] hover:bg-[#3B5B78] hover:shadow-md"
          >
            <span>{t("cta")}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[#18181B] transition-transform duration-300 ease-out group-hover:-rotate-45">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutManifesto
