"use client"

import React from "react"
import { Link } from "@/i18n/navigation"
import { useLocale, useTranslations } from "next-intl"
import { ProjectData } from "../data"
import { getLocalizedProject } from "../translations"
import { CadReticle, StatusDot } from "./ProjectPrimitives"
import { HeroProjectPreview } from "./ProjectBlueprintPreview"

interface ProjectCardProps {
  project: ProjectData
  index: number
}

/**
 * Komponen ProjectCard — Engineering System Sheet Card
 * Menampilkan satu lembar kerja proyek software engineering Nuril Anwar lengkap dengan:
 * - Header kode proyek (PRJ-01 .. PRJ-06), konteks instansi/kompetisi, dan badge stack utama
 * - Bingkai pratinjau arsitektur sistem (HeroProjectPreview) di atas kertas milimeter dengan dimensi 1920 x 1080
 * - Tabel Title Block 5 kolom di bagian bawah (PROJECT, TECH STACK, YEAR, ROLE, STATUS)
 * - Ketika diklik, mengarahkan ke halaman detail studi kasus `/projects/[slug]`
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const t = useTranslations("projects.tableColumns")
  const locale = useLocale()
  const localized = getLocalizedProject(project, locale === "id")

  const reticlePosClass = {
    "bottom-left": "-bottom-6 -left-6",
    "top-right": "-top-6 -right-6",
    "top-left": "-top-6 -left-6",
    "bottom-right": "-bottom-6 -right-6",
  }[project.reticleCorner]

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex w-[86vw] shrink-0 flex-col justify-between border border-[#18181B] bg-[#F5F4F0] select-none transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(24,24,27,0.1)] sm:w-[540px] md:w-[640px] lg:w-[680px]"
    >
      {/* Area Atas: Kertas Milimeter + Garis Dimensi CAD + Pratinjau Sistem */}
      <div className="oda-mm-grid relative flex-1 px-5 pt-3.5 pb-7 md:px-9 md:pt-4 md:pb-8">
        {/* 1. Baris Header Lembar Kerja (PRJ-01 | KONTEKS PROYEK | STACK BADGE) */}
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#52525B] md:text-[10.5px]">
          <span className="font-semibold text-[#18181B]">
            {project.sheetCode}
          </span>
          <span className="truncate px-2">{project.perspectiveLabel}</span>
          <span className="font-medium text-[#2C465E]">
            {project.scaleBadge}
          </span>
        </div>

        {/* 2. Kontainer Kanvas Pratinjau dengan Garis Ukur CAD (1920 x 1080) */}
        <div className="relative mx-auto mt-7 mb-2 max-w-[92%]">
          {/* Garis Dimensi Atas (1920 + Panah ↓) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 inset-x-0 flex flex-col items-center"
          >
            <span className="font-mono text-[8.5px] leading-none tracking-widest text-[#52525B]">
              {project.dimWidth}
            </span>
            <div className="relative mt-0.5 h-[1px] w-full bg-[#18181B]/45">
              <span className="absolute -top-1 left-0 h-2.5 w-[1px] rotate-30 bg-[#18181B]/70" />
              <span className="absolute -top-1 right-0 h-2.5 w-[1px] rotate-30 bg-[#18181B]/70" />
            </div>
          </div>

          {/* Garis Dimensi Kanan (1080 + Panah ←) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 inset-y-0 hidden flex-row items-center sm:flex"
          >
            <div className="relative h-full w-[1px] bg-[#18181B]/45">
              <span className="absolute top-0 -left-1 h-[1px] w-2.5 rotate-30 bg-[#18181B]/70" />
              <span className="absolute bottom-0 -left-1 h-[1px] w-2.5 rotate-30 bg-[#18181B]/70" />
            </div>
            <span className="font-mono text-[8.5px] leading-none tracking-widest text-[#52525B] [writing-mode:vertical-rl] pl-1 rotate-180">
              {project.dimHeight}
            </span>
          </div>

          {/* Bingkai Kanvas Pratinjau Sistem Arsitektur */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#18181B] bg-[#FAF9F6] shadow-inner">
            <HeroProjectPreview project={project} />

            {/* Reticle Target CAD di Sudut Terpilih */}
            <div
              className={`pointer-events-none absolute z-30 flex items-center justify-center ${reticlePosClass}`}
            >
              <CadReticle />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Tabel Title Block Bawah (5 Kolom: PROJECT | TECH STACK | YEAR | ROLE | STATUS) */}
      <div className="grid grid-cols-12 border-t border-[#18181B] bg-[#F5F4F0]">
        {/* Kolom 1: PROJECT */}
        <div className="col-span-12 border-b border-[#18181B] px-3.5 py-2.5 sm:col-span-4 sm:border-r sm:border-b-0">
          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#71717A]">
            {t("project")}
          </div>
          <div className="mt-0.5 truncate text-[15px] font-medium tracking-tight text-[#18181B] transition-colors group-hover:text-[#2C465E]">
            {project.title}
          </div>
        </div>

        {/* Kolom 2: TECH STACK */}
        <div className="col-span-4 border-r border-[#18181B] px-3 py-2.5 sm:col-span-3">
          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#71717A]">
            {t("techStack")}
          </div>
          <div className="mt-1 truncate text-xs text-[#18181B]">
            {project.techStack.slice(0, 3).join(", ")}
          </div>
        </div>

        {/* Kolom 3: YEAR */}
        <div className="col-span-2 border-r border-[#18181B] px-2.5 py-2.5 sm:col-span-1">
          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#71717A]">
            {t("year")}
          </div>
          <div className="mt-1 font-mono text-xs text-[#18181B]">
            {project.year}
          </div>
        </div>

        {/* Kolom 4: ROLE */}
        <div className="col-span-3 border-r border-[#18181B] px-2.5 py-2.5 sm:col-span-2">
          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#71717A]">
            {t("role")}
          </div>
          <div className="mt-1 truncate font-mono text-xs text-[#18181B]">
            {project.role}
          </div>
        </div>

        {/* Kolom 5: STATUS */}
        <div className="col-span-3 px-2.5 py-2.5 sm:col-span-2">
          <div className="font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#71717A]">
            {t("status")}
          </div>
          <div className="mt-1 flex items-center gap-1.5 truncate text-xs text-[#18181B]">
            <StatusDot type={project.statusType} />
            <span className="truncate">{localized.status}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export { CadReticle, StatusDot }
export default ProjectCard
