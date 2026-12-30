"use client"

import React from "react"
import { motion } from "framer-motion"
import { useLocale } from "next-intl"

export interface NavbarMobileToggleProps {
  open: boolean
  toggleMenu: () => void
  /** Opsional untuk kompatibilitas backward dengan MenuHeader legacy */
  toggleBtnRef?: React.RefObject<HTMLButtonElement | null>
  plusHRef?: React.RefObject<HTMLSpanElement | null>
  plusVRef?: React.RefObject<HTMLSpanElement | null>
}

const TOGGLE_EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen NavbarMobileToggle (animasi StaggeredMenu ala iqmal-portfolio + palet N28/Labs):
 * - Teks MENU <-> CLOSE menggulir vertikal di dalam masker tinggi 1 baris
 * - Ikon '+' berputar 225° menjadi '×' saat dibuka (persis spin icon iqmal)
 * - Palet kertas vellum (#FFFFFF), tinta (#18181B), dan aksen tembaga (#3B5B78)
 */
export const NavbarMobileToggle: React.FC<NavbarMobileToggleProps> = ({
  open,
  toggleMenu,
  toggleBtnRef,
  plusHRef,
  plusVRef,
}) => {
  const locale = useLocale()
  const isId = locale === "id"
  return (
    <div className="pointer-events-none fixed top-0 left-0 z-[60] w-full px-5 pt-3.5 sm:px-7 lg:hidden">
      <div className="flex w-full items-center justify-end">
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={toggleMenu}
          aria-label={
            open
              ? isId
                ? "Tutup menu"
                : "Close menu"
              : isId
                ? "Buka menu"
                : "Open menu"
          }
          aria-expanded={open}
          aria-controls="mobile-liquid-drawer"
          className={`pointer-events-auto inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border px-4 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase shadow-sm transition-colors duration-300 select-none ${
            open
              ? "border-[#3B5B78]/40 bg-[#FFFFFF] text-[#18181B] hover:bg-[#F5F4F0]"
              : "border-[#18181B]/15 bg-[#FFFFFF]/85 text-[#18181B] backdrop-blur-xl hover:border-[#3B5B78]"
          }`}
        >
          {/* Vertical Rolling Text Mask (MENU <-> CLOSE) */}
          <span
            className="relative inline-block h-[1.15em] overflow-hidden leading-[1.15]"
            aria-hidden="true"
          >
            <motion.span
              animate={{ y: open ? "-50%" : "0%" }}
              transition={{ duration: 0.45, ease: TOGGLE_EASE }}
              className="flex flex-col"
            >
              <span className="block h-[1.15em]">MENU</span>
              <span className="block h-[1.15em] text-[#3B5B78]">{isId ? "TUTUP" : "CLOSE"}</span>
            </motion.span>
          </span>

          {/* Spinning Plus -> Cross Icon (+ berputar 225° -> ×) */}
          <motion.span
            animate={{ rotate: open ? 225 : 0 }}
            transition={{ duration: 0.55, ease: TOGGLE_EASE }}
            className="pointer-events-none relative inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
            aria-hidden="true"
          >
            <span
              ref={plusHRef}
              className="absolute h-[1.8px] w-3.5 rounded-full bg-current"
            />
            <span
              ref={plusVRef}
              className="absolute h-[1.8px] w-3.5 rotate-90 rounded-full bg-current"
            />
          </motion.span>
        </button>
      </div>
    </div>
  )
}

export default NavbarMobileToggle
