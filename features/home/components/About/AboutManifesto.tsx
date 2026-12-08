"use client"

import React from "react"
import { Link } from "@/i18n/navigation"
import { motion } from "framer-motion"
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
                  ? "font-medium text-[#8C5E38] underline decoration-[#A3724B]/35 decoration-1 underline-offset-4"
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
 * Komponen AboutManifesto Terpadu
 * Menyajikan ringkasan profesional berbasis /public/resume.pdf dengan ritme animasi
 * yang cepat, tegas, dan tidak membuat pembaca menunggu terlalu lama:
 * - Pernyataan posisi utama dengan sorotan serif italic tembaga
 * - Garis penekanan CAD yang ditarik halus
 * - Paragraf ringkasan eksekutif dengan sorotan kata kunci teknis
 * - Baris 4 metrik ringkas (Pendidikan, Pengalaman, Fokus AI, Sertifikasi)
 * - Baris caption kompetensi + tombol CTA menuju halaman /about
 */
export const AboutManifesto: React.FC = () => {
  const t = useTranslations("about")
  const leadPrefix = t("leadPrefix")
  const leadHighlight = t("leadHighlight")
  const leadSuffix = t("leadSuffix")
  const description = t("description")

  const metrics = [
    {
      label: t("metrics.origin.label"),
      value: t("metrics.origin.value"),
      desc: t("metrics.origin.desc"),
    },
    {
      label: t("metrics.core.label"),
      value: t("metrics.core.value"),
      desc: t("metrics.core.desc"),
    },
    {
      label: t("metrics.ai.label"),
      value: t("metrics.ai.value"),
      desc: t("metrics.ai.desc"),
    },
    {
      label: t("metrics.credential.label"),
      value: t("metrics.credential.value"),
      desc: t("metrics.credential.desc"),
    },
  ]

  return (
    <div className="relative z-10 lg:col-span-10">
      {/* 1. Pernyataan Visi Utama */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="max-w-4xl"
      >
        <p className="text-2xl font-normal leading-[1.32] tracking-[-0.025em] text-[#1C1C1A] md:text-4xl lg:text-[40px]">
          {leadPrefix}{" "}
          <span className="font-serif italic text-[#A3724B]">
            {leadHighlight}
          </span>
          {leadSuffix}
        </p>

        {/* Garis Tembaga CAD */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE }}
          style={{ originX: 0 }}
          className="mt-5 h-[2px] w-24 bg-[#A3724B]"
        />
      </motion.div>

      {/* 2. Paragraf Ringkasan Eksekutif */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
        className="my-6 max-w-4xl"
      >
        <p className="text-base font-light leading-[1.68] tracking-[-0.01em] text-[#1C1C1A]/85 md:text-xl lg:text-[22px] lg:leading-[1.58]">
          <HighlightedParagraph
            text={description}
            highlightKeywords={HIGHLIGHT_KEYWORDS}
          />
        </p>
      </motion.div>

      {/* 3. Strip 4 Metrik Ringkas (Diselaraskan dengan resume.pdf) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.26, ease: EASE }}
        className="mt-7 grid grid-cols-2 gap-px border border-[#1C1C1A]/15 bg-[#1C1C1A]/15 md:grid-cols-4"
      >
        {metrics.map((m) => (
          <div
            key={m.label}
            className="bg-[#F6F1E8]/90 px-4 py-3.5 transition-colors duration-300 hover:bg-[#FAF6F0]"
          >
            <div className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#8C5E38]">
              {m.label}
            </div>
            <div className="mt-1 text-sm font-semibold tracking-tight text-[#1C1C1A] md:text-[15px]">
              {m.value}
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-[#55534E]">
              {m.desc}
            </div>
          </div>
        ))}
      </motion.div>

      {/* 4. Baris Caption Kompetensi + Tombol CTA */}
      <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#1C1C1A]/10 pt-5 md:flex-row md:items-center">
        <p className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#55534E]">
          {t("caption")}
        </p>

        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
          className="shrink-0"
        >
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#1C1C1A] bg-[#1C1C1A] py-2 pr-2 pl-6 font-mono text-xs font-medium uppercase tracking-wider text-[#FAF8F5] transition-all duration-300 hover:border-[#8C5E38] hover:bg-[#8C5E38] hover:shadow-md"
          >
            <span>{t("cta")}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#1C1C1A] transition-transform duration-300 ease-out group-hover:-rotate-45">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutManifesto
