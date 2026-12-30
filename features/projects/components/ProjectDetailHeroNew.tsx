"use client"

import React, { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ArrowLeft, ArrowUpRight, Check, Share2, ShieldAlert } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { useTranslations, useLocale } from "next-intl"
import { ProjectData } from "../types"
import { getLocalizedProject } from "../translations"
import { HeroProjectPreview } from "./ProjectBlueprintPreview"

interface ProjectDetailHeroNewProps {
  project: ProjectData
  locale?: string
}

/**
 * Komponen ProjectDetailHeroNew (Dark Obsidian Case Study Stage — Anwar.dev)
 * Menghapus kartu menumpuk negatif (-mt-44) yang memotong mockup serta metrik dummy,
 * menggantinya dengan panggung studi kasus gelap #111113 + pratinjau UI utuh di bawahnya.
 */
export const ProjectDetailHeroNew: React.FC<ProjectDetailHeroNewProps> = ({
  project,
  locale: localeProp,
}) => {
  const t = useTranslations("projects")
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const localized = getLocalizedProject(project, isId)
  const [copiedShare, setCopiedShare] = useState<boolean>(false)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!heroRef.current) return
      const els = heroRef.current.querySelectorAll(".case-gsap-in")
      if (!els.length) return
      gsap.fromTo(
        els,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        }
      )
    })
    return () => mm.revert()
  }, [])

  const handleShare = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href)
        setCopiedShare(true)
        setTimeout(() => setCopiedShare(false), 2000)
      }
    } catch {
      // fallback
    }
  }

  return (
    <div ref={heroRef} className="w-full space-y-6">
      {/* 1. Compact Breadcrumb Bar */}
      <div className="case-gsap-in flex flex-wrap items-center justify-between gap-4 border-b border-[#18181B]/12 pb-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#71717A]">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-[#18181B] transition-colors hover:text-[#3B5B78]"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>{t("backToProjects")}</span>
        </Link>

        <nav aria-label={isId ? "Navigasi halaman" : "Breadcrumbs"} className="flex items-center gap-2 min-w-0 max-w-full">
          <Link href="/" className="transition-colors hover:text-[#18181B]">
            {t("breadcrumbHome")}
          </Link>
          <span>/</span>
          <Link href="/projects" className="transition-colors hover:text-[#18181B]">
            {t("breadcrumbProjects")}
          </Link>
          <span>/</span>
          <span className="max-w-0 truncate font-semibold text-[#18181B] sm:max-w-none">
            {project.title}
          </span>
        </nav>
      </div>

      {/* 2. Light Editorial Case Study Masthead (selaras dengan kanvas #F5F4F0) */}
      <div className="case-gsap-in relative overflow-hidden rounded-3xl border border-[#18181B]/12 bg-[#FFFFFF] p-6 text-[#18181B] shadow-[0_18px_48px_-28px_rgba(24,24,27,0.14)] sm:p-8 md:p-10">
        {/* Top Row: Code + Category + Share */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] tracking-[0.16em] uppercase">
            <span className="rounded-full bg-[#3B5B78] px-3 py-1 font-semibold text-[#FFFFFF]">
              {project.sheetCode}
            </span>
            <span className="font-semibold text-[#3B5B78]">{localized.categoryLabel}</span>
            <span className="text-[#18181B]/25">·</span>
            <span className="text-[#71717A]">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            aria-label={isId ? "Bagikan tautan studi kasus" : "Share case study link"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#18181B]/15 bg-[#FAF9F6] px-3.5 py-1.5 font-mono text-[10.5px] text-[#52525B] transition-colors hover:border-[#3B5B78] hover:text-[#18181B]"
          >
            {copiedShare ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#2F7D57]" />
                <span>{isId ? "Tersalin" : "Copied"}</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>{isId ? "Bagikan" : "Share"}</span>
              </>
            )}
          </button>
        </div>

        {/* Title & Summary */}
        <div className="mt-6">
          <h1
            id="project-overview"
            className="font-serif text-4xl font-medium leading-[1.04] tracking-tight text-[#18181B] sm:text-5xl lg:text-6xl"
          >
            {project.title}
            <span className="text-[#3B5B78]">.</span>
          </h1>
          <p className="mt-2 font-mono text-xs tracking-wide text-[#3B5B78]">
            {localized.subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#52525B] sm:text-base">
            {localized.summary}
          </p>
        </div>

        {/* 3 Impact Stats */}
        {project.impactStats.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#18181B]/10 py-5 sm:grid-cols-3">
            {project.impactStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-2xl font-medium text-[#3B5B78] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 font-mono text-[10.5px] tracking-[0.12em] text-[#71717A] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Role + Tech Stack + Action Buttons */}
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <div className="font-mono text-[10px] tracking-[0.16em] text-[#71717A] uppercase">
              {project.role} · {project.experienceLabel}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#18181B]/12 bg-[#F5F4F0] px-3 py-1 font-mono text-[10.5px] text-[#3D3A35]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#3B5B78]"
              >
                <span>{isId ? "Demo Langsung" : "Live Demo"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl || "https://github.com/nurillanwarr"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#18181B]/20 bg-[#FAF9F6] px-5 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#18181B] uppercase transition-colors hover:border-[#3B5B78] hover:bg-[#3B5B78] hover:text-[#FFFFFF]"
            >
              <span>{isId ? "Kode Sumber" : "Source Code"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 3. Full Un-Cropped System UI Preview */}
      <div className="case-gsap-in overflow-hidden rounded-3xl border border-[#18181B]/12 bg-[#FFFFFF] p-2 shadow-[0_18px_48px_-24px_rgba(24,24,27,0.16)] sm:p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#18181B]/10 bg-[#FAF9F6]">
          <HeroProjectPreview project={project} />
        </div>
      </div>

      {/* 4. Optional Confidential Notice (only for enterprise internship) */}
      {project.statusType === "internship" && (
        <div className="case-gsap-in flex items-start gap-3 rounded-2xl border border-[#3B5B78]/20 bg-[#FFFFFF] p-4 text-[#52525B]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#3B5B78]" />
          <p className="text-xs leading-relaxed sm:text-sm">
            <span className="font-semibold text-[#18181B]">
              {isId ? "Catatan Kerahasiaan: " : "Confidentiality Note: "}
            </span>
            {isId
              ? "Kode sumber internal dilindungi NDA institusi. Arsitektur sistem, alur kerja, dan spesifikasi teknis didokumentasikan secara transparan di bawah ini."
              : "Internal source code is protected under institutional NDA. System architecture, workflows, and engineering outcomes are transparently documented below."}
          </p>
        </div>
      )}
    </div>
  )
}

export default ProjectDetailHeroNew
