"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLocale } from "next-intl"

export interface AboutExperienceItem {
  id: string
  code: string
  company: string
  position: string
  type: string
  startDate: string
  endDate: string
  location: string
  description: string
  skills: string[]
}

const LOCALIZED_EXPERIENCES: Record<
  string,
  {
    position: { en: string; id: string }
    type: { en: string; id: string }
    description: { en: string; id: string }
  }
> = {
  "exp-01": {
    position: {
      en: "Full-Stack Web Developer Intern",
      id: "Full-Stack Web Developer Intern",
    },
    type: { en: "Work Experience", id: "Pengalaman Kerja" },
    description: {
      en: "Built SIPASI, a paperless document management system (Next.js 16, React 19, PostgreSQL, Prisma ORM) with role-based dashboards, RBAC, QR PDF signatures, and audit logging. Aligned deliverables with administrative and IT stakeholders via weekly reviews.",
      id: "Membangun SIPASI, sistem manajemen dokumen paperless (Next.js 16, React 19, PostgreSQL, Prisma ORM) dengan dashboard multi-peran, RBAC, tanda tangan QR pada PDF, dan audit logging bersama tim administrasi dan TI.",
    },
  },
  "exp-02": {
    position: {
      en: "Full-Stack & AI Engineer",
      id: "Full-Stack & AI Engineer",
    },
    type: { en: "Hackathon X Digdaya", id: "Hackathon X Digdaya" },
    description: {
      en: "Built NusaTerminal, an AI investment analysis platform for Indonesian retail investors. Engineered FastAPI endpoints, a ChromaDB + Gemini 1.5 Flash RAG pipeline, IndoBERT news sentiment classification, and cached yfinance data pipelines.",
      id: "Membangun NusaTerminal, platform analisis investasi AI untuk investor ritel Indonesia dengan FastAPI, pipeline RAG (ChromaDB + Gemini 1.5 Flash), klasifikasi sentimen IndoBERT, dan pengambilan data yfinance dengan caching.",
    },
  },
  "exp-03": {
    position: {
      en: "Mobile & Backend Developer",
      id: "Mobile & Backend Developer",
    },
    type: { en: "I2ASPO UGM", id: "I2ASPO UGM" },
    description: {
      en: "Built Synexa Apps, a cross-platform stroke management mobile app (Flutter, Dart) synchronized with modular NestJS, TypeScript, and Node.js RESTful APIs for patient monitoring and daily care.",
      id: "Membangun Synexa Apps, aplikasi mobile manajemen stroke lintas platform (Flutter, Dart) yang terintegrasi dengan RESTful API modular NestJS, TypeScript, dan Node.js.",
    },
  },
  "exp-04": {
    position: {
      en: "Expert Staff, Social Community",
      id: "Staf Ahli, Social Community",
    },
    type: { en: "Organizational Experience", id: "Pengalaman Organisasi" },
    description: {
      en: "Coordinated internal programs, student initiatives, media partnerships, and cross-institutional collaborations to strengthen member engagement and external networks.",
      id: "Mengoordinasikan program internal, inisiatif kemahasiswaan, kemitraan media, serta kolaborasi lintas institusi untuk memperkuat keterlibatan anggota dan jejaring eksternal.",
    },
  },
  "exp-05": {
    position: {
      en: "Lead Undergraduate Researcher",
      id: "Peneliti Utama Tugas Akhir",
    },
    type: { en: "Undergraduate Thesis", id: "Riset Skripsi" },
    description: {
      en: "Researched and architected a privacy-preserving collaborative healthcare platform for early diabetes detection across distributed hospital nodes using PyTorch, FedAvg, and Opacus Differential Privacy, paired with Ethereum Smart Contracts (Solidity, Web3.py) and interactive Explainable AI (SHAP) dashboards in Next.js.",
      id: "Meneliti dan merancang platform kesehatan kolaboratif berbasis privasi untuk deteksi dini diabetes lintas rumah sakit menggunakan PyTorch, FedAvg, dan Opacus Differential Privacy, dipadukan dengan Ethereum Smart Contracts (Solidity, Web3.py) serta dashboard Explainable AI (SHAP) interaktif di Next.js.",
    },
  },
}

/**
 * Pengalaman yang dinonaktifkan sementara (NusaTerminal & Organisasi).
 * Data tetap tersimpan di ALL_EXPERIENCE_DATA agar mudah diaktifkan kembali.
 */
