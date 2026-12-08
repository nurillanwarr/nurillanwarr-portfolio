"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

/**
 * Komponen HeroBadge
 * Menampilkan stempel penomoran gambar kerja arsitektur di bagian paling atas Hero:
 * - Kotak kode penomoran lembar ("A-101") dengan garis tepi SVG yang digambar halus
 * - Keterangan nama, peran profesional, dan lokasi domisili
 */
export const HeroBadge: React.FC = () => {
  const t = useTranslations("hero")
  const codeText = "A-101"
  const badgeText =
    t("badge") || "NURIL ANWAR — SOFTWARE ENGINEER, SURAKARTA"

  const codeChars = Array.from(codeText)
  const badgeChars = Array.from(badgeText)
  const borderEase = [0.16, 1, 0.3, 1] as const

  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#55534E] uppercase">
      <span className="relative inline-block rounded-full bg-[#F8F6F1] px-2.5 py-[3px] text-[#1C1C1A]">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <motion.rect
            x="0.5"
            y="0.5"
            width="calc(100% - 1px)"
            height="calc(100% - 1px)"
            rx="12"
            fill="none"
            stroke="#1C1C1A"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: borderEase }}
          />
        </svg>
        {codeChars.map((char, i) => (
          <motion.span
            key={`code-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.08, delay: 0.12 + i * 0.04 }}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </span>

      <span>
        {badgeChars.map((char, i) => (
          <motion.span
            key={`badge-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.06, delay: 0.25 + i * 0.012 }}
            className="inline-block"
          >
            {char === " " ? "\u00a0" : char}
          </motion.span>
        ))}
      </span>
    </div>
  )
}

export default HeroBadge
