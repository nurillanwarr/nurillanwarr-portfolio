"use client"

import React, { useState } from "react"
import Image from "next/image"
import { useLocale } from "next-intl"
import { Award, ExternalLink, ShieldCheck } from "lucide-react"
import type { Achievement } from "../types"
import { formatAchievementDate, getAchievementDescription, getAchievementName } from "../translations"
import { CertificateVisual } from "./CertificateVisual"

interface AchievementCardProps {
  achievement: Achievement
  onSelect: (achievement: Achievement) => void
}

/**
 * Komponen AchievementCard
 * Memadukan kejelasan katalog kredensial Arsaludin dengan estetika lembar arsitektur N28/Labs:
 * - Pratinjau gambar sertifikat asli beresolusi tinggi (aspect-[16/11]) di atas bingkai vellum
 * - Header kode arsip CAD (CRT-01..CRT-10), penerbit, dan lencana verifikasi tanpa emoji
 * - Tautan langsung ke halaman verifikasi resmi Dicoding (dicoding.com/certificates/<ID>)
 */
export const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  onSelect,
}) => {
  const locale = useLocale()
  const isId = locale === "id"
  const [imgError, setImgError] = useState(false)
  const localizedName = getAchievementName(achievement, isId)
  const hasRealImage = Boolean(achievement.image && !imgError)

  return (
    <article
      onClick={() => onSelect(achievement)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(achievement)
        }
      }}
      aria-label={`${isId ? "Lihat detail sertifikat" : "Inspect certificate"} ${localizedName}`}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden border border-[#18181B]/25 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#3B5B78] hover:shadow-[0_14px_34px_rgba(24,24,27,0.1)]"
    >
      {/* Top CAD Archive Strip */}
      <div className="flex items-center justify-between border-b border-[#18181B]/15 bg-[#FAF9F6] px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase">
        <span className="font-bold text-[#18181B]">{achievement.sheet_code}</span>
        <span className="truncate px-2 text-[#71717A]">
          {achievement.issuing_organization}
        </span>
        <span
          className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
            achievement.type === "award" ? "text-[#3B5B78]" : "text-[#15803D]"
          }`}
        >
          {achievement.type === "award" ? (
            <Award className="h-3 w-3" strokeWidth={2} />
          ) : (
            <ShieldCheck className="h-3 w-3" strokeWidth={2} />
          )}
          <span>
            {achievement.type === "award"
              ? isId
                ? "LOMBA"
                : "AWARD"
              : isId
                ? "RESMI"
                : "VERIFIED"}
          </span>
        </span>
      </div>

      {/* Real Certificate Image Preview */}
      <div className="oda-mm-grid relative aspect-[16/11] w-full overflow-hidden border-b border-[#18181B]/15 bg-[#EFE9DF] p-3">
        {hasRealImage && achievement.image ? (
          <div className="relative h-full w-full overflow-hidden border border-[#18181B]/20 bg-white shadow-xs">
            <Image
              src={achievement.image}
              alt={localizedName}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 420px"
              onError={() => setImgError(true)}
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <CertificateVisual
            achievement={achievement}
            className="pointer-events-none h-full w-full"
          />
        )}

        {/* Subtle Hover Inspect Overlay */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#18181B]/35 opacity-0 backdrop-blur-[1.5px] transition-opacity duration-300 group-hover:opacity-100">
          <span className="rounded-full border border-[#18181B]/20 bg-[#FFFFFF] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#18181B] uppercase shadow-md">
            {isId ? "Perbesar Sertifikat ↗" : "Inspect Sheet ↗"}
          </span>
        </div>
      </div>

      {/* Card Body & Metadata */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight text-[#18181B] transition-colors group-hover:text-[#3B5B78] sm:text-[17px]">
            {localizedName}
          </h3>

          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52525B]">
            {getAchievementDescription(achievement, isId)}
          </p>

          {/* Compact Skill Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {achievement.categories.slice(0, 3).map((cat) => (
              <span
                key={cat}
                className="border border-[#18181B]/15 bg-[#FAF9F6] px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-[#52525B] uppercase"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Footer: Date + Hours + Direct Dicoding Verification Link */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#18181B]/12 pt-3 font-mono text-[10.5px] text-[#71717A]">
          <span className="truncate">
            {formatAchievementDate(achievement.issue_date, isId)}
            {achievement.duration_hours ? ` · ${achievement.duration_hours} ${isId ? "jam" : "hrs"}` : ""}
          </span>

          {achievement.credential_url ? (
            <a
              href={achievement.credential_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#18181B] underline-offset-4 transition-colors hover:text-[#3B5B78] hover:underline"
            >
              <span>{isId ? "Verifikasi" : "Verify"}</span>
              <ExternalLink className="h-3 w-3" strokeWidth={2} />
            </a>
          ) : (
            <span className="truncate text-[#2C465E]">
              ID: {achievement.credential_id}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default AchievementCard