export const HIDDEN_EXPERIENCE_IDS = new Set<string>(["exp-02", "exp-04"])

export const ALL_EXPERIENCE_DATA: AboutExperienceItem[] = [
  {
    id: "exp-01",
    code: "01",
    company: "PDAM Tirta Makmur SKH — SIPASI",
    position: "Full-Stack Web Developer Intern",
    type: "Work Experience",
    startDate: "Apr 2026",
    endDate: "May 2026",
    location: "Surakarta, ID",
    description: LOCALIZED_EXPERIENCES["exp-01"].description.en,
    skills: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma ORM", "RBAC"],
  },
  {
    id: "exp-02",
    code: "02",
    company: "NusaTerminal — AI Investment Analysis Platform",
    position: "Full-Stack & AI Engineer",
    type: "Hackathon X Digdaya",
    startDate: "Feb 2026",
    endDate: "Sep 2026",
    location: "Indonesia",
    description: LOCALIZED_EXPERIENCES["exp-02"].description.en,
    skills: ["Python", "FastAPI", "ChromaDB", "Gemini 1.5 Flash", "IndoBERT", "yfinance"],
  },
  {
    id: "exp-03",
    code: "03",
    company: "Synexa Apps — Stroke Management System",
    position: "Mobile & Backend Developer",
    type: "I2ASPO UGM",
    startDate: "Dec 2025",
    endDate: "Dec 2025",
    location: "Yogyakarta, ID",
    description: LOCALIZED_EXPERIENCES["exp-03"].description.en,
    skills: ["Flutter", "Dart", "NestJS", "TypeScript", "Node.js", "RESTful API"],
  },
  {
    id: "exp-04",
    code: "04",
    company: "Student Organization — Social Community",
    position: "Expert Staff, Social Community",
    type: "Organizational Experience",
    startDate: "Dec 2023",
    endDate: "Dec 2025",
    location: "Surakarta, ID",
    description: LOCALIZED_EXPERIENCES["exp-04"].description.en,
    skills: ["Program Coordination", "Media Partnerships", "Cross-Institutional Collaboration"],
  },
  {
    id: "exp-05",
    code: "05",
    company: "FedCaretex — Decentralized Healthcare",
    position: "Lead Undergraduate Researcher",
    type: "Undergraduate Thesis",
    startDate: "Oct 2025",
    endDate: "Mar 2026",
    location: "Surakarta, ID",
    description: LOCALIZED_EXPERIENCES["exp-05"].description.en,
    skills: ["PyTorch", "Federated Learning", "Opacus DP", "Solidity", "Next.js", "SHAP"],
  },
]

export const EXPERIENCE_DATA: AboutExperienceItem[] = ALL_EXPERIENCE_DATA.filter(
  (item) => !HIDDEN_EXPERIENCE_IDS.has(item.id)
).map((item, idx) => ({
  ...item,
  code: String(idx + 1).padStart(2, "0"),
}))

function formatExpDate(dateStr: string, isId: boolean): string {
  if (!isId) return dateStr
  return dateStr
    .replace(/\bMay\b/g, "Mei")
    .replace(/\bAug\b/g, "Agu")
    .replace(/\bOct\b/g, "Okt")
    .replace(/\bDec\b/g, "Des")
}

