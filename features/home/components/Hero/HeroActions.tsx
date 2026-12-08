"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { HERO_ACTIONS } from "./constants"

/**
 * Komponen HeroActions
 * Menampilkan sepasang tombol aksi (Call to Action) berdesain pil khas arsitektur minimalis:
 * - Tombol utama (Primary / Resume): Membuka /resume.pdf pada tab baru
 * - Tombol sekunder (Secondary / Contact): Menuju bagian kontak (#contact)
 */
export const HeroActions: React.FC = () => {
  const t = useTranslations("hero.actions")
  const { primary, secondary } = HERO_ACTIONS

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.12, delayChildren: 1.08 },
        },
      }}
      className="mt-6 flex flex-wrap items-center gap-3"
    >
      {/* Tombol 1: Download / View Resume PDF */}
      <motion.a
        variants={{
          hidden: { opacity: 0, x: -24 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          },
        }}
        href={primary.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-4 rounded-full bg-[#1C1C1A] py-2 pr-2 pl-6 text-[15px] font-medium text-[#F2EFE8] transition-colors duration-300 hover:bg-[#8C5E38]"
      >
        <span className="relative py-0.5">
          {t("resume")}
          <span
            className="pointer-events-none absolute bottom-0 left-1/2 h-[1.5px] w-0 -translate-x-1/2 bg-current transition-all duration-300 ease-out group-hover:w-full"
            aria-hidden="true"
          />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EFE8] text-[#1C1C1A] transition-colors duration-300">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-rotate-45"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </motion.a>

      {/* Tombol 2: Start a Conversation */}
      <motion.a
        variants={{
          hidden: { opacity: 0, x: -24 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          },
        }}
        href={secondary.href}
        className="group inline-flex items-center gap-4 rounded-full border border-[#1C1C1A] py-2 pr-2 pl-6 text-[15px] font-medium text-[#1C1C1A] transition-colors duration-300 hover:bg-[#E2D9CB]"
      >
        <span className="relative py-0.5">
          {t("contact")}
          <span
            className="pointer-events-none absolute bottom-0 left-1/2 h-[1.5px] w-0 -translate-x-1/2 bg-current transition-all duration-300 ease-out group-hover:w-full"
            aria-hidden="true"
          />
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1C1C1A] bg-transparent text-[#1C1C1A] transition-colors duration-300 group-hover:border-[#1C1C1A] group-hover:bg-[#1C1C1A] group-hover:text-[#F2EFE8]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-rotate-45"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </motion.a>
    </motion.div>
  )
}

export default HeroActions
