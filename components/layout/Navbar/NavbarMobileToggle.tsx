"use client"

import React from "react"

export interface NavbarMobileToggleProps {
  open: boolean
  toggleMenu: () => void
  /** Opsional untuk kompatibilitas backward dengan MenuHeader legacy */
  toggleBtnRef?: React.RefObject<HTMLButtonElement | null>
  plusHRef?: React.RefObject<HTMLSpanElement | null>
  plusVRef?: React.RefObject<HTMLSpanElement | null>
}

/**
 * Komponen NavbarMobileToggle (gaya pil MENU = <-> CLOSE × seperti iqmal.dev)
 * Berada di z-[60] sehingga tetap statis & mudah dijangkau di pojok kanan atas saat drawer terbuka.
 */
export const NavbarMobileToggle: React.FC<NavbarMobileToggleProps> = ({
  open,
  toggleMenu,
  toggleBtnRef,
  plusHRef,
  plusVRef,
}) => {
  return (
    <div className="pointer-events-none fixed top-0 left-0 z-[60] w-full px-5 pt-3.5 sm:px-7 lg:hidden">
      <div className="flex w-full items-center justify-end">
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={toggleMenu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-liquid-drawer"
          className={`pointer-events-auto inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border px-4 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase shadow-sm transition-all duration-300 select-none ${
            open
              ? "border-[#FAF6F0]/25 bg-[#FAF6F0] text-[#1C1C1A] hover:bg-[#EBE3D7]"
              : "border-[#1C1C1A]/15 bg-[#FAF6F0]/85 text-[#1C1C1A] backdrop-blur-xl hover:border-[#A3724B]"
          }`}
        >
          <span>{open ? "CLOSE" : "MENU"}</span>

          {/* 2 Garis Geometris (= <-> ×) */}
          <span
            className="pointer-events-none relative flex h-3.5 w-3.5 items-center justify-center"
            aria-hidden="true"
          >
            <span
              ref={plusHRef}
              className={`absolute h-[1.6px] w-3.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[3px] rotate-0"
              }`}
            />
            <span
              ref={plusVRef}
              className={`absolute h-[1.6px] w-3.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[3px] rotate-0"
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  )
}

export default NavbarMobileToggle
