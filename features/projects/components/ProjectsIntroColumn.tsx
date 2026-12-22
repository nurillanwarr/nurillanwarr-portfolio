"use client"

import React from "react"
import { useTranslations } from "next-intl"
import { StatusDot } from "./ProjectPrimitives"

/**
 * Komponen ProjectsIntroColumn
 * Menampilkan kolom pengantar di sisi paling kiri track horizontal Projects:
 * - Nomor seksi (03) PROCESS & BLUEPRINTS // IN DEV
 * - Judul besar "Six systems in active process." / "Enam sistem dalam proses aktif."
 * - Narasi bahwa semua sistem dalam status proses pengembangan aktif
 * - Legenda status proses dan kategori asal (Internship, Lomba, Skripsi, Tugas Kuliah)
 */
export const ProjectsIntroColumn: React.FC = () => {
  const t = useTranslations("projects")

  const legendItems: Array<{ type: "internship" | "competition" | "thesis" | "coursework"; label: string }> = [
    { type: "internship", label: t("status.internship") },
    { type: "competition", label: t("status.competition") },
    { type: "thesis", label: t("status.thesis") },
    { type: "coursework", label: t("status.coursework") },
  ]

  return (
    <div className="flex w-[270px] shrink-0 flex-col justify-between py-2 pr-4 sm:w-[310px] md:w-[340px]">
      <div>
        <div className="mb-3 font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#3B5B78]">
          {t("sectionIndex")} {t("sectionLabel")}
        </div>
        <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#18181B] sm:text-5xl md:text-[50px]">
          {t("heading")}
        </h2>
        <p className="mt-5 max-w-[295px] text-sm leading-relaxed text-[#52525B] md:text-[14.5px]">
          {t("introDesc")}
        </p>
      </div>

      {/* Legenda Status Proses & Kategori Asal di Kiri Bawah */}
      <div className="mt-8 border-t border-[#18181B] pt-4">
        {/* Active In-Development Status Indicator */}
        <div className="mb-3 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2C465E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2C465E]" />
          </span>
          <span className="font-mono text-[9px] font-semibold tracking-widest uppercase text-[#2C465E]">
            {t("statusBadge")}
          </span>
        </div>

        <ul className="space-y-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#52525B]">
          {legendItems.map((item) => (
            <li key={item.type} className="flex items-center gap-2.5">
              <StatusDot type={item.type} />
              <span className="font-medium text-[#18181B]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ProjectsIntroColumn
