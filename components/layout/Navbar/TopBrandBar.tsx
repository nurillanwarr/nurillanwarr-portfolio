"use client"

import { Link } from "@/i18n/navigation"
import { DEFAULT_BRAND_SUBTITLE, DEFAULT_LOGO_TEXT } from "./constants"
import { NavbarStatus } from "./NavbarStatus"
import { useLiveWeatherClock } from "./useLiveWeatherClock"

export function TopBrandBar() {
  const { city, time, weather, isLoading } = useLiveWeatherClock("Surakarta")

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-4 pt-3.5 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
        {/* Kiri: Pil Logo Anwar.dev — Geometric A + AI Core */}
        <Link
          href="/"
          aria-label="Home - Anwar.dev"
          className="group pointer-events-auto inline-flex h-11 items-center gap-2.5 rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-3.5 shadow-[0_6px_20px_rgba(24,24,27,0.06)] transition-colors duration-200 hover:border-[#3B5B78]"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0 fill-none transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="#18181B" />
            <path d="M16 7.5L24.5 24.5H20.3L16 15.5L11.7 24.5H7.5L16 7.5Z" fill="#FFFFFF" />
            <circle cx="16" cy="22.3" r="2.2" fill="#93C5FD" />
          </svg>

          <div className="flex flex-col leading-none">
            <span className="font-sans text-[14px] font-semibold tracking-[-0.02em] text-[#18181B]">
              {DEFAULT_LOGO_TEXT.includes(".") ? (
                <>
                  {DEFAULT_LOGO_TEXT.split(".")[0]}
                  <span className="text-[#3B5B78]">.{DEFAULT_LOGO_TEXT.split(".")[1]}</span>
                </>
              ) : (
                DEFAULT_LOGO_TEXT
              )}
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] font-medium tracking-[0.16em] text-[#71717A] uppercase">
              {DEFAULT_BRAND_SUBTITLE}
            </span>
          </div>
        </Link>

        {/* Kanan: Pil Status Waktu & Cuaca Live (Desktop) */}
        <div className="pointer-events-auto hidden h-11 items-center rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-4 shadow-[0_6px_20px_rgba(24,24,27,0.06)] lg:inline-flex">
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
