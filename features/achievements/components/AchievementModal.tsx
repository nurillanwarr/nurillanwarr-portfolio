"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { useLocale } from "next-intl"
import {
  Award,
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import type { Achievement } from "../types"
import { formatAchievementDate, getAchievementDescription, getAchievementName } from "../translations"
import { CertificateVisual } from "./CertificateVisual"

interface AchievementModalProps {
  isOpen: boolean
  onClose: () => void
  achievement: Achievement | null
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen AchievementModal (Dual-Tone Obsidian Lightbox — Anwar.dev)
 * - Kiri: Panggung gelap #111113 agar sertifikat putih/krem tampil tajam layaknya galeri
 * - Kanan: Panel metadata bersih #FFFFFF dengan salin ID, tanggal, tag kompetensi, & verifikasi resmi
 */
export const AchievementModal: React.FC<AchievementModalProps> = ({
  isOpen,
  onClose,
  achievement,
}) => {
  const locale = useLocale()
  const isId = locale === "id"
  const [zoomScale, setZoomScale] = useState<number>(1)
  const [copiedId, setCopiedId] = useState<boolean>(false)
  const [imgError, setImgError] = useState<boolean>(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  const hasRealImage = Boolean(achievement?.image && !imgError)

  const handleCopyId = async () => {
    if (!achievement) return
    try {
      await navigator.clipboard.writeText(achievement.credential_id)
      setCopiedId(true)
      setTimeout(() => setCopiedId(false), 2000)
    } catch {
      // clipboard fallback
    }
  }

  return (
    <AnimatePresence>
      {isOpen && achievement && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#111113]/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Dual-Tone Obsidian + Crisp White Lightbox */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-achievement-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 flex h-full max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#FFFFFF]/12 bg-[#111113] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] md:flex-row"
          >
            {/* KIRI: Obsidian Gallery Stage */}
            <div className="relative flex min-h-[300px] flex-1 flex-col overflow-hidden bg-[#111113]">
              {/* Top Minimal Strip */}
              <div className="flex items-center justify-between border-b border-[#FFFFFF]/10 px-5 py-3.5 font-mono text-[10.5px] tracking-[0.16em] text-[#FAF9F6]/65 uppercase">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#93C5FD]/15 px-2.5 py-0.5 font-semibold text-[#93C5FD]">
                    {achievement.sheet_code}
                  </span>
                  <span>
                    {achievement.type === "award"
                      ? isId
                        ? "PENGHARGAAN"
                        : "COMPETITION AWARD"
                      : isId
                        ? "SERTIFIKASI"
                        : "VERIFIED CERTIFICATE"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isId ? "Tutup modal" : "Close modal"}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#FFFFFF]/15 text-[#FAF9F6]/70 transition-colors hover:border-[#FFFFFF]/40 hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF] md:hidden"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Zoomable Canvas */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto p-5 sm:p-8">
                <div
                  className="relative origin-center transition-transform duration-200 ease-out"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  {hasRealImage && achievement.image ? (
                    <Image
                      src={achievement.image}
                      alt={getAchievementName(achievement, isId)}
                      width={1200}
                      height={850}
                      onError={() => setImgError(true)}
                      className="max-h-[64vh] w-auto max-w-full rounded-xl border border-[#FFFFFF]/15 bg-white object-contain shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                    />
                  ) : (
                    <CertificateVisual
                      achievement={achievement}
                      className="max-h-[64vh] w-auto max-w-[820px] rounded-xl shadow-2xl"
                    />
                  )}
                </div>

                {/* Floating Dark Zoom Pill */}
                <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#FFFFFF]/15 bg-[#1B1B20]/95 px-2.5 py-1.5 text-[#FAF9F6] shadow-xl">
                  <button
                    type="button"
                    onClick={() => setZoomScale((prev) => Math.max(0.75, prev - 0.25))}
                    disabled={zoomScale <= 0.75}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#FFFFFF]/10 disabled:opacity-30"
                    aria-label={isId ? "Perkecil" : "Zoom out"}
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[46px] text-center font-mono text-[11px] font-semibold tabular-nums">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomScale((prev) => Math.min(2.25, prev + 0.25))}
                    disabled={zoomScale >= 2.25}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#FFFFFF]/10 disabled:opacity-30"
                    aria-label={isId ? "Perbesar" : "Zoom in"}
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  {zoomScale !== 1 && (
                    <button
                      type="button"
                      onClick={() => setZoomScale(1)}
                      className="ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-l border-[#FFFFFF]/12 pl-1 text-[#93C5FD] transition-colors hover:bg-[#FFFFFF]/10"
                      aria-label={isId ? "Atur ulang zoom" : "Reset zoom"}
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* KANAN: Crisp White Metadata Panel */}
            <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto bg-[#FFFFFF] p-6 text-[#18181B] md:w-[370px] lg:w-[400px]">
              <div className="space-y-5">
                {/* Close button desktop */}
                <div className="hidden items-center justify-between border-b border-[#18181B]/10 pb-3.5 md:flex">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#71717A] uppercase">
                    Anwar<span className="text-[#3B5B78]">.dev</span> · {isId ? "Kredensial" : "Credential"}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={isId ? "Tutup modal" : "Close modal"}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#18181B]/15 text-[#52525B] transition-colors hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FFFFFF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Issuer & Title */}
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
                    {achievement.type === "award" ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5 text-[#2F7D57]" />
                    )}
                    <span>{achievement.issuing_organization}</span>
                  </div>
                  <h3
                    id="modal-achievement-title"
                    className="mt-2 font-serif text-2xl font-medium leading-snug tracking-tight text-[#18181B]"
                  >
                    {getAchievementName(achievement, isId)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {getAchievementDescription(achievement, isId)}
                  </p>
                </div>

                {/* Credential ID */}
                <div className="border-t border-[#18181B]/10 pt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                    {isId ? "ID KREDENSIAL" : "CREDENTIAL ID"}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#18181B]/12 bg-[#F5F4F0] px-3.5 py-2.5 font-mono text-xs text-[#18181B]">
                    <span className="truncate">{achievement.credential_id}</span>
                    <button
                      type="button"
                      onClick={handleCopyId}
                      className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-semibold text-[#18181B] shadow-2xs transition-colors hover:bg-[#18181B] hover:text-[#FFFFFF]"
                    >
                      {copiedId ? (
                        <>
                          <Check className="h-3 w-3 text-[#2F7D57]" />
                          <span>{isId ? "Disalin" : "Copied"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>{isId ? "Salin" : "Copy"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4 border-t border-[#18181B]/10 pt-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                      {isId ? "TANGGAL TERBIT" : "ISSUE DATE"}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#18181B]">
                      {formatAchievementDate(achievement.issue_date, isId)}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                      {isId ? "MASA BERLAKU" : "EXPIRATION"}
                    </p>
                    <p className="mt-1 font-mono text-xs font-semibold text-[#18181B]">
                      {formatAchievementDate(achievement.expiration_date, isId)}
                    </p>
                  </div>
                  {achievement.duration_hours && (
                    <div className="col-span-2 border-t border-[#18181B]/10 pt-3">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                        {isId ? "DURASI PEMBELAJARAN" : "LEARNING HOURS"}
                      </p>
                      <p className="mt-1 font-mono text-xs font-semibold text-[#18181B]">
                        {achievement.duration_hours}{" "}
                        {isId ? "Jam Pelajaran Terverifikasi" : "Verified Study Hours"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Competency Tags */}
                <div className="border-t border-[#18181B]/10 pt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#71717A] uppercase">
                    {isId ? "KOMPETENSI" : "COMPETENCY TAGS"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {achievement.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-[#18181B]/12 bg-[#F5F4F0] px-3 py-1 font-mono text-[10.5px] text-[#52525B]"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official Verification CTA */}
              <div className="mt-6 border-t border-[#18181B]/10 pt-4">
                {achievement.credential_url ? (
                  <a
                    href={achievement.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111113] py-3 font-mono text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#3B5B78]"
                  >
                    <span>
                      {isId
                        ? "Verifikasi Resmi di Dicoding"
                        : "Verify Official Credential"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-[#18181B]/10 bg-[#F5F4F0] px-4 py-3 text-center font-mono text-[10.5px] text-[#52525B]">
                    {isId
                      ? "Sertifikat Asli Terverifikasi · Diterbitkan Resmi oleh Penyelenggara"
                      : "Verified Original Certificate · Issued by Organizing Authority"}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default AchievementModal
