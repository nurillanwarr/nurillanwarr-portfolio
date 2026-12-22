import React from "react"
import { ProjectStatusType } from "../data"

/**
 * Merender simbol titik status sesuai tipe proses & asal proyek:
 * - internship: Titik pulsing amber (#3B5B78) — Magang Industri (Proses)
 * - competition: Titik pulsing terracotta (#2C465E) — Lomba & Hackathon (Proses)
 * - thesis: Target lingkaran konsentris arsitektur (#18181B) — Skripsi / Riset (Proses)
 * - coursework: Kotak padat presisi arsitektural (#18181B) — Tugas Kuliah (Proses)
 */
export const StatusDot: React.FC<{ type: ProjectStatusType }> = ({ type }) => {
  if (type === "internship" || (type as string) === "onsite") {
    return (
      <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B5B78] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B5B78]" />
      </span>
    )
  }
  if (type === "competition") {
    return (
      <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2C465E] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2C465E]" />
      </span>
    )
  }
  if (type === "thesis" || (type as string) === "indesign") {
    return (
      <span className="inline-flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full border border-[#18181B]">
        <span className="h-1 w-1 rounded-full bg-[#18181B]" />
      </span>
    )
  }
  // coursework & completed / in-process default
  return (
    <span className="inline-block h-2 w-2 shrink-0 rounded-xs bg-[#18181B]" />
  )
}

/**
 * Simbol Target Reticle CAD (⊕) di sudut bingkai gambar
 */
export const CadReticle: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    aria-hidden="true"
    className={`pointer-events-none h-4 w-4 text-[#18181B]/75 ${className}`}
  >
    <circle cx="10" cy="10" r="4.2" />
    <line x1="10" y1="1" x2="10" y2="19" />
    <line x1="1" y1="10" x2="19" y2="10" />
  </svg>
)
