"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

/**
 * Komponen HeroBadge
 * Menampilkan stempel penomoran gambar kerja arsitektur di bagian paling atas Hero:
 * - Kotak kode penomoran lembar (misal: "A-101") dengan tipografi monospaced
 * - Keterangan nama, peran profesional, dan lokasi domisili dalam huruf kapital
 */
export const HeroBadge: React.FC = () => {
  const t = useTranslations("hero")
  const codeText = "A-101"
  const badgeText = t("badge") || "NURIL ANWAR - SOFWARE ENGINEER | FULL-STACK, SURAKARTA"

  const codeChars = Array.from(codeText)
  const badgeChars = Array.from(badgeText)

  const borderEase = [0.16, 1, 0.3, 1] as const
  const borderStart = 0.45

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
            transition={{ duration: 0.5, delay: 0.2, ease: borderEase }}
          />
        </svg>
        {/* 1. Border Atas (Kiri -> Kanan) */}
        {/* <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.25, delay: borderStart, ease: borderEase }}
          style={{ originX: 0 }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-[#1C1C1A]"
        /> */}
        {/* 2. Border Kanan (Atas -> Bawah) */}
        {/* <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.2, delay: borderStart + 0.22, ease: borderEase }}
          style={{ originY: 0 }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[1px] bg-[#1C1C1A]"
        /> */}
        {/* 3. Border Bawah (Kanan -> Kiri) */}
        {/* <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.25, delay: borderStart + 0.4, ease: borderEase }}
          style={{ originX: 1 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[#1C1C1A]"
        /> */}
        {/* 4. Border Kiri (Bawah -> Atas kembali ke titik awal) */}
        {/* <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.2, delay: borderStart + 0.62, ease: borderEase }}
          style={{ originY: 1 }}
          className="pointer-events-none absolute inset-y-0 left-0 w-[1px] bg-[#1C1C1A]"
        /> */}
        {/* Teks A-101 tertulis huruf demi huruf */}
        {codeChars.map((char, i) => (
          <motion.span
            key={`code=${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.08, delay: 0.2 + 1 * 0.045 }}
            className="inline-block"
          >
            {char}
          </motion.span>
        ))}
      </span>

      {/* Lanjut teks "NURIL ANWAR - ... SURAKARTA" tertulis berlanjut pelan pelan */}
      <span>
        {badgeChars.map((char, i) => (
          <motion.span
            key={`badge-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.06, delay: 0.45 + i * 0.022 }}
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
