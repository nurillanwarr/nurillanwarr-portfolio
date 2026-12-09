"use client"

import { Link } from "@/i18n/navigation"
import { NavbarStatus } from "./NavbarStatus"
import { useLiveWeatherClock } from "./useLiveWeatherClock"
import { DEFAULT_BRAND_SUBTITLE, DEFAULT_LOGO_TEXT } from "./constants"

export function TopBrandBar() {
  const { city, weather, time, isLoading } = useLiveWeatherClock("Surakarta")

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-5 pt-3.5 sm:px-7">
      <div className="flex w-full items-center justify-between gap-4">
        {/* Pil Logo N28/Labs — tetap tajam di atas backdrop liquid blur */}
        <Link
          href="/"
          aria-label="Home - N28/Labs Portfolio"
          className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-[#1C1C1A]/12 bg-[#FAF6F0]/85 px-3.5 py-1.5 backdrop-blur-xl shadow-sm transition-colors hover:border-[#A3724B]/50"
        >
          {/* <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1C1A] font-serif text-xs font-bold italic text-[#FAF6F0]">
            N
          </span>
          <div className="leading-tight">
            <p className="font-serif text-sm font-semibold italic text-[#1C1C1A]">N28/Labs</p>
            <p className="font-mono text-[9px] tracking-[0.22em] text-[#736E65] uppercase">
              Portfolio
            </p>
          </div> */}
          {/* Logo SVG Origami N */}
          <svg
            viewBox="0 0 100 100"
            className="h-7 w-7 shrink-0 fill-none transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="50" fill="#1C1C1A" />
            <polygon points="33.3,26 44.8,26 34.6,74 23.1,74" fill="#FAF6F0" />
            <polygon points="65.4,26 76.9,26 66.7,74 55.2,74" fill="#FAF6F0" />
            <polygon points="44.8,26 58.7,56.5 55.2,74 41.3,43.5" fill="#A3724B" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-mono text-[14px] font-semibold italic tracking-[-0.02em] text-[#1C1C1A]">
              {DEFAULT_LOGO_TEXT}
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] font-medium tracking-[0.22em] text-[#736E65] uppercase">
              {DEFAULT_BRAND_SUBTITLE}
            </span>
          </div>
        </Link>

        <div className="pointer-events-auto hidden h-11 items-center rounded-full border border-[#1C1C1A]/20 bg-[#FAF6F0] px-4 shadow-[0_6px_20px_rgba(28,28,26,0.08)] lg:inline-flex">
          <NavbarStatus
            city={city}
            time={time}
            weather={weather}
            isLoading={isLoading}
          />
        </div>
      </div>
    </header>
  )
}

export default TopBrandBar
