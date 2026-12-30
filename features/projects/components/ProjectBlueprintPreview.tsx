import React from "react"
import Image from "next/image"
import { ProjectData, SubSheetData } from "../data"

interface HeroPreviewProps {
  project: ProjectData
}

/**
 * Komponen HeroProjectPreview
 * Merender gambar editorial showcase beresolusi tinggi (jika `coverImage` tersedia)
 * atau visualisasi UI & Arsitektur Sistem bespoke dengan palet kertas arsitektur.
 */
export const HeroProjectPreview: React.FC<HeroPreviewProps> = ({ project }) => {
  if (project.coverImage) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F5F4F0]">
        <Image
          src={project.coverImage}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 60vw, 760px"
          className="object-cover"
        />
      </div>
    )
  }

  switch (project.previewTheme) {
    case "sipasi-pdam":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          {/* Browser Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider text-[#71717A] sm:text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3B5B78]" />
              <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
              <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
              <span className="ml-2 font-medium text-[#18181B]">
                sipasi.pdam-surakarta.id/dashboard
              </span>
            </div>
            <span className="rounded border border-[#3B5B78]/30 bg-[#3B5B78]/15 px-2 py-0.5 text-[8.5px] font-semibold text-[#2C465E]">
              NEXT.JS 16 · PRISMA · POSTGRESQL
            </span>
          </div>

          {/* Main Dashboard Grid */}
          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Left: Disposition Table & Multi-Role Workflow */}
            <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#E2E0DA] bg-white/90 p-3 shadow-xs sm:col-span-8 sm:p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-[8.5px] tracking-[0.16em] uppercase text-[#2C465E]">
                    PDAM TIRTA MAKMUR SURAKARTA
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#18181B] sm:text-base">
                    Multi-Role Correspondence &amp; Disposition
                  </div>
                </div>
                <span className="border border-[#3B5B78]/35 bg-[#3B5B78]/10 px-2 py-0.5 font-mono text-[8.5px] font-medium text-[#2C465E]">
                  ROLE: SEKRETARIAT / ADMIN
                </span>
              </div>

              {/* Disposition Rows */}
              <div className="mt-3 space-y-1.5 font-mono text-[9.5px]">
                <div className="flex items-center justify-between rounded-lg border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="font-medium text-[#18181B]">
                    #SRT-0412 · Disposisi Direksi Utama
                  </span>
                  <span className="font-semibold text-[#2C465E]">● QR SIGNED</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="text-[#18181B]/85">
                    #SRT-0413 · Permohonan Teknis Distribusi
                  </span>
                  <span className="text-[#71717A]">→ KABAG TEKNIK</span>
                </div>
                <div className="hidden items-center justify-between rounded-lg border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5 sm:flex">
                  <span className="text-[#18181B]/85">
                    #SRT-0414 · Laporan Audit Internal Bulanan
                  </span>
                  <span className="font-semibold text-emerald-700">✓ ARCHIVED</span>
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#E2E0DA] pt-2.5 font-mono text-[9px]">
                <div>
                  <div className="text-[#71717A]">WORKFLOW</div>
                  <div className="font-medium text-[#18181B]">100% Paperless</div>
                </div>
                <div>
                  <div className="text-[#71717A]">ORM ENGINE</div>
                  <div className="font-medium text-[#18181B]">Prisma + PG</div>
                </div>
                <div>
                  <div className="text-[#71717A]">SECURITY</div>
                  <div className="font-semibold text-[#2C465E]">Audit Logged</div>
                </div>
              </div>
            </div>

            {/* Right: Dynamic QR Digital Signature PDF Card */}
            <div className="col-span-12 hidden flex-col justify-between rounded-xl border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 text-[#18181B] shadow-xs sm:col-span-4 sm:flex">
              <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-1.5 font-mono text-[8.5px] uppercase">
                <span className="font-semibold text-[#18181B]">PDF QR STAMP</span>
                <span className="font-semibold text-[#2C465E]">VERIFIED</span>
              </div>

              {/* Simulated QR Matrix */}
              <div className="my-2 flex flex-col items-center justify-center">
                <div className="grid h-16 w-16 grid-cols-5 gap-1 border border-[#18181B] bg-white p-1.5 shadow-xs">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <span
                      key={i}
                      className={
                        [0, 1, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 21, 23, 24].includes(
                          i
                        )
                          ? "bg-[#18181B]"
                          : "bg-[#F5F4F0]"
                      }
                    />
                  ))}
                </div>
                <div className="mt-2 font-mono text-[8.5px] tracking-wider text-[#71717A]">
                  SHA256 // E-SIGN PDAM
                </div>
              </div>

              <div className="border-t border-[#E2E0DA] pt-1.5 font-mono text-[8px] text-[#71717A]">
                Embedded directly into official PDF disposition sheets.
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>INTERNSHIP BUILD · APR – MEI 2026</span>
            <span>MULTI-ROLE RBAC · QR SIGNATURE</span>
          </div>
        </div>
      )

    case "nusa-terminal":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#3B5B78] px-1.5 py-0.5 font-bold text-white">
                NUSA//TERMINAL
              </span>
              <span className="text-[#71717A]">
                IDX RETAIL BLOOMBERG · FASTAPI + RAG
              </span>
            </div>
            <span className="font-semibold text-[#2C465E]">IHSG 7,482.10 (+1.18%)</span>
          </div>

          {/* Main Content: Market Chart + IndoBERT & Gemini RAG */}
          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Left: Candlestick / Signal Feed */}
            <div className="col-span-12 flex flex-col justify-between rounded border border-[#E2E0DA] bg-white/90 p-3 shadow-xs sm:col-span-7 sm:p-4">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-semibold text-[#2C465E]">
                  REAL-TIME YFINANCE STREAM &amp; SIGNALS
                </span>
                <span className="font-semibold text-emerald-700">● FASTAPI LIVE</span>
              </div>

              {/* SVG Market Trend Curve */}
              <div className="my-2">
                <svg viewBox="0 0 260 70" className="h-16 w-full overflow-visible">
                  <path
                    d="M 0 58 L 35 48 L 70 52 L 105 34 L 140 38 L 175 22 L 215 26 L 260 8"
                    fill="none"
                    stroke="#2C465E"
                    strokeWidth="2"
                  />
                  <path
                    d="M 0 58 L 35 48 L 70 52 L 105 34 L 140 38 L 175 22 L 215 26 L 260 8 L 260 68 L 0 68 Z"
                    fill="#3B5B78"
                    fillOpacity="0.15"
                  />
                </svg>
              </div>

              {/* IndoBERT Sentiment Badges */}
              <div className="space-y-1 font-mono text-[9px]">
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1">
                  <span>INDOBERT // BBCA.JK News Flow</span>
                  <span className="font-semibold text-emerald-700">BULLISH (0.94)</span>
                </div>
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1">
                  <span>INDOBERT // BMRI.JK Macro Report</span>
                  <span className="font-semibold text-[#2C465E]">ACCUMULATE (0.87)</span>
                </div>
              </div>
            </div>

            {/* Right: ChromaDB + Gemini 1.5 Flash RAG Assistant */}
            <div className="col-span-12 hidden flex-col justify-between rounded border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 shadow-xs sm:col-span-5 sm:flex">
              <div className="font-mono text-[8.5px] font-semibold tracking-widest uppercase text-[#2C465E]">
                GEMINI 1.5 FLASH · CHROMADB RAG
              </div>
              <div className="my-2 rounded border border-[#E2E0DA] bg-white p-2.5 font-mono text-[9px] leading-relaxed text-[#18181B]">
                <div className="font-semibold text-[#2C465E]">&gt; Query: Banking Q3 Sentiment?</div>
                <p className="mt-1 text-[8.5px] text-[#52525B]">
                  Retrieved 14 IDX filings via ChromaDB. IndoBERT classifies
                  82% positive credit growth momentum.
                </p>
              </div>
              <div className="flex items-center justify-between font-mono text-[8px] text-[#71717A]">
                <span>VECTOR TOP-K: 5</span>
                <span>HACKATHON X DIGDAYA</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>PYTHON · FASTAPI · CHROMADB · INDOBERT</span>
            <span>FEB – SEP 2026</span>
          </div>
        </div>
      )

    case "fed-healthcare":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider">
            <span className="font-semibold text-[#2C465E]">
              FEDERATED LEARNING + ETHEREUM SMART CONTRACT (SKRIPSI)
            </span>
            <span className="rounded border border-[#E2E0DA] bg-white/70 px-2 py-0.5 text-[8.5px] font-medium text-[#18181B]">
              OPACUS DP · SHAP XAI
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Left: Federated Hospital Nodes -> Global Aggregator */}
            <div className="col-span-12 flex flex-col justify-between rounded border border-[#E2E0DA] bg-white/90 p-3 shadow-xs sm:col-span-7 sm:p-4">
              <div className="font-mono text-[9px] font-semibold uppercase text-[#2C465E]">
                PRIVACY-PRESERVING DIABETES DETECTION (PYTORCH FEDAVG)
              </div>

              <div className="my-2.5 grid grid-cols-3 gap-2 font-mono text-[8.5px]">
                <div className="rounded border border-[#E2E0DA]/70 bg-[#FAF9F6] p-2 text-center">
                  <div className="font-semibold text-[#2C465E]">HOSPITAL #01</div>
                  <div className="mt-0.5 text-[#71717A]">Local PyTorch</div>
                  <div className="mt-1 text-[8px] font-semibold text-emerald-700">
                    ΔW Encrypted
                  </div>
                </div>
                <div className="rounded border border-[#E2E0DA]/70 bg-[#FAF9F6] p-2 text-center">
                  <div className="font-semibold text-[#2C465E]">HOSPITAL #02</div>
                  <div className="mt-0.5 text-[#71717A]">Local PyTorch</div>
                  <div className="mt-1 text-[8px] font-semibold text-emerald-700">
                    ΔW Encrypted
                  </div>
                </div>
                <div className="rounded border border-[#E2E0DA]/70 bg-[#FAF9F6] p-2 text-center">
                  <div className="font-semibold text-[#2C465E]">HOSPITAL #03</div>
                  <div className="mt-0.5 text-[#71717A]">Local PyTorch</div>
                  <div className="mt-1 text-[8px] font-semibold text-emerald-700">
                    ΔW Encrypted
                  </div>
                </div>
              </div>

              <div className="rounded border border-[#3B5B78]/30 bg-[#FFFFFF] px-3 py-2 font-mono text-[9px]">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[#18181B]">FASTAPI GLOBAL AGGREGATOR (FedAvg)</span>
                  <span className="font-semibold text-[#2C465E]">RAW DATA EXPOSED: 0%</span>
                </div>
              </div>
            </div>

            {/* Right: Solidity KTP Hash + SHAP Explainable AI */}
            <div className="col-span-12 hidden flex-col justify-between rounded border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 shadow-xs sm:col-span-5 sm:flex">
              <div>
                <div className="font-mono text-[8.5px] font-semibold tracking-wider uppercase text-[#2C465E]">
                  SOLIDITY KTP IDENTITY &amp; SHAP XAI
                </div>
                <div className="mt-1 font-mono text-[8.5px] text-[#71717A]">
                  Contract: 0x7F3C...91A4 (Web3.py)
                </div>
              </div>

              {/* SHAP Feature Attribution Bars */}
              <div className="my-2 space-y-1.5 font-mono text-[8.5px]">
                <div>
                  <div className="flex justify-between">
                    <span>Glucose (SHAP +0.42)</span>
                    <span className="font-semibold text-[#2C465E]">High</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full bg-[#E2E0DA]/50">
                    <div className="h-full w-[86%] bg-[#2C465E]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>BMI Index (SHAP +0.28)</span>
                    <span className="text-[#52525B]">Moderate</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full bg-[#E2E0DA]/50">
                    <div className="h-full w-[64%] bg-[#18181B]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>HbA1c Level (SHAP +0.35)</span>
                    <span className="font-semibold text-[#2C465E]">High</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full bg-[#E2E0DA]/50">
                    <div className="h-full w-[76%] bg-[#2C465E]" />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E0DA] pt-1.5 font-mono text-[8px] text-[#71717A]">
                Clinically interpretable AI via Captum &amp; SHAP.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>PYTORCH · FASTAPI · SOLIDITY · NEXT.JS</span>
            <span>UNDERGRADUATE THESIS // UMS</span>
          </div>
        </div>
      )

    case "synexa-stroke":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider">
            <span className="font-semibold text-[#2C465E]">
              SYNEXA APPS // STROKE MANAGEMENT &amp; REHAB SYSTEM
            </span>
            <span className="text-[#71717A]">MTE MALAYSIA &amp; UGM COMPETITION</span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Mobile Rehab App Mockup */}
            <div className="col-span-12 flex flex-col justify-between rounded border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 shadow-xs sm:col-span-5">
              <div className="flex items-center justify-between font-mono text-[8.5px]">
                <span className="font-semibold text-[#2C465E]">
                  FLUTTER MOBILE CLIENT
                </span>
                <span className="text-[#71717A]">CLEAN ARCH</span>
              </div>

              <div className="my-2 rounded border border-[#E2E0DA] bg-white p-2.5">
                <div className="font-mono text-[8.5px] uppercase text-[#71717A]">
                  DAILY MOTOR THERAPY
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#18181B]">
                  Upper-Limb Flexion #04
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E0DA]/50">
                  <div className="h-full w-[84%] bg-[#2C465E]" />
                </div>
                <div className="mt-1 flex justify-between font-mono text-[8.5px] text-[#71717A]">
                  <span>Progress: 84%</span>
                  <span className="text-[#2C465E]">Caregiver Synced</span>
                </div>
              </div>

              <div className="font-mono text-[8px] text-[#71717A]">
                Accessible UI for stroke survivors &amp; caregivers.
              </div>
            </div>

            {/* NestJS Backend API & Telemetry */}
            <div className="col-span-12 hidden flex-col justify-between rounded border border-[#E2E0DA] bg-white/90 p-3.5 shadow-xs sm:col-span-7 sm:flex">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-semibold text-[#2C465E]">
                  NESTJS + TYPESCRIPT BACKEND SERVICE
                </span>
                <span className="font-semibold text-emerald-700">● LOW-LATENCY SYNC</span>
              </div>

              <div className="my-2 space-y-1.5 font-mono text-[9px]">
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="font-medium">POST /api/v1/rehab/telemetry</span>
                  <span className="font-semibold text-emerald-700">201 CREATED (18ms)</span>
                </div>
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="font-medium">FCM // Caregiver Milestone Dispatch</span>
                  <span className="font-semibold text-[#2C465E]">DELIVERED</span>
                </div>
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="font-medium">GET /api/v1/patient/schedule</span>
                  <span className="text-[#71717A]">SYNCED</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] text-[#71717A]">
                <span>DART (FRONTEND) · TYPESCRIPT (BACKEND)</span>
                <span>SUPABASE + FCM</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>FLUTTER · DART · NESTJS · TYPESCRIPT</span>
            <span>HEALTHCARE TELEMETRY</span>
          </div>
        </div>
      )

    case "seger-exergame":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider">
            <span className="font-semibold text-[#2C465E]">
              SEGER // GAMIFIED MOTION-DETECTION EXERGAME
            </span>
            <span className="text-[#71717A]">SAMSUNG INNOVATION</span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Left: Camera Pose Skeleton Detection Viewport */}
            <div className="col-span-12 flex flex-col justify-between rounded border border-[#E2E0DA] bg-white/90 p-3.5 shadow-xs sm:col-span-7">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-semibold text-emerald-700">
                  ● CAMERA STREAM ACTIVE (ANDROID / iOS)
                </span>
                <span className="font-semibold text-[#2C465E]">REAL-TIME POSE</span>
              </div>

              {/* Stylized Motion Detection Frame */}
              <div className="my-2 flex items-center justify-around rounded border border-dashed border-[#E2E0DA] bg-[#FAF9F6] py-3">
                <svg viewBox="0 0 100 70" className="h-16 w-24">
                  {/* Pose Skeleton Lines */}
                  <circle cx="50" cy="14" r="5" fill="#2C465E" />
                  <line
                    x1="50"
                    y1="19"
                    x2="50"
                    y2="42"
                    stroke="#18181B"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="25"
                    x2="28"
                    y2="14"
                    stroke="#2C465E"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="25"
                    x2="72"
                    y2="14"
                    stroke="#2C465E"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="42"
                    x2="34"
                    y2="64"
                    stroke="#18181B"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="42"
                    x2="66"
                    y2="64"
                    stroke="#18181B"
                    strokeWidth="2"
                  />
                </svg>
                <div className="space-y-1 font-mono text-[9px]">
                  <div className="font-semibold text-[#2C465E]">QUEST: STAR JUMPS</div>
                  <div className="text-base font-bold text-[#18181B]">
                    REP COUNTER: 18 / 20
                  </div>
                  <div className="text-[8px] font-semibold text-emerald-700">
                    MOTION CONFIDENCE: 96.4%
                  </div>
                </div>
              </div>

              <div className="font-mono text-[8.5px] text-[#71717A]">
                Hardware camera lifecycle &amp; permission guard verified.
              </div>
            </div>

            {/* Right: Gamification & Widget Testing */}
            <div className="col-span-12 hidden flex-col justify-between rounded border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 shadow-xs sm:col-span-5 sm:flex">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#2C465E]">
                GAMIFICATION &amp; QA ENGINE
              </div>
              <div className="space-y-2 font-mono text-[9px]">
                <div className="rounded border border-[#E2E0DA] bg-white p-2">
                  <div className="text-[8px] text-[#71717A]">DAILY STREAK</div>
                  <div className="font-semibold text-[#18181B]">★ 7-Day Active Kid Badge</div>
                </div>
                <div className="rounded border border-[#E2E0DA] bg-white p-2">
                  <div className="text-[8px] text-[#71717A]">TEST SUITE</div>
                  <div className="font-semibold text-[#18181B]">Flutter Widget Tests Pass</div>
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">
                Encouraging pediatric physical activity through active play.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>FLUTTER · DART · ANDROID/iOS CAMERA APIS</span>
            <span>SAMSUNG INNOVATION</span>
          </div>
        </div>
      )

    case "physio-iot":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F7F6F2] p-4 text-[#18181B] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#18181B]/12 pb-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span className="font-semibold text-[#3B5B78]">ESP32-STROKE-01 // LIVE VITALS</span>
            <span className="rounded bg-[#2F7D57]/12 px-2 py-0.5 font-semibold text-[#2F7D57]">● 20 PTS / SESSION</span>
          </div>
          <div className="my-auto grid grid-cols-12 gap-3 py-2">
            <div className="col-span-12 flex flex-col justify-between rounded-lg border border-[#18181B]/12 bg-white p-3 sm:col-span-7">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#3B5B78]">
                REAL-TIME CLINICAL TELEMETRY (RECHARTS)
              </div>
              <div className="my-2 grid grid-cols-3 gap-2 font-mono">
                <div className="rounded border border-[#18181B]/10 bg-[#F7F6F2] p-2">
                  <div className="text-[7.5px] text-[#71717A]">HEART RATE</div>
                  <div className="mt-0.5 text-sm font-bold text-[#18181B]">78 BPM</div>
                </div>
                <div className="rounded border border-[#18181B]/10 bg-[#F7F6F2] p-2">
                  <div className="text-[7.5px] text-[#71717A]">SPO2</div>
                  <div className="mt-0.5 text-sm font-bold text-[#2F7D57]">98%</div>
                </div>
                <div className="rounded border border-[#18181B]/10 bg-[#F7F6F2] p-2">
                  <div className="text-[7.5px] text-[#71717A]">TEMP</div>
                  <div className="mt-0.5 text-sm font-bold text-[#3B5B78]">36.6°C</div>
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">
                POST /api/measurements → Express API → Supabase
              </div>
            </div>
            <div className="col-span-12 hidden flex-col justify-between rounded-lg border border-[#18181B]/12 bg-[#18181B] p-3 text-white sm:col-span-5 sm:flex">
              <div className="font-mono text-[8px] uppercase text-[#93C5FD]">ESP32 WI-FI NODE</div>
              <div className="my-2 space-y-1 font-mono text-[8.5px] text-white/80">
                <div>DEVICE: ESP32-STROKE-01</div>
                <div>SESSION: SES-001 (14/20)</div>
                <div className="text-[#6EE7B7]">HEARTBEAT: 200 OK</div>
              </div>
              <div className="font-mono text-[7.5px] text-white/50">Next.js 16 + Supabase</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#18181B]/12 pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>NEXT.JS 16 · EXPRESS · SUPABASE · ESP32</span>
            <span>CLINICAL IOT</span>
          </div>
        </div>
      )

    case "silancer-web3":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F7F6F2] p-4 text-[#18181B] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#18181B]/12 pb-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span className="font-semibold text-[#3B5B78]">SILANCER // AI AUDITOR + ESCROW</span>
            <span className="rounded bg-[#18181B] px-2 py-0.5 font-semibold text-white">FOUNDRY WEB3</span>
          </div>
          <div className="my-auto grid grid-cols-12 gap-3 py-2">
            <div className="col-span-12 flex flex-col justify-between rounded-lg border border-[#18181B]/12 bg-white p-3 sm:col-span-7">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#3B5B78]">
                POST /API/AUDIT-TASK (GEMINI AGENT)
              </div>
              <div className="my-2 space-y-1.5 font-mono text-[8.5px]">
                <div className="flex justify-between rounded bg-[#F7F6F2] px-2 py-1">
                  <span>Quality Score</span>
                  <span className="font-bold text-[#2F7D57]">92 / 100 (APPROVE)</span>
                </div>
                <div className="flex justify-between rounded bg-[#F7F6F2] px-2 py-1">
                  <span>Escrow Action</span>
                  <span className="font-bold text-[#3B5B78]">releaseFunds()</span>
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">Zero-ghosting instant payout on-chain.</div>
            </div>
            <div className="col-span-12 hidden flex-col justify-between rounded-lg border border-[#18181B]/12 bg-[#ECEBE6] p-3 sm:col-span-5 sm:flex">
              <div className="font-mono text-[8px] font-semibold uppercase text-[#52525B]">4-REPO STACK</div>
              <div className="my-2 space-y-1 font-mono text-[8.5px] text-[#18181B]">
                <div>1. Flutter App</div>
                <div>2. ElysiaJS (Bun)</div>
                <div>3. FastAPI + Gemini</div>
                <div>4. Solidity Foundry</div>
              </div>
              <div className="font-mono text-[7.5px] text-[#71717A]">Web2.5 Micro-Gig</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#18181B]/12 pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>FLUTTER · ELYSIAJS · GEMINI · SOLIDITY</span>
            <span>WEB3 &amp; AI AGENT</span>
          </div>
        </div>
      )

    case "kotakfoto":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F7F6F2] p-4 text-[#18181B] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#18181B]/12 pb-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span className="font-semibold text-[#3B5B78]">KOTAKFOTO // ONLINE STUDIO</span>
            <span className="rounded bg-[#2F7D57]/12 px-2 py-0.5 font-semibold text-[#2F7D57]">WEBRTC + SOCKET.IO</span>
          </div>
          <div className="my-auto grid grid-cols-12 gap-3 py-2">
            <div className="col-span-12 flex flex-col justify-between rounded-lg border border-[#18181B]/12 bg-white p-3 sm:col-span-7">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#3B5B78]">
                BOOTH BARENG (MULTIPLAYER ROOM)
              </div>
              <div className="my-2 grid grid-cols-2 gap-2 font-mono text-[8.5px]">
                <div className="rounded border border-[#18181B]/10 bg-[#ECEBE6] p-2 text-center">6 Layouts · 19 Frames</div>
                <div className="rounded border border-[#18181B]/10 bg-[#ECEBE6] p-2 text-center">HD PNG + GIF + QR</div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">3D Velvet Curtain · Printer Sound FX · 100% Free</div>
            </div>
            <div className="col-span-12 hidden flex-col justify-between rounded-lg border border-[#18181B]/12 bg-[#18181B] p-3 text-white sm:col-span-5 sm:flex">
              <div className="font-mono text-[8px] uppercase text-[#93C5FD]">SYNC ROOM #K8F2A9</div>
              <div className="my-2 font-mono text-[8.5px] text-white/80">2 Peers Connected · Sync Shutter Ready</div>
              <div className="font-mono text-[7.5px] text-white/50">React 19 · Vite · Express</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#18181B]/12 pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>REACT 19 · SOCKET.IO · WEBRTC · GIFENC</span>
            <span>REAL-TIME STUDIO</span>
          </div>
        </div>
      )

    case "smartwealth-ai":
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#F7F6F2] p-4 text-[#18181B] sm:p-5">
          <div className="flex items-center justify-between border-b border-[#18181B]/12 pb-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span className="font-semibold text-[#3B5B78]">SMARTWEALTH AI &amp; ANN INSIGHT</span>
            <span className="rounded bg-[#3B5B78]/12 px-2 py-0.5 font-semibold text-[#3B5B78]">LARAVEL + RUST</span>
          </div>
          <div className="my-auto grid grid-cols-12 gap-3 py-2">
            <div className="col-span-12 flex flex-col justify-between rounded-lg border border-[#18181B]/12 bg-white p-3 sm:col-span-7">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#3B5B78]">
                GMAIL RECEIPT SYNC &amp; LLM BATCHING
              </div>
              <div className="my-2 space-y-1 font-mono text-[8.5px]">
                <div className="flex justify-between rounded bg-[#F7F6F2] px-2 py-1">
                  <span>Structured JSON Output</span>
                  <span className="font-bold text-[#2F7D57]">-70% Token Cost</span>
                </div>
                <div className="flex justify-between rounded bg-[#F7F6F2] px-2 py-1">
                  <span>Privacy</span>
                  <span className="font-bold text-[#3B5B78]">AES-256 E2EE</span>
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">Predictive cashflow &amp; proactive budget alerts.</div>
            </div>
            <div className="col-span-12 hidden flex-col justify-between rounded-lg border border-[#18181B]/12 bg-[#ECEBE6] p-3 sm:col-span-5 sm:flex">
              <div className="font-mono text-[8px] font-semibold uppercase text-[#52525B]">ANN INSIGHT</div>
              <div className="my-2 font-mono text-[8.5px] text-[#18181B]">
                Next.js + Laravel Core + Rust Axum Workers + Redis
              </div>
              <div className="font-mono text-[7.5px] text-[#71717A]">Evidence-Backed SaaS</div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#18181B]/12 pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>NEXT.JS · LARAVEL · RUST AXUM · LLMS</span>
            <span>AI ARCHITECTURE</span>
          </div>
        </div>
      )

    case "girantra-ai":
    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2.5 font-mono text-[9px] tracking-wider">
            <span className="font-semibold text-[#2C465E]">
              GIRANTRA AGRI-AI &amp; MONEY TRACKER ECOSYSTEM
            </span>
            <span className="text-[#71717A]">GEMINI 2.0 FLASH · SUPABASE</span>
          </div>

          <div className="my-auto grid grid-cols-12 gap-3 py-3 sm:gap-4">
            {/* Left: Girantra AI Marketplace */}
            <div className="col-span-12 flex flex-col justify-between rounded border border-[#E2E0DA] bg-white/90 p-3.5 shadow-xs sm:col-span-7">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-semibold text-[#2C465E]">
                  GIRANTRA // AI AGRICULTURAL MARKETPLACE
                </span>
                <span className="text-[#71717A]">FLUTTER + GEMINI 2.0</span>
              </div>

              <div className="my-2 space-y-1.5 font-mono text-[9px]">
                <div className="rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] p-2.5">
                  <div className="font-semibold text-[#2C465E]">
                    ✦ Gemini 2.0 Smart Crop Recommendation
                  </div>
                  <div className="mt-1 text-[8.5px] text-[#52525B]">
                    Matched Central Java Arabica &amp; Shallot harvest lots with
                    3 verified regional off-takers via Supabase Realtime.
                  </div>
                </div>
                <div className="flex items-center justify-between rounded border border-[#E2E0DA]/60 bg-[#FAF9F6] px-2.5 py-1.5">
                  <span className="font-medium">Direct Farmer-to-Buyer Escrow</span>
                  <span className="font-semibold text-emerald-700">● SUPABASE SYNC</span>
                </div>
              </div>

              <div className="font-mono text-[8.5px] text-[#71717A]">
                UI/UX &amp; Applied AI Competition Solution.
              </div>
            </div>

            {/* Right: Cross-Platform Money Tracker */}
            <div className="col-span-12 hidden flex-col justify-between rounded border border-[#E2E0DA] bg-[#FFFFFF] p-3.5 shadow-xs sm:col-span-5 sm:flex">
              <div className="font-mono text-[8.5px] font-semibold uppercase text-[#2C465E]">
                MONEY TRACKER (NEXT.JS + FLUTTER)
              </div>
              <div className="my-2 rounded border border-[#E2E0DA] bg-white p-2.5 font-mono text-[9px]">
                <div className="text-[8px] text-[#71717A]">
                  UNIFIED SUPABASE LEDGER
                </div>
                <div className="mt-1 text-xs font-bold text-[#18181B]">
                  Web &amp; Mobile Cashflow Sync
                </div>
                <div className="mt-2 flex justify-between font-semibold text-[8.5px] text-[#2C465E]">
                  <span>Next.js Dashboard</span>
                  <span>⇄</span>
                  <span>Flutter Wallet</span>
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">
                Shared PostgreSQL schema with Row-Level Security.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>FLUTTER · NEXT.JS · GEMINI 2.0 FLASH · SUPABASE</span>
            <span>FULL-STACK &amp; APPLIED AI</span>
          </div>
        </div>
      )

    case "mindguard-ai":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#F5F4F0] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          {/* Browser Frame Top Bar */}
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2 font-mono text-[9px] tracking-wider text-[#71717A] sm:text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3B5B78]" />
              <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
              <span className="h-2 w-2 rounded-full bg-[#E2E0DA]" />
              <span className="ml-2 font-medium text-[#18181B]">
                chrome-extension://mindguard/sidepanel
              </span>
            </div>
            <span className="rounded border border-[#3B5B78]/30 bg-[#3B5B78]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#2C465E]">
              MV3 · REACT 19 · GEMINI
            </span>
          </div>

          {/* Main Browser + Obsidian Side Panel */}
          <div className="my-auto grid grid-cols-12 gap-3 py-2.5 sm:gap-4">
            {/* Left: Annotated Article Preview */}
            <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#E2E0DA] bg-white p-3.5 shadow-xs sm:col-span-7 sm:p-4">
              <div>
                <div className="font-mono text-[8.5px] tracking-[0.16em] uppercase text-[#71717A]">
                  LIVE PAGE SCAN · CONTENT SCRIPT
                </div>
                <div className="mt-1 font-serif text-sm font-semibold leading-snug text-[#18181B] sm:text-base">
                  Breaking Policy Changes Spark Debate Across Regions
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-[#52525B] sm:text-[11px]">
                  Critics warn that{" "}
                  <span className="rounded bg-amber-100 px-1 py-0.5 font-medium text-amber-900">
                    everyone must act immediately before it is too late
                  </span>{" "}
                  as the debate intensifies. Analysts note the claim relies on{" "}
                  <span className="rounded bg-[#3B5B78]/15 px-1 py-0.5 font-medium text-[#1E3A5F]">
                    either total rejection or silent compliance
                  </span>{" "}
                  without citing primary data.
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E2E0DA] pt-2.5 font-mono text-[8.5px]">
                <span className="rounded bg-amber-50 px-2 py-0.5 font-semibold text-amber-800 border border-amber-200">
                  ● Fear Appeal
                </span>
                <span className="rounded bg-[#3B5B78]/10 px-2 py-0.5 font-semibold text-[#2C465E] border border-[#3B5B78]/25">
                  ● False Dichotomy
                </span>
              </div>
            </div>

            {/* Right: Matte Obsidian MindGuard Extension Side Panel */}
            <div className="col-span-12 hidden flex-col justify-between rounded-xl border border-[#18181B] bg-[#111113] p-3.5 text-[#FAF9F6] shadow-md sm:col-span-5 sm:flex">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[9px] tracking-[0.14em] uppercase">
                <span className="font-semibold text-white">MindGuard</span>
                <span className="rounded-full bg-[#93C5FD]/15 px-2 py-0.5 text-[8px] font-semibold text-[#93C5FD]">
                  CACHED
                </span>
              </div>

              <div className="my-2 flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-4 border-[#3B5B78] bg-[#1A1A1E] font-mono">
                  <span className="text-base font-bold leading-none text-white">72</span>
                  <span className="text-[7px] text-white/60">/100</span>
                </div>
                <div className="min-w-0">
                  <div className="text-[10.5px] font-semibold text-white">
                    Moderate Risk
                  </div>
                  <div className="mt-0.5 text-[9px] leading-snug text-white/65">
                    2 emotional framing patterns flagged with critical-thinking prompts.
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-2 font-mono text-[8.5px]">
                <div className="flex items-center justify-between rounded-md bg-white/[0.05] px-2 py-1">
                  <span className="text-white/80">Urgency Cue</span>
                  <span className="font-semibold text-amber-300">HIGH</span>
                </div>
                <div className="flex items-center justify-between rounded-md bg-white/[0.05] px-2 py-1">
                  <span className="text-white/80">Evidence Grounding</span>
                  <span className="font-semibold text-[#93C5FD]">LOW</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>UNESCO YOUTH HACKATHON 2026</span>
            <span>FASTAPI · PYDANTIC · SHA-256 CACHE</span>
          </div>
        </div>
      )

    case "apila-law":
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-3.5 text-[#18181B] sm:p-5 md:p-6">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-2 font-mono text-[9px] tracking-wider text-[#71717A] sm:text-[10px]">
            <div className="flex items-center gap-2">
              <span className="rounded bg-[#111113] px-1.5 py-0.5 text-[8.5px] font-bold text-white">
                APILA
              </span>
              <span className="font-medium text-[#18181B]">
                Indonesian Legal Literacy Assistant
              </span>
            </div>
            <span className="rounded border border-emerald-600/30 bg-emerald-50 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-800">
              MERIT · ASEAN 2026
            </span>
          </div>

          {/* Split Layout: Corpus Sidebar + RAG Chat Response */}
          <div className="my-auto grid grid-cols-12 gap-3 py-2.5 sm:gap-4">
            {/* Left: Dual Statute Sources */}
            <div className="col-span-12 hidden flex-col justify-between rounded-xl border border-[#E2E0DA] bg-[#F5F4F0] p-3 sm:col-span-4 sm:flex">
              <div className="font-mono text-[8.5px] font-semibold tracking-[0.14em] uppercase text-[#2C465E]">
                PARALLEL RAG SOURCES
              </div>
              <div className="my-2 space-y-1.5 font-mono text-[8.5px]">
                <div className="rounded-lg border border-[#E2E0DA] bg-white px-2.5 py-1.5 font-medium text-[#18181B]">
                  UUD 1945 · KUHP
                </div>
                <div className="rounded-lg border border-[#E2E0DA] bg-white px-2.5 py-1.5 font-medium text-[#18181B]">
                  UU Cipta Kerja 2023
                </div>
                <div className="rounded-lg border border-[#E2E0DA] bg-white px-2.5 py-1.5 font-medium text-[#18181B]">
                  UU Perdata · Konsumen
                </div>
                <div className="rounded-lg border border-[#3B5B78]/30 bg-[#3B5B78]/10 px-2.5 py-1.5 font-semibold text-[#2C465E]">
                  + Live pasal.id API
                </div>
              </div>
              <div className="font-mono text-[8px] text-[#71717A]">
                BM25 + Semantic Vectors
              </div>
            </div>

            {/* Right: Citation-Grounded Legal Answer */}
            <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[#E2E0DA] bg-white p-3.5 shadow-xs sm:col-span-8 sm:p-4">
              <div className="rounded-lg border border-[#E2E0DA]/80 bg-[#F5F4F0] px-3 py-2 text-[10px] font-medium text-[#18181B]">
                &ldquo;Apa aturan jika pekerja diberhentikan tanpa pesangon?&rdquo;
              </div>

              <div className="mt-2.5 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[8.5px]">
                  <span className="rounded bg-[#111113] px-2 py-0.5 font-semibold text-white">
                    CITED
                  </span>
                  <span className="rounded border border-[#3B5B78]/30 bg-[#3B5B78]/10 px-2 py-0.5 font-semibold text-[#2C465E]">
                    UU Cipta Kerja · PP 35/2021
                  </span>
                  <span className="text-[#71717A]">DeepSeek V3.2 (t=0.1)</span>
                </div>
                <p className="text-[10px] leading-relaxed text-[#52525B] sm:text-[10.5px]">
                  Pengusaha wajib memberikan uang pesangon dan penghargaan masa kerja sesuai ketentuan PHK. Untuk langkah hukum lanjutan, hubungi LBH setempat.
                </p>
              </div>

              <div className="mt-2.5 border-t border-[#E2E0DA] pt-2 font-mono text-[8px] text-[#71717A]">
                Disclaimer: Informasi hukum awal — bukan opini hukum formal.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E2E0DA] pt-2 font-mono text-[8.5px] tracking-widest uppercase text-[#71717A]">
            <span>LARAVEL 12 · INERTIA REACT · FASTAPI</span>
            <span>10 LOCAL STATUTES + LIVE API</span>
          </div>
        </div>
      )
  }
}

