"use client"

import React from "react"
import { useLocale } from "next-intl"
import { SectionContainer } from "@/components/shared/SectionContainer"
import { ScrollStage } from "@/components/shared/ScrollStage"
import { ContactGithubActivity } from "./ContactGithubActivity"
import { ContactUnifiedColophon } from "./ContactUnifiedColophon"
import { CONTACT_METADATA } from "./constants"

/**
 * Komponen ContactSection
 * Menggabungkan telemetri GitHub Contributions, CTA kontak langsung,
 * jam lokal Surakarta, dan tabel kolofon arsitektural.
 */
export const ContactSection: React.FC = () => {
  const locale = useLocale()
  const isId = locale === "id"

  return (
    <SectionContainer id="contact" className="relative pt-12 pb-24 md:pt-16 md:pb-32">
      <ScrollStage disableExit enterY={76}>
        {/* Blueprint Header Band */}
        <div className="mb-12 flex flex-col justify-between gap-2 border-b border-[#18181B]/20 pb-4 md:flex-row md:items-baseline">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-[#2C465E] uppercase">
            <span className="font-bold">({CONTACT_METADATA.num})</span>
            <span>{isId ? "KONTAK" : CONTACT_METADATA.sectionLabel}</span>
          </div>
          <div className="font-mono text-[11px] tracking-wider text-[#6B6964] uppercase">
            FULL-STACK &amp; APPLIED AI · {CONTACT_METADATA.sheetCode}
          </div>
        </div>

        {/* Bagian 1: GitHub Coding Activity Telemetry */}
        <ContactGithubActivity />

        {/* Bagian 2: Unified Contact & Architectural Colophon */}
        <ContactUnifiedColophon />
      </ScrollStage>
    </SectionContainer>
  )
}

export { ContactCta } from "./ContactCta"
export { ContactBrandSignature } from "./ContactBrandSignature"
export { ContactColophonTable } from "./ContactColophonTable"
export { ContactUnifiedColophon } from "./ContactUnifiedColophon"
export { ContactGithubActivity } from "./ContactGithubActivity"
export { CONTACT_METADATA, CONTACT_CONTENT } from "./constants"

export default ContactSection