function ExperienceRow({ exp, isId }: { exp: AboutExperienceItem; isId: boolean }) {
  const loc = LOCALIZED_EXPERIENCES[exp.id]
  const position = isId && loc ? loc.position.id : exp.position
  const type = isId && loc ? loc.type.id : exp.type
  const description = isId && loc ? loc.description.id : exp.description

  return (
    <article className="exp-ledger-row group relative grid grid-cols-1 gap-4 px-4 py-7 transition-colors duration-200 hover:bg-[#FFFFFF]/70 sm:px-5 sm:py-8 md:grid-cols-12 md:gap-8">
      {/* Accent Left Bar on Hover */}
      <span
        aria-hidden
        className="absolute inset-y-4 left-0 w-[3px] rounded-full bg-transparent transition-colors duration-300 group-hover:bg-[#3B5B78]"
      />

      {/* Left Rail (4 col): Date, Location & Type */}
      <div className="md:col-span-4">
        <div className="flex items-center gap-2.5 font-mono text-xs font-semibold text-[#18181B]">
          <span className="text-[#3B5B78]">{exp.code}</span>
          <span>
            {formatExpDate(exp.startDate, isId)} — {formatExpDate(exp.endDate, isId)}
          </span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-wider uppercase text-[#71717A]">
          <span>{type}</span>
          <span>·</span>
          <span>{exp.location}</span>
        </div>
      </div>

      {/* Right Content (8 col): Role, Company, Description, Stack */}
      <div className="md:col-span-8">
        <h3 className="text-xl font-semibold tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78] md:text-2xl">
          {exp.company}
        </h3>
        <div className="mt-1 font-mono text-xs font-medium tracking-wider text-[#3B5B78] uppercase">
          {position}
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52525B] md:text-[15px]">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {exp.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-3 py-1 font-mono text-[10.5px] text-[#52525B] transition-colors group-hover:border-[#3B5B78]/35 group-hover:text-[#18181B]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

interface AboutExperienceProps {
  locale?: string
}

/**
 * Komponen AboutExperience (Swiss Editorial Left-Rail Ledger — Non-Alvalens)
 * Menggantikan timeline zig-zag garis tengah ala Alvalens dengan daftar kronologi
 * horizontal 12-kolom yang jauh lebih bersih, mudah dipindai recruiter, dan dianimasikan GSAP.
 */
export default function AboutExperience({ locale: localeProp }: AboutExperienceProps) {
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const [isExpanded, setIsExpanded] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const initialExperiences = EXPERIENCE_DATA.slice(0, 3)
  const extraExperiences = EXPERIENCE_DATA.slice(3)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!listRef.current) return
      const rows = listRef.current.querySelectorAll(".exp-ledger-row")
      if (!rows.length) return

      gsap.fromTo(
        rows,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 86%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="experience"
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-10 pb-16 md:px-8 md:pt-12 md:pb-24 lg:px-12"
    >
      {/* Hairline Top Bar */}
      <div className="mb-10 flex items-center justify-between border-t border-[#18181B]/15 pt-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3B5B78]">(04)</span>
          <span>{isId ? "RIWAYAT PROFESIONAL" : "PROFESSIONAL LOG"}</span>
        </div>
        <div className="hidden text-[10px] md:block">
          {isId ? "MAGANG, KOMPETISI & RISET" : "INTERNSHIP, COMPETITIONS & RESEARCH"}
        </div>
        <span>ANWAR.DEV</span>
      </div>

      {/* Section Heading */}
      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#3B5B78]">
            {isId ? "KRONOLOGI REKAYASA" : "ENGINEERING CHRONOLOGY"}
          </div>
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#18181B] md:text-5xl">
            {isId ? "Pengalaman & " : "Experience & "}
            <span className="font-serif italic font-normal text-[#3B5B78]">
              {isId ? "Rekam Jejak" : "Track Record"}
            </span>
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs leading-relaxed text-[#71717A] md:text-right">
          {isId
            ? "REKAM JEJAK PENGEMBANGAN SISTEM PRODUKSI, KOMPETISI, DAN RISET AKADEMIK."
            : "PRODUCTION SYSTEMS DELIVERY, ENGINEERING COMPETITIONS, AND ACADEMIC RESEARCH."}
        </p>
      </div>

      {/* Swiss Editorial Left-Rail Ledger */}
      <div
        ref={listRef}
        className="divide-y divide-[#18181B]/12 border-y border-[#18181B]/15"
      >
        {initialExperiences.map((exp) => (
          <ExperienceRow key={exp.id} exp={exp} isId={isId} />
        ))}

        <AnimatePresence initial={false}>
          {isExpanded &&
            extraExperiences.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <ExperienceRow exp={exp} isId={isId} />
              </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {/* Expand / Collapse Button */}
      {extraExperiences.length > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#18181B] bg-[#18181B] px-6 py-2.5 font-mono text-xs font-medium tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:border-[#3B5B78] hover:bg-[#3B5B78]"
          >
            <span>
              {isExpanded
                ? isId
                  ? "Tampilkan Lebih Sedikit ↑"
                  : "Show Less ↑"
                : isId
                  ? `Tampilkan ${extraExperiences.length} Lainnya ↓`
                  : `Show ${extraExperiences.length} More ↓`}
            </span>
          </button>
        </div>
      )}
    </section>
  )
}
