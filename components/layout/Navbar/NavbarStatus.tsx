"use client"

import React from "react"
import { ClockTime } from "./useLiveWeatherClock"

interface NavbarStatusProps {
  city: string
  time: ClockTime
  weather: string
  isLoading: boolean
  isDark?: boolean
}

export const NavbarStatus: React.FC<NavbarStatusProps> = ({
  city,
  time,
  weather,
  isDark = false,
}) => {
  // Ambil angka suhu saja (mis. "26°") agar ringkas & bebas teks bahasa campuran
  const temp = weather.match(/-?\d+°/)?.[0]

  return (
    <div className="flex items-center gap-2.5 font-mono select-none">
      <span
        className={`text-[10.5px] font-medium tracking-[0.1em] uppercase ${
          isDark ? "text-[#A1A1AA]" : "text-[#71717A]"
        }`}
      >
        <span className={isDark ? "text-[#FFFFFF]" : "text-[#18181B]"}>{city}</span>
        {temp ? ` · ${temp}` : ""}
      </span>

      <span
        aria-hidden="true"
        className={`h-3.5 w-px ${isDark ? "bg-white/15" : "bg-[#18181B]/12"}`}
      />

      <div className="flex items-baseline gap-1 tabular-nums">
        <span
          className={`text-[12px] font-semibold tracking-[0.04em] ${
            isDark ? "text-[#FFFFFF]" : "text-[#18181B]"
          }`}
        >
          {time.hh}
          <span
            className="mx-[1px] inline-block text-[#3B5B78] transition-opacity duration-150"
            style={{ opacity: time.showColon ? 1 : 0.25 }}
            aria-hidden="true"
          >
            :
          </span>
          {time.mm}
        </span>
        <span
          className={`text-[8.5px] font-medium tracking-[0.1em] uppercase ${
            isDark ? "text-[#A1A1AA]" : "text-[#71717A]"
          }`}
        >
          WIB
        </span>
      </div>
    </div>
  )
}

export default NavbarStatus
