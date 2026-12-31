"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"

export type AchievementIconType = "trophy" | "medal" | "award"

export interface AchievementItem {
  id: string
  year: string
  code: string
  icon: AchievementIconType
  title: string
  subtitle: string
  date: string
  accentBg: string
}

/**
 * Komponen ikon SVG inline untuk kartu pencapaian (Trophy, Medal, Award)
 * Menggunakan palet warna hangat kertas & tembaga arsitektural (tanpa warna neon).
 */
function AchievementBadgeIcon({ type }: { type: AchievementIconType }) {
  if (type === "trophy") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    )
  }

  if (type === "award") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
      <path d="M11 12 5.12 2.2" />
      <path d="m13 12 5.88-9.8" />
      <path d="M8 7h8" />
      <circle cx="12" cy="17" r="5" />
      <path d="M12 18v-2h-.5" />
    </svg>
  )
}

const ACHIEVEMENTS_ID_OVERRIDES: Record<
  string,
  Pick<AchievementItem, "title" | "subtitle" | "date">
> = {
  "ach-01": {
    title: "I2ASPO UGM 2025 — Medali Perak (IoT dan Aplikasinya)",
    subtitle:
      "Meraih Medali Perak untuk Smart Stroke (Synexa), inovasi smartwatch pemantauan obat & latihan sensorimotor pasien stroke",
    date: "DES 2025 • KOMPETISI INTERNASIONAL",
  },
  "ach-02": {
    title: "AI Ready ASEAN Youth Challenge — Certificate of Merit",
    subtitle:
      "Apresiasi dari AI Singapore, ASEAN Foundation & Google.org atas pengembangan solusi AI berdampak sosial",
    date: "MEI 2026 • KOMPETISI AI REGIONAL",
  },
  "ach-03": {
    title: "UI/UX Competition Vol 1 — Campus of The Future",
    subtitle:
      "Sertifikat apresiasi kompetisi desain UI/UX tingkat nasional di Universitas Dirgantara Marsekal Suryadarma",
    date: "FEB 2025 • KOMPETISI NASIONAL",
  },
  "ach-04": {
    title: "Dicoding — Belajar Pengembangan Generative AI & LLM (90 Jam)",
    subtitle:
      "Sertifikasi resmi Dicoding mencakup rekayasa LLM end-to-end, optimasi komputasi, dan deployment produksi",
    date: "AGU 2026 • SERTIFIKASI TERVERIFIKASI",
  },
  "ach-05": {
    title: "Dicoding — Belajar Fundamental Deep Learning (110 Jam)",
    subtitle:
      "Sertifikasi resmi Dicoding mencakup Computer Vision, NLP, arsitektur jaringan saraf tiruan, dan deployment model",
    date: "JUL 2026 • SERTIFIKASI TERVERIFIKASI",
  },
  "ach-06": {
    title: "Dicoding — Membangun Sistem Machine Learning / MLOps (90 Jam)",
    subtitle:
      "Sertifikasi resmi Dicoding untuk pipeline data, model serving, monitoring, dan retraining otomatis",
    date: "AGU 2026 • SERTIFIKASI TERVERIFIKASI",
  },
  "ach-07": {
    title: "Dicoding — Penerapan Machine Learning untuk Flutter (60 Jam)",
    subtitle:
      "Sertifikasi resmi Dicoding untuk integrasi model ML on-device pada aplikasi mobile Flutter secara real-time",
    date: "AGU 2026 • SERTIFIKASI TERVERIFIKASI",
  },
  "ach-08": {
    title: "Dicoding × Google Cloud & AWS — Cloud ML & Back-End (98 Jam)",
    subtitle:
      "Rangkaian sertifikasi terverifikasi Machine Learning di Google Cloud, AWS Cloud & GenAI, serta Back-End Python & Node.js",
    date: "MEI 2025 — AGU 2026 • SERTIFIKASI TERVERIFIKASI",
  },
}

function getLocalizedAchievement(ach: AchievementItem, isId: boolean): AchievementItem {
  if (!isId) return ach
  const tr = ACHIEVEMENTS_ID_OVERRIDES[ach.id]
  return tr ? { ...ach, ...tr } : ach
}

/**
 * Daftar pencapaian & sertifikasi terverifikasi dari D:\Kampus\Sertifikat\Siap Upload Lifeskills
 * (selaras dengan halaman /achievements — 20 kredensial IT & Dicoding terverifikasi).
 */
