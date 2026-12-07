"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import { useLocale } from "next-intl"
import { Award, Check, Copy, ExternalLink, ShieldCheck, X } from "lucide-react"
import type { Achievement } from "../types"
import { CertificateVisual } from "./CertificateVisual"

interface AchievementModalProps {
  isOpen: boolean
  onClose: () => void
  achievement: Achievement | null
}

/**
 * Komponen AchievementModal
 * Menampilkan pratinjau sertifikat asli dengan kontrol zoom (75%–250%),
 * salin ID kredensial, dan tautan verifikasi resmi Dicoding / institusi penerbit.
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

  if (!isOpen || !achievement) return null

  const hasRealImage = Boolean(achievement.image && !imgError)

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(achievement.credential_id)
      setCopiedId(true)
      setTimeout(() => setCopiedId(false), 2000)
    } catch {
      // clipboard fallback
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1C1C1A]/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Architectural Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-achievement-title"
        className="relative z-10 flex h-full max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-[#1C1C1A]/35 bg-[#FAF6F0] text-[#1C1C1A] shadow-2xl md:max-h-[86vh]"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#1C1C1A]/15 bg-[#F2ECE1] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="border border-[#1C1C1A] bg-[#FAF6F0] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#1C1C1A]">
              {achievement.sheet_code}
            </span>
            <h3
              id="modal-achievement-title"
              className="font-mono text-xs font-semibold tracking-[0.14em] text-[#1C1C1A] uppercase sm:text-sm"
            >
              {isId ? "Arsip Detail Kredensial" : "Credential Archive Detail"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isId ? "Tutup modal" : "Close modal"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1A]/20 text-[#55534E] transition-colors hover:bg-[#1C1C1A] hover:text-[#FAF6F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col overflow-y-auto md:flex-row md:overflow-hidden">
          {/* Left: High-Res Zoomable Certificate Viewer */}
          <div className="oda-mm-grid relative flex min-h-[300px] flex-1 items-center justify-center overflow-auto bg-[#EFE9DF] p-4 sm:p-6 md:p-8">
            <div
              className="relative origin-center transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoomScale})` }}
            >
              {hasRealImage && achievement.image ? (
                <Image
                  src={achievement.image}
                  alt={achievement.name}
                  width={1200}
                  height={850}
                  onError={() => setImgError(true)}
                  className="max-h-[64vh] w-auto max-w-full border border-[#1C1C1A]/25 bg-white object-contain shadow-xl"
                />
              ) : (
                <CertificateVisual
                  achievement={achievement}
                  className="max-h-[64vh] w-auto max-w-[820px] shadow-lg"
                />
              )}
            </div>

            {/* Floating Zoom Controls */}
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#1C1C1A]/25 bg-[#FAF6F0]/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.max(0.75, prev - 0.25))}
                disabled={zoomScale <= 0.75}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full font-mono text-sm font-bold text-[#1C1C1A] hover:bg-[#EBE3D7] disabled:opacity-30"
                aria-label="Zoom out"
              >
                −
              </button>
              <span className="min-w-[46px] text-center font-mono text-xs font-semibold tabular-nums text-[#1C1C1A]">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale((prev) => Math.min(2.25, prev + 0.25))}
                disabled={zoomScale >= 2.25}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full font-mono text-sm font-bold text-[#1C1C1A] hover:bg-[#EBE3D7] disabled:opacity-30"
                aria-label="Zoom in"
              >
                +
              </button>
            </div>
          </div>

          {/* Right: Structured Metadata Panel */}
          <div className="flex w-full shrink-0 flex-col justify-between overflow-y-auto border-t border-[#1C1C1A]/15 bg-[#FAF6F0] p-5 sm:p-6 md:w-[350px] md:border-t-0 md:border-l lg:w-[390px]">
            <div className="space-y-5">
              {/* Issuer & Title */}
              <div>
                <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#A3724B] uppercase">
                  {achievement.type === "award" ? (
                    <Award className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
                  )}
                  <span>{achievement.issuing_organization}</span>
                </div>
                <h4 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#1C1C1A]">
                  {achievement.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#55534E]">
                  {achievement.description}
                </p>
              </div>

              {/* Credential ID + Copy */}
              <div className="border-t border-[#1C1C1A]/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#736E65] uppercase">
                  {isId ? "ID KREDENSIAL" : "CREDENTIAL ID"}
                </p>
                <div className="mt-1.5 flex items-center justify-between border border-[#1C1C1A]/20 bg-[#F2ECE1] px-3 py-2 font-mono text-xs text-[#1C1C1A]">
                  <span className="truncate">{achievement.credential_id}</span>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[#1C1C1A]/20 bg-[#FAF6F0] px-2 py-0.5 text-[10px] font-semibold text-[#1C1C1A] transition-colors hover:bg-[#1C1C1A] hover:text-[#FAF6F0]"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3 w-3" />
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

              {/* Dates Grid */}
              <div className="grid grid-cols-2 gap-3 border-t border-[#1C1C1A]/10 pt-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#736E65] uppercase">
                    {isId ? "TANGGAL TERBIT" : "ISSUE DATE"}
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#1C1C1A]">
                    {achievement.issue_date}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#736E65] uppercase">
                    {isId ? "MASA BERLAKU" : "EXPIRATION"}
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#1C1C1A]">
                    {achievement.expiration_date ||
                      (isId ? "Seumur Hidup" : "No Expiration")}
                  </p>
                </div>
              </div>

              {/* Categories */}
              <div className="border-t border-[#1C1C1A]/10 pt-4">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#736E65] uppercase">
                  {isId ? "BIDANG KOMPETENSI" : "COMPETENCY TAGS"}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {achievement.categories.map((cat) => (
                    <span
                      key={cat}
                      className="border border-[#1C1C1A]/15 bg-[#F2ECE1] px-2.5 py-1 font-mono text-[10.5px] text-[#3D3A35]"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Official Verification CTA */}
            <div className="mt-6 border-t border-[#1C1C1A]/12 pt-4">
              {achievement.credential_url ? (
                <a
                  href={achievement.credential_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1C1A] py-3 font-mono text-xs font-semibold tracking-wider text-[#FAF6F0] uppercase transition-colors hover:bg-[#8C5E38]"
                >
                  <span>
                    {isId
                      ? "Verifikasi Resmi di Dicoding"
                      : "Verify Official Credential"}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <div className="border border-[#1C1C1A]/15 bg-[#F2ECE1] px-4 py-3 text-center font-mono text-[10.5px] text-[#55534E]">
                  {isId
                    ? "Arsip Sertifikat Asli Terverifikasi — Diterbitkan Resmi oleh Penyelenggara"
                    : "Verified Original Certificate Archive — Issued by Organizing Authority"}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AchievementModal
