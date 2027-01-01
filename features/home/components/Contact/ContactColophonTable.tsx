"use client"

import React from "react"
import { Link } from "@/i18n/navigation"
import { useLocale, useTranslations } from "next-intl"
import { CONTACT_METADATA } from "./constants"

/**
 * Komponen ContactColophonTable
 * Tabel kolofon arsitektur ringkas 12-kotak (2 baris x 6 kolom) dengan border halus
 * dan penomoran indeks yang sinkron dengan seksi halaman (02–05).
 */
export const ContactColophonTable: React.FC = () => {
  const locale = useLocale()
  const isId = locale === "id"
  const t = useTranslations("contact.colophon")
  const tNav = useTranslations("navbar.nav")

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault()
    if (typeof window !== "undefined" && window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.5 })
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#18181B]/12 bg-[#FFFFFF]/90 backdrop-blur-sm">
      {/* ROW 1 */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#18181B]/10 border-b border-[#18181B]/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
        {/* Cell 1: BRAND */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("office")}
          </span>
          <div className="mt-2.5 flex items-center gap-2">
            <svg
              viewBox="0 0 32 32"
              className="h-4.5 w-4.5 shrink-0 fill-none"
              aria-hidden="true"
            >
              <rect width="32" height="32" rx="8" fill="#18181B" />
              <path d="M16 7.5L24.5 24.5H20.3L16 15.5L11.7 24.5H7.5L16 7.5Z" fill="#FFFFFF" />
              <circle cx="16" cy="22.3" r="2.2" fill="#93C5FD" />
            </svg>
            <span className="font-sans text-[13px] font-semibold text-[#18181B]">
              {CONTACT_METADATA.office}
            </span>
          </div>
        </div>

        {/* Cell 2: BASE */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("studio")}
          </span>
          <div className="mt-2.5 font-mono text-[11px] leading-snug text-[#3D3B36]">
            <p>{CONTACT_METADATA.studio}</p>
            <p className="text-[#71717A]">{isId ? "Jawa Tengah" : "Central Java"}</p>
          </div>
        </div>

        {/* Cell 3: CONTACT */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("contact")}
          </span>
          <div className="mt-2.5 font-mono text-[11px] leading-snug text-[#3D3B36]">
            <a
              href={`mailto:${CONTACT_METADATA.email}`}
              className="block truncate text-[#2C465E] hover:underline"
            >
              {CONTACT_METADATA.email}
            </a>
            <p className="mt-0.5 text-[#71717A]">{CONTACT_METADATA.phone}</p>
          </div>
        </div>

        {/* Cell 4: VERSION */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("sheet")}
          </span>
          <p className="mt-2.5 font-mono text-[11px] font-semibold text-[#18181B]">
            {CONTACT_METADATA.sheetCode}
          </p>
        </div>

        {/* Cell 5: STACK */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("scale")}
          </span>
          <p className="mt-2.5 font-mono text-[11px] leading-snug text-[#3D3B36]">
            {CONTACT_METADATA.scale}
          </p>
        </div>

        {/* Cell 6: UPDATED */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("revision")}
          </span>
          <p className="mt-2.5 font-mono text-[11px] text-[#3D3B36]">
            {CONTACT_METADATA.revision}
          </p>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="grid grid-cols-2 divide-x divide-y divide-[#18181B]/10 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
        {/* Cell 7: LEGAL */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {isId ? "HUKUM" : "LEGAL"}
          </span>
          <div className="mt-2.5 font-mono text-[10.5px] leading-snug text-[#71717A]">
            <p>{t("legal")}</p>
          </div>
        </div>

        {/* Cell 8: INDEX */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("index")}
          </span>
          <div className="mt-2.5 flex flex-col gap-0.5 font-mono text-[11px] text-[#3D3B36]">
            <Link href="/#about" className="hover:text-[#3B5B78] hover:underline">
              02 {tNav("about")}
            </Link>
            <Link href="/#projects" className="hover:text-[#3B5B78] hover:underline">
              03 {tNav("projects")}
            </Link>
            <Link href="/#achievements" className="hover:text-[#3B5B78] hover:underline">
              04 {tNav("achievements")}
            </Link>
            <Link href="/#contact" className="hover:text-[#3B5B78] hover:underline">
              05 {tNav("contact")}
            </Link>
            <Link href="/inspirations" className="hover:text-[#3B5B78] hover:underline">
              06 {isId ? "Inspirasi" : "Inspirations"}
            </Link>
          </div>
        </div>

        {/* Cell 9: PROFILES */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("elsewhere")}
          </span>
          <div className="mt-2.5 flex flex-col gap-0.5 font-mono text-[11px] text-[#3D3B36]">
            <a
              href={CONTACT_METADATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#3B5B78] hover:underline"
            >
              GitHub ↗
            </a>
            <a
              href={CONTACT_METADATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#3B5B78] hover:underline"
            >
              LinkedIn ↗
            </a>
            <a
              href={CONTACT_METADATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#3B5B78] hover:underline"
            >
              Instagram ↗
            </a>
          </div>
        </div>

        {/* Cell 10: AUTHOR */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("drawn")}
          </span>
          <p className="mt-2.5 font-mono text-[11px] font-semibold text-[#18181B]">
            {CONTACT_METADATA.drawnBy}
          </p>
        </div>

        {/* Cell 11: STATUS */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {t("checked")}
          </span>
          <p className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2F7D57]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2F7D57]" />
            <span>{isId ? "Siap Bekerja" : "Open to Work"}</span>
          </p>
        </div>

        {/* Cell 12: RETURN TO TOP */}
        <div className="flex flex-col justify-between p-3.5 sm:p-4">
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#3B5B78] uppercase">
            {isId ? "ATAS" : "RETURN"}
          </span>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="group mt-2.5 flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold text-[#18181B] transition-colors hover:text-[#3B5B78]"
            aria-label={isId ? "Kembali ke atas halaman" : "Scroll back to top of page"}
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
            <span>{t("returnTop")}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ContactColophonTable