export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "ach-01",
    year: "2026",
    code: "HON-01",
    icon: "trophy",
    title: "I2ASPO UGM 2025 — Silver Medal (IoT and Its Applications)",
    subtitle:
      "Awarded Silver Medal for Smart Stroke (Synexa) smartwatch medication & sensorimotor exercise platform",
    date: "DEC 2025 • INTERNATIONAL COMPETITION",
    accentBg: "bg-[#2C465E] text-[#FAF9F6] border-[#1E3346]",
  },
  {
    id: "ach-02",
    year: "2026",
    code: "HON-02",
    icon: "trophy",
    title: "AI Ready ASEAN Youth Challenge — Certificate of Merit",
    subtitle:
      "Recognized by AI Singapore, ASEAN Foundation & Google.org for developing AI solutions for social good",
    date: "MAY 2026 • REGIONAL AI CHALLENGE",
    accentBg: "bg-[#18181B] text-[#FAF9F6] border-[#18181B]",
  },
  {
    id: "ach-03",
    year: "2025",
    code: "HON-03",
    icon: "medal",
    title: "UI/UX Competition Vol 1 — Campus of The Future",
    subtitle:
      "National UI/UX design competition hosted by Universitas Dirgantara Marsekal Suryadarma",
    date: "FEB 2025 • NATIONAL COMPETITION",
    accentBg: "bg-[#52525B] text-[#FAF9F6] border-[#18181B]",
  },
  {
    id: "ach-04",
    year: "2026",
    code: "CERT-01",
    icon: "award",
    title: "Dicoding — Generative AI & LLM Engineering (90 Hrs)",
    subtitle:
      "Verified Dicoding credential covering end-to-end LLM architecture customization, optimization, and production deployment",
    date: "AUG 2026 • VERIFIED CREDENTIAL",
    accentBg: "bg-[#3B5B78] text-[#FAF9F6] border-[#2C465E]",
  },
  {
    id: "ach-05",
    year: "2026",
    code: "CERT-02",
    icon: "award",
    title: "Dicoding — Deep Learning Fundamentals (110 Hrs)",
    subtitle:
      "Verified Dicoding credential spanning Computer Vision, NLP, neural network design, and model deployment",
    date: "JUL 2026 • VERIFIED CREDENTIAL",
    accentBg: "bg-[#3B5B78] text-[#FAF9F6] border-[#2C465E]",
  },
  {
    id: "ach-06",
    year: "2026",
    code: "CERT-03",
    icon: "award",
    title: "Dicoding — Machine Learning Systems & MLOps (90 Hrs)",
    subtitle:
      "Verified Dicoding credential on production ML pipelines, model serving, monitoring, and automated retraining",
    date: "AUG 2026 • VERIFIED CREDENTIAL",
    accentBg: "bg-[#3B5B78] text-[#FAF9F6] border-[#2C465E]",
  },
  {
    id: "ach-07",
    year: "2026",
    code: "CERT-04",
    icon: "award",
    title: "Dicoding — On-Device Machine Learning for Flutter (60 Hrs)",
    subtitle:
      "Verified Dicoding credential for integrating real-time camera & image classification ML models in Flutter apps",
    date: "AUG 2026 • VERIFIED CREDENTIAL",
    accentBg: "bg-[#3B5B78] text-[#FAF9F6] border-[#2C465E]",
  },
  {
    id: "ach-08",
    year: "2025",
    code: "CERT-05",
    icon: "award",
    title: "Dicoding × Google Cloud & AWS — Cloud ML & Back-End (98 Hrs)",
    subtitle:
      "Verified credentials covering Google Cloud ML, AWS Cloud & GenAI, Python Back-End, and Node.js REST APIs",
    date: "MAY 2025 — AUG 2026 • VERIFIED CREDENTIALS",
    accentBg: "bg-[#2C465E] text-[#FAF9F6] border-[#1E3346]",
  },
]