interface SubSheetPreviewProps {
  sheet: SubSheetData
  projectTitle: string
}

/**
 * Komponen SubSheetModulePreview
 * Merender skema modul teknis di dalam 2 kartu portrait pendamping (PRJ-0X.A & PRJ-0X.B)
 * pada halaman detail `/projects/[slug]` dengan warna dasar arsitektur.
 */
export const SubSheetModulePreview: React.FC<SubSheetPreviewProps> = ({
  sheet,
  projectTitle,
}) => {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAF9F6] p-4 text-[#18181B] sm:p-6">
      {/* Header Modul */}
      <div className="flex items-center justify-between border-b border-[#E2E0DA] pb-3 font-mono text-[9px] tracking-[0.14em] uppercase">
        <span className="rounded bg-[#3B5B78] px-2 py-0.5 font-semibold text-white">
          {sheet.code}
        </span>
        <span className="truncate pl-2 font-semibold text-[#2C465E]">{projectTitle}</span>
      </div>

      {/* Tengah: Visualisasi Arsitektur Modul & Highlight Poin Teknis */}
      <div className="my-auto py-4">
        <div className="font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#2C465E]">
          TECHNICAL MODULE SPECIFICATION
        </div>
        <h3 className="mt-1.5 text-lg font-medium tracking-tight text-[#18181B] sm:text-xl">
          {sheet.label}
        </h3>

        {/* Daftar Komponen Inti di Dalam Modul */}
        <div className="mt-5 space-y-2.5">
          {sheet.highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded border border-[#E2E0DA] bg-white/90 px-3 py-2.5 font-mono text-[10px] text-[#18181B] shadow-xs"
            >
              <span className="font-semibold text-[#2C465E]">0{idx + 1}.</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Skema */}
      <div className="border-t border-[#E2E0DA] pt-3">
        <p className="font-mono text-[9.5px] leading-relaxed text-[#71717A]">
          {sheet.caption}
        </p>
      </div>
    </div>
  )
}
