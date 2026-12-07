"use client"

import { Link } from "@/i18n/navigation"

export function TopBrandBar({ onOpenMobile }: { onOpenMobile: () => void }) {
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
          onClick={onOpenMobile}
          aria-label="Buka menu"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1C1A]/15 bg-[#FAF6F0]/80 text-[#1C1C1A] backdrop-blur-xl lg:hidden"
        >
          <span className="font-mono text-sm font-bold">≡</span>
        </button>
      </div>
    </header>
  )
}