const EDUCATION_PANELS = {
  en: [
    {
      fig: "01",
      code: "UMS // B.SC.",
      title: "Informatics, UMS",
      sub: "Bachelor of Informatics · GPA 3.24",
      detail: "Core foundations in software engineering, relational databases, RESTful APIs, and applied AI.",
    },
    {
      fig: "02",
      code: "IND // 2026",
      title: "Industry Delivery",
      sub: "SIPASI · PDAM Tirta Makmur SKH",
      detail: "Shipped paperless correspondence platform with Next.js 16, PostgreSQL, Prisma ORM, RBAC, and QR PDF signing.",
    },
    {
      fig: "03",
      code: "R&D // AI",
      title: "Research & Awards",
      sub: "FedCaretex · Synexa Apps",
      detail: "Built privacy-preserving federated healthcare AI (PyTorch, Solidity) and Silver Medal stroke monitoring app (Flutter, NestJS).",
    },
  ],
  id: [
    {
      fig: "01",
      code: "UMS // S1",
      title: "Informatika UMS",
      sub: "S1 Informatika · IPK 3.24",
      detail: "Fondasi rekayasa perangkat lunak, basis data relasional, RESTful API, dan applied AI.",
    },
    {
      fig: "02",
      code: "IND // 2026",
      title: "Magang Industri",
      sub: "SIPASI · PDAM Tirta Makmur SKH",
      detail: "Membangun sistem persuratan paperless dengan Next.js 16, PostgreSQL, Prisma ORM, RBAC, dan tanda tangan QR PDF.",
    },
    {
      fig: "03",
      code: "R&D // AI",
      title: "Riset & Prestasi",
      sub: "FedCaretex · Synexa Apps",
      detail: "Mengembangkan platform kesehatan Federated Learning (PyTorch, Solidity) dan aplikasi stroke peraih Medali Perak (Flutter, NestJS).",
    },
  ],
}

/**
 * Komponen AboutEducation ("Education & Achievements")
 * Menggabungkan interaksi Alvalens (3-panel akordion & daftar pencapaian) dengan
 * estetika editorial arsitektural Oda Arkitekter (#F5F4F0, #FAF9F6, #18181B, #3B5B78):
 * - Transisi 3-panel akordion instan (250ms CSS flex transition) yang langsung kembali ke Gambar 1 saat kursor keluar
 * - Warna 100% selaras dengan tema kertas arsitektur & tembaga tanpa warna neon
 *
 * @returns {JSX.Element} Elemen seksi Education & Achievements
 */
interface AboutEducationProps {
  locale?: string
}

