"use client"

import { Link } from "@/i18n/navigation"

export function TopBrandBar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-5 pt-3.5 sm:px-7">
      <div className="flex w-full items-center justify-between">
        {/* Pil Logo N28/Labs — tetap tajam di atas backdrop liquid blur */}
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#1C1C1A]/12 bg-[#FAF6F0]/85 px-3.5 py-1.5 backdrop-blur-xl shadow-sm transition-colors hover:border-[#A3724B]/50"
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
      </div>
    </header>
  )
}

export default TopBrandBar
