"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { HERO_SOCIALS } from "./constants"

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen HeroFooterStrip
 * Bilah footer minimalis di bagian bawah seksi Hero dengan animasi masuk ringkas.
 */
export const HeroFooterStrip: React.FC = () => {
  const t = useTranslations("hero.footer")

  return (
    <div className="relative mt-6 pt-4">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.65, delay: 0.38, ease: EASE }}
        style={{ originX: 0 }}
        className="absolute inset-x-0 top-0 h-px bg-[#18181B]/18"
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
          {HERO_SOCIALS.map((s, idx) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.45 + idx * 0.06, ease: EASE }}
            >
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#52525B] transition-colors duration-300 hover:text-[#18181B]"
              >
                <span className="relative py-0.5">
                  {s.label}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#18181B] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3 w-3 -rotate-45 text-[#71717A] transition-transform duration-300 ease-out group-hover:rotate-0 group-hover:text-[#18181B]"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </motion.li>
          ))}
        </ul>

        <motion.a
          href="#about"
          aria-label={t("scroll")}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.56, ease: EASE }}
          className="group hidden items-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-[#52525B] uppercase transition-colors duration-300 hover:text-[#18181B] md:inline-flex"
        >
          <span>{t("scroll") || "SCROLL"}</span>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#18181B]/20 transition-colors duration-300 group-hover:border-[#3B5B78] group-hover:bg-[#18181B]/5">
            <span className="flex h-5 w-3.5 justify-center rounded-full border-[1.4px] border-[#18181B] pt-1 transition-colors duration-300 group-hover:border-[#3B5B78]">
              <motion.span
                animate={{ y: [0, 5, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-[1.5px] rounded-full bg-[#3B5B78]"
              />
            </span>
          </span>
        </motion.a>
      </div>
    </div>
  )
}

export default HeroFooterStrip
