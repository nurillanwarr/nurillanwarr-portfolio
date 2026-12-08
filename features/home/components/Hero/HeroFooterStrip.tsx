"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { HERO_SOCIALS } from "./constants"

const WrittenFooterText: React.FC<{
  text: string
  startDelay: number
  step?: number
}> = ({ text, startDelay, step = 0.025 }) => (
  <>
    {Array.from(text).map((char, i) => (
      <motion.span
        key={`${char}-${i}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1, delay: startDelay + i * step }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </>
)

/**
 * Komponen HeroFooterStrip
 * Menampilkan bilah footer pembatas di bagian bawah seksi Hero:
 * - Garis pembatas animasi ditarik dari kiri ke kanan
 * - Tautan media sosial eksternal (GitHub, LinkedIn, Instagram)
 * - Penunjuk arah navigasi gulir (Scroll indicator)
 */
export const HeroFooterStrip: React.FC = () => {
  const t = useTranslations("hero.footer")

  return (
    <div className="relative mt-7 pt-4">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="absolute inset-x-0 top-0 h-px bg-[#1C1C1A]/25"
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
          {HERO_SOCIALS.map((s, idx) => {
            const itemDelay = 1.15 + idx * 0.15
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#55534E] transition-colors duration-300 hover:text-[#1C1C1A]"
                >
                  <span className="relative py-0.5">
                    <WrittenFooterText text={s.label} startDelay={itemDelay} step={0.022} />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#1C1C1A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.25,
                      delay: itemDelay + s.label.length * 0.022,
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-transparent text-[#55534E] transition-colors duration-300 group-hover:text-[#1C1C1A]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </motion.span>
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#about"
          aria-label={t("scroll")}
          className="group hidden items-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-[#55534E] uppercase transition-colors duration-300 hover:text-[#1C1C1A] md:inline-flex"
        >
          <span>
            <WrittenFooterText text={t("scroll") || "SCROLL"} startDelay={1.45} step={0.03} />
          </span>
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-[#1C1C1A]/5">
            <svg
              viewBox="0 0 44 44"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <motion.circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="text-[#1C1C1A]/40 transition-colors duration-300 group-hover:text-[#A3724B]"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 1.75 }}
              className="flex h-6 w-4 justify-center rounded-full border-[1.5px] border-[#1C1C1A] pt-1 transition-colors duration-300 group-hover:border-[#A3724B]"
            >
              <motion.span
                animate={{ y: [0, 7, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-[2px] rounded-full bg-[#A3724B]"
              />
            </motion.span>
          </span>
        </a>
      </div>
    </div>
  )
}

export default HeroFooterStrip
