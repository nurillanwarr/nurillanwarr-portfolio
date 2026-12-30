"use client"

import React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { useTranslations } from "next-intl"

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen HeroHeadline
 * Tajuk utama bersih dan langsung terbaca dalam < 1 detik:
 * - Satu eyebrow lokasi minimalis (tanpa kotak badge dobel)
 * - Headline nama dengan kontras sans + serif italic #3B5B78
 * - Role statis tegas (tanpa efek typewriter yang memotong kata)
 * - Ringkasan 2 baris yang seimbang di /en maupun /id
 */
export const HeroHeadline: React.FC = () => {
  const t = useTranslations("hero")
  const reduce = useReducedMotion()

  const eyebrowText = t("eyebrow") || "SURAKARTA, INDONESIA"
  const greetingText = t("greeting") || "Hi, I'm"
  const nameText = t("name") || "Nuril Anwar"
  const roleText = t("role") || "Full-Stack & Applied AI Engineer"
  const summaryText = t("summary")

  return (
    <div>
      {/* Satu eyebrow lokasi minimalis */}
      <motion.p
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
        className="mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-[#71717A] uppercase"
      >
        {eyebrowText}
      </motion.p>

      {/* Headline Utama dengan masked reveal halus */}
      <h1 className="text-[clamp(2.35rem,9vw,5.4rem)] font-semibold leading-[1.03] tracking-[-0.038em] text-[#18181B]">
        <span className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={reduce ? { opacity: 0 } : { y: "105%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
          >
            {greetingText}
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="inline-block font-serif font-normal italic text-[#3B5B78]"
            initial={reduce ? { opacity: 0 } : { y: "105%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
          >
            {nameText}
            <span className="ml-0.5 text-[#3B5B78]">.</span>
          </motion.span>
        </span>
      </h1>

      {/* Garis aksen tipis */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
        style={{ originX: 0 }}
        className="mt-5 h-[2px] w-14 bg-[#3B5B78]"
      />

      {/* Role statis yang langsung terbaca utuh */}
      <motion.p
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
        className="mt-4 font-mono text-sm font-medium tracking-[0.06em] text-[#3B5B78] sm:text-base"
      >
        {roleText}
      </motion.p>

      {/* Ringkasan Eksekutif Profesional */}
      {summaryText && (
        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: EASE }}
          className="mt-4 max-w-[34rem] text-[15px] leading-[1.68] text-[#52525B] sm:text-base"
        >
          {summaryText}
        </motion.p>
      )}
    </div>
  )
}

export default HeroHeadline
