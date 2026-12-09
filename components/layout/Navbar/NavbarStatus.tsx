"use client"

import React from "react"
import { ClockTime } from "./useLiveWeatherClock"

interface NavbarStatusProps {
  /** Nama kota lokasi saat ini (misal: "Surakarta") */
  city: string
  /** Data waktu real-time (jam, menit, detik, dan status kedipan titik dua) */
  time: ClockTime
  /** Deskripsi suhu dan cuaca (misal: "28°, cerah berawan") */
  weather: string
  /** Status loading pengambilan data cuaca */
  isLoading: boolean
  /** Mode gelap opsional */
  isDark?: boolean
}

/**
 * Komponen NavbarStatus (Desain Arsitektural N28/Labs)
 * - Diselaraskan dengan pil logo TopBrandBar: tinggi kompak, 2 baris tipografi monospace, aksen tembaga (#A3724B)
 * - Indikator live dot dengan cincin denyut halus + jam tabular presisi + telemetri cuaca Surakarta
 */
export const NavbarStatus: React.FC<NavbarStatusProps> = ({
  city,
  time,
  weather,
  isLoading,
  isDark = false,
}) => {
  return (
    <div className="flex items-center gap-3 font-mono select-none">
      {/* Kolom Kiri: Indikator Live + Nama Kota & Cuaca (2 baris sejajar brand) */}
      <div className="flex flex-col items-end leading-none">
        <div className="flex items-center gap-1.5">
          {/* Live Pulse Dot */}
          <span
            className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${isDark ? "text-[#FAF6F0]" : "text-[#1C1C1A]"
              }`}
          >
            {city}
          </span>
        </div>

        <span
          className={`mt-1 text-[8.5px] tracking-[0.14em] uppercase ${isDark ? "text-[#A8A399]" : "text-[#736E65]"
            }`}
        >
          {weather}
        </span>
      </div>

      {/* Garis Pemisah Vertikal CAD */}
      <span
        aria-hidden="true"
        className={`h-5 w-px ${isDark ? "bg-[#FAF6F0]/15" : "bg-[#1C1C1A]/15"}`}
      />

      {/* Kolom Kanan: Jam Digital Tabular + Label WIB */}
      <div className="flex items-baseline gap-1 tabular-nums">
        <span
          className={`text-[13px] font-semibold tracking-[0.04em] ${isDark ? "text-[#FAF6F0]" : "text-[#1C1C1A]"
            }`}
        >
          {time.hh}
          <span
            className="mx-[1px] inline-block text-[#A3724B] transition-opacity duration-150"
            style={{ opacity: time.showColon ? 1 : 0.2 }}
            aria-hidden="true"
          >
            :
          </span>
          {time.mm}
        </span>
        <span
          className={`text-[8.5px] font-medium tracking-[0.12em] uppercase ${isDark ? "text-[#A8A399]" : "text-[#8C5E38]"
            }`}
        >
          WIB
        </span>
      </div>
    </div>
  )
}

export default NavbarStatus