export default function AboutEducation({ locale: localeProp }: AboutEducationProps) {
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const [isExpanded, setIsExpanded] = useState(false)
  const [activePlate, setActivePlate] = useState<number>(0)

  const localizedAchievements = ACHIEVEMENTS_DATA.map((a) =>
    getLocalizedAchievement(a, isId)
  )
  const initialAchievements = localizedAchievements.slice(0, 4)
  const extraAchievements = localizedAchievements.slice(4)
  const hasMoreAchievements = localizedAchievements.length > 4

  return (
    <section
      id="education"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 md:px-8 md:py-24 lg:px-12"
    >
      {/* Garis Pembatas CAD Atas (Gaya Oda Arkitekter) */}
      <div className="mb-12 flex items-center justify-between border-t border-[#18181B] pt-3 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3B5B78]">(05)</span>
          <span>{isId ? "REKAM AKADEMIK & PENGHARGAAN" : "ACADEMIC & HONORS RECORD"}</span>
        </div>
        <div className="hidden md:block text-[10px] text-[#71717A]/80">
          {isId ? "ILMU KOMPUTER, KEPEMIMPINAN ORGANISASI & KOMPETISI" : "ON COMPUTER SCIENCE, ORGANIZATIONAL LEADERSHIP & COMPETITIONS"}
        </div>
        <div>
          <span>SEC // 05</span>
        </div>
      </div>

      {/* Heading Editorial Kombinasi Alvalens x Oda Arkitekter */}
      <motion.div
        className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-[#18181B]/15 pb-8 md:flex-row md:items-end"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <div className="mb-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#3B5B78]">
            {isId ? "FONDASI AKADEMIK" : "ACADEMIC BACKGROUND"}
          </div>
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#18181B] md:text-5xl">
            {isId ? "Pendidikan & " : "Education & "}
            <span className="font-serif italic font-normal text-[#3B5B78]">
              {isId ? "Prestasi" : "Achievements"}
            </span>
          </h2>
        </div>
        <p className="max-w-md font-mono text-xs leading-relaxed text-[#52525B] md:text-right">
          {isId
            ? "FONDASI AKADEMIK DI UNIVERSITAS MUHAMMADIYAH SURAKARTA (UMS) & PENCAPAIAN KOMPETISI NASIONAL / INTERNASIONAL."
            : "ACADEMIC FOUNDATION AT MUHAMMADIYAH UNIVERSITY OF SURAKARTA (UMS) & INTERNATIONAL / NATIONAL COMPETITION MILESTONES."}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Kolom Kiri (7 Kolom): Pendidikan UMS + 3-Panel Akordion Responsif Instan */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl border border-[#18181B]/10 bg-[#FFFFFF] p-6 md:p-8">
            {/* Header Kartu Kampus */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#18181B]/15 pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#3B5B78]">
                  <span>{isId ? "2023 — SEKARANG" : "2023 — PRESENT"}</span>
                  <span>•</span>
                  <span>SURAKARTA, ID</span>
                </div>
                <h3 className="mt-1 text-2xl font-medium tracking-tight text-[#18181B] md:text-3xl">
                  {isId
                    ? "Universitas Muhammadiyah Surakarta"
                    : "Muhammadiyah University of Surakarta"}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                  {isId
                    ? "S1 Informatika | Fakultas Komunikasi & Informatika"
                    : "Bachelor of Informatics | Faculty of Communication & Informatics"}
                </p>
              </div>

              <span className="border border-[#18181B] bg-[#18181B] px-3 py-1 font-mono text-[10px] tracking-widest uppercase text-[#FAF9F6]">
                {isId ? "STATUS AKTIF" : "ACTIVE ENROLLMENT"}
              </span>
            </div>

            {/* Galeri 3-Panel Responsif: Vertikal rapi di HP, Akordion Horizontal interaktif di sm+ */}
            <div
              onMouseLeave={() => setActivePlate(0)}
              className="my-6 flex flex-col gap-3 sm:h-[250px] sm:flex-row sm:items-stretch"
            >
              {(isId ? EDUCATION_PANELS.id : EDUCATION_PANELS.en).map((panel, idx) => {
                const isActive = activePlate === idx
                return (
                  <button
                    key={panel.fig}
                    type="button"
                    onMouseEnter={() => setActivePlate(idx)}
                    onClick={() => setActivePlate(idx)}
                    className={`group relative cursor-pointer overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ease-out sm:min-w-0 ${
                      isActive
                        ? "border-[#212832] bg-[#212832] text-[#FAF9F6] sm:flex-[2.6]"
                        : "border-[#18181B]/15 bg-[#F5F4F0] text-[#18181B] hover:border-[#3B5B78] sm:flex-[1]"
                    }`}
                  >
                    <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-widest uppercase">
                        <span className={isActive ? "font-semibold text-[#93C5FD]" : "font-semibold text-[#3B5B78]"}>
                          {panel.fig}
                        </span>
                        <span className={isActive ? "text-[#FAF9F6]/60" : "text-[#71717A]"}>
                          {panel.code}
                        </span>
                      </div>

                      <div>
                        <div className="font-serif text-lg italic leading-snug sm:text-xl">
                          {panel.title}
                        </div>
                        <div
                          className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${
                            isActive ? "text-[#93C5FD]" : "text-[#52525B]"
                          }`}
                        >
                          {panel.sub}
                        </div>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            isActive
                              ? "block text-[#FAF9F6]/85"
                              : "block text-[#52525B] sm:hidden"
                          }`}
                        >
                          {panel.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Deskripsi Pendidikan yang Diselaraskan dengan Proyek Aktif */}
            <div className="space-y-4 text-sm leading-relaxed text-[#52525B] md:text-base">
              {isId ? (
                <>
                  <p>
                    Menempuh studi S1{" "}
                    <span className="font-medium text-[#18181B]">
                      Informatika di Universitas Muhammadiyah Surakarta (2023 – Sekarang)
                    </span>{" "}
                    dengan fokus pada rekayasa perangkat lunak{" "}
                    <span className="font-medium text-[#18181B]">
                      web, mobile, dan backend
                    </span>{" "}
                    serta integrasi{" "}
                    <span className="font-medium text-[#3B5B78]">
                      applied AI
                    </span>
                    .
                  </p>
                  <p>
                    Memadukan fondasi akademik dengan implementasi nyata melalui magang industri di{" "}
                    <span className="font-medium text-[#18181B]">
                      PDAM Tirta Makmur SKH (SIPASI)
                    </span>
                    , riset tugas akhir{" "}
                    <span className="font-medium text-[#18181B]">
                      FedCaretex (Federated Learning &amp; Blockchain)
                    </span>
                    , prestasi{" "}
                    <span className="font-medium text-[#18181B]">
                      Medali Perak I2ASPO UGM 2025 (Synexa Apps)
                    </span>
                    , serta{" "}
                    <span className="font-medium text-[#3B5B78]">
                      20 sertifikasi terverifikasi
                    </span>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Pursuing a{" "}
                    <span className="font-medium text-[#18181B]">
                      Bachelor of Informatics at Muhammadiyah University of Surakarta (2023 – Present)
                    </span>
                    , focusing on{" "}
                    <span className="font-medium text-[#18181B]">
                      web, mobile, and backend software engineering
                    </span>{" "}
                    alongside{" "}
                    <span className="font-medium text-[#3B5B78]">
                      applied AI systems
                    </span>
                    .
                  </p>
                  <p>
                    Combining academic fundamentals with real-world delivery through an industry internship at{" "}
                    <span className="font-medium text-[#18181B]">
                      PDAM Tirta Makmur SKH (SIPASI)
                    </span>
                    , undergraduate thesis research on{" "}
                    <span className="font-medium text-[#18181B]">
                      FedCaretex (Federated Learning &amp; Blockchain)
                    </span>
                    , an{" "}
                    <span className="font-medium text-[#18181B]">
                      I2ASPO UGM 2025 Silver Medal (Synexa Apps)
                    </span>
                    , and{" "}
                    <span className="font-medium text-[#3B5B78]">
                      20 verified credentials
                    </span>
                    .
                  </p>
                </>
              )}
            </div>

            {/* Baris Spesifikasi Pendidikan */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#18181B]/12 pt-5 sm:grid-cols-3">
              <div className="rounded-xl border border-[#18181B]/12 bg-[#F5F4F0] px-3.5 py-2.5">
                <div className="font-mono text-[9.5px] uppercase text-[#71717A]">
                  {isId ? "IPK SAAT INI" : "CURRENT GPA"}
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-[#18181B]">
                  3.24 / 4.00
                </div>
              </div>
              <div className="rounded-xl border border-[#18181B]/12 bg-[#F5F4F0] px-3.5 py-2.5">
                <div className="font-mono text-[9.5px] uppercase text-[#71717A]">
                  {isId ? "KREDENSIAL" : "CREDENTIALS"}
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-[#18181B]">
                  {isId ? "20 Sertifikat · 805 Jam" : "20 Verified · 805 Hrs"}
                </div>
              </div>
              <div className="rounded-xl border border-[#18181B]/12 bg-[#F5F4F0] px-3.5 py-2.5">
                <div className="font-mono text-[9.5px] uppercase text-[#71717A]">
                  {isId ? "FOKUS UTAMA" : "PRIMARY FOCUS"}
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-[#18181B]">
                  Full-Stack &amp; Applied AI
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Kolom Kanan (5 Kolom): Daftar Achievements & Certifications dengan Warna Arsitektur */}
        <motion.div
          className="flex flex-col justify-start lg:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="mb-5 flex items-end justify-between border-b border-[#18181B]/15 pb-3">
            <div>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#3B5B78]">
                {isId ? "INDEKS // KREDENSIAL" : "INDEX // CREDENTIALS"}
              </span>
              <h3 className="text-xl font-medium text-[#18181B] md:text-2xl">
                {isId ? "Prestasi & Sertifikasi" : "Achievements & Certifications"}
              </h3>
            </div>
            <span className="font-mono text-[10px] text-[#71717A]">
              01 — 0{ACHIEVEMENTS_DATA.length}
            </span>
          </div>

          <div className="relative">
            {/* 4 Pencapaian Pertama (Selalu Tampil) */}
            <div className="space-y-3.5">
              {initialAchievements.map((achievement, index) => {
                const showYear =
                  index === 0 ||
                  initialAchievements[index - 1]?.year !== achievement.year
                return (
                  <motion.div
                    key={achievement.id}
                    className="group"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                  >
                    {showYear && (
                      <div className="mt-2 mb-3 flex items-center gap-3">
                        <span className="border border-[#18181B] bg-[#18181B] px-3 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-[#FAF9F6]">
                          {achievement.year}
                        </span>
                        <div className="h-px flex-1 bg-[#18181B]/20" />
                        <span className="font-mono text-[9.5px] tracking-widest text-[#3B5B78]">
                          / / / /
                        </span>
                      </div>
                    )}

                    <div className="border border-[#18181B]/20 bg-[#FAF9F6] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B5B78] hover:bg-[#FFFFFF]">
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center border ${achievement.accentBg} transition-transform duration-300 group-hover:scale-105`}
                        >
                          <AchievementBadgeIcon type={achievement.icon} />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-medium leading-snug text-[#18181B] md:text-base">
                              {achievement.title}
                            </h4>
                            <span className="shrink-0 font-mono text-[9.5px] font-semibold text-[#3B5B78]">
                              {achievement.code}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                            {achievement.subtitle}
                          </p>
                          <div className="mt-2 font-mono text-[10px] tracking-wider uppercase text-[#71717A]">
                            {achievement.date}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Pencapaian Tambahan (Muncul & Melipat Secara Bertahap Satu per Satu) */}
            <AnimatePresence initial={false}>
              {isExpanded &&
                extraAchievements.map((achievement, extraIdx) => {
                  const actualIndex = initialAchievements.length + extraIdx
                  const reverseIdx = extraAchievements.length - 1 - extraIdx
                  const showYear =
                    ACHIEVEMENTS_DATA[actualIndex - 1]?.year !==
                    achievement.year

                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, height: 0, y: 20 }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        y: 0,
                        transition: {
                          height: {
                            duration: 0.4,
                            delay: extraIdx * 0.18,
                            ease: [0.16, 1, 0.3, 1],
                          },
                          opacity: {
                            duration: 0.35,
                            delay: extraIdx * 0.18 + 0.06,
                          },
                          y: {
                            duration: 0.4,
                            delay: extraIdx * 0.18,
                            ease: [0.16, 1, 0.3, 1],
                          },
                        },
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: -16,
                        transition: {
                          opacity: {
                            duration: 0.25,
                            delay: reverseIdx * 0.16,
                          },
                          y: {
                            duration: 0.3,
                            delay: reverseIdx * 0.16,
                            ease: [0.4, 0, 0.2, 1],
                          },
                          height: {
                            duration: 0.35,
                            delay: reverseIdx * 0.16 + 0.05,
                            ease: [0.4, 0, 0.2, 1],
                          },
                        },
                      }}
                      className="group overflow-hidden"
                    >
                      <div className="pt-3.5">
                        {showYear && (
                          <div className="mt-2 mb-3 flex items-center gap-3">
                            <span className="border border-[#18181B] bg-[#18181B] px-3 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-[#FAF9F6]">
                              {achievement.year}
                            </span>
                            <div className="h-px flex-1 bg-[#18181B]/20" />
                            <span className="font-mono text-[9.5px] tracking-widest text-[#3B5B78]">
                              / / / /
                            </span>
                          </div>
                        )}

                        <div className="border border-[#18181B]/20 bg-[#FAF9F6] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B5B78] hover:bg-[#FFFFFF]">
                          <div className="flex items-start gap-4">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center border ${achievement.accentBg} transition-transform duration-300 group-hover:scale-105`}
                            >
                              <AchievementBadgeIcon type={achievement.icon} />
                            </div>

                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-sm font-medium leading-snug text-[#18181B] md:text-base">
                                  {achievement.title}
                                </h4>
                                <span className="shrink-0 font-mono text-[9.5px] font-semibold text-[#3B5B78]">
                                  {achievement.code}
                                </span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                                {achievement.subtitle}
                              </p>
                              <div className="mt-2 font-mono text-[10px] tracking-wider uppercase text-[#71717A]">
                                {achievement.date}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
            </AnimatePresence>

            <motion.div layout className="mt-6 flex flex-wrap items-center justify-between gap-3">
              {hasMoreAchievements && (
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="group flex cursor-pointer items-center gap-2.5 border border-[#18181B] bg-[#18181B] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[#FAF9F6] transition-all duration-300 hover:border-[#2C465E] hover:bg-[#2C465E]"
                >
                  <span>
                    {isExpanded
                      ? isId
                        ? "Tampilkan Lebih Sedikit"
                        : "Show Less"
                      : isId
                      ? `Tampilkan ${ACHIEVEMENTS_DATA.length - 4} Lainnya`
                      : `Show ${ACHIEVEMENTS_DATA.length - 4} More`}
                  </span>
                  <svg
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""
                      }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              )}

              <Link
                href="/achievements"
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#2C465E] transition-colors hover:text-[#18181B]"
              >
                <span>{isId ? "Lihat Semua 20 Sertifikat" : "View All 20 Certificates"}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
