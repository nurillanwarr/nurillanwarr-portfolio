"use client"

import { Link } from "@/i18n/navigation"

interface TopBrandBarProps {
  mobileOpen: boolean
  onToggleMobile: () => void
}

export function TopBrandBar({ mobileOpen, onToggleMobile }: TopBrandBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-5 pt-4 sm:px-7">
      <div className="flex w-full items-center justify-between">
        {/* Pojok kiri sejajar bingkai luar — tidak lagi menjorok ke tengah */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#1C1C1A]/12 bg-[#FAF6F0]/80 px-3.5 py-1.5 backdrop-blur-xl shadow-sm transition-colors hover:border-[#A3724B]/50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1C1A] font-serif text-xs font-bold italic text-[#FAF6F0]">
            N
          </span>
          <div className="leading-tight">
            <p className="font-serif text-sm font-semibold italic text-[#1C1C1A]">N28/Labs</p>
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#736E65] uppercase">
              Portfolio
            </p>
          </div>
        </Link>

        {/* Tombol menu hanya tampil di mobile */}
        <button
          type="button"
          onClick={onToggleMobile}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={`pointer-events-auto relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-all duration-300 select-none sm:h-11 sm:w-11 lg:hidden ${mobileOpen
              ? "border-[#353532] bg-[#1C1C1A]/85 text-[#FAF6F0] hover:bg-[#353532]"
              : "border-[#D8D4CA] bg-[#FAF6F0]/75 text-[#1C1C1A] backdrop-blur-xl hover:bg-[#EAE6DC]/80"
            }`}
        >
          <span
            className="pointer-events-none relative flex h-4 w-5 items-center justify-center"
            aria-hidden="true"
          >
            {/* Garis Atas: = menjadi \ */}
            <span
              className={`absolute h-[1.8px] w-[18px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.5px] rotate-0"
                }`}
            />
            {/* Garis Bawah: = menjadi / */}
            <span
              className={`absolute h-[1.8px] w-[18px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[3.5px] rotate-0"
                }`}
            />
          </span>
        </button>
      </div>
    </header>
  )
}