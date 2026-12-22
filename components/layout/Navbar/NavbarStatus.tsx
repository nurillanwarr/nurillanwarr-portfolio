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
  return (
    <div className="flex items-center gap-3 font-mono select-none">
      <div className="flex flex-col items-end leading-none">
        <span
          className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
            isDark ? "text-[#FFFFFF]" : "text-[#18181B]"
          }`}
        >
          {city}
        </span>
        <span
          className={`mt-1 text-[8.5px] tracking-[0.14em] uppercase ${
            isDark ? "text-[#A1A1AA]" : "text-[#71717A]"
          }`}
        >
          {weather}
        </span>
      </div>

      <span
        aria-hidden="true"
        className={`h-5 w-px ${isDark ? "bg-white/15" : "bg-[#18181B]/12"}`}
      />

      <div className="flex items-baseline gap-1 tabular-nums">
        <span
          className={`text-[12.5px] font-semibold tracking-[0.04em] ${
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
          className={`text-[8.5px] font-medium tracking-[0.12em] uppercase ${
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
