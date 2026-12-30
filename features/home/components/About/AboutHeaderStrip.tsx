"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

/**
 * Komponen AboutHeaderStrip
 * Menampilkan bilah anotasi atas bergaya blueprint CAD untuk Section 02 — About:
 * - Garis pembatas CAD animasi yang ditarik memanjang saat di-scroll ke viewport
 * - Indeks seksi, label spesifikasi, tag kualifikasi UMS & Dicoding, serta kode lembar A-102
 */
export const AboutHeaderStrip: React.FC = () => {
  const t = useTranslations("about")
  const tags: string[] = t.raw("tags") || ["SOFTWARE ENGINEERING", "APPLIED AI", "PRODUCT DEVELOPMENT"]

  return (
    <div className="relative z-10 mb-8 pb-3.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#18181B]/75">
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3B5B78]">{t("sectionIndex")}</span>
          <span>{t("sectionLabel")}</span>
        </div>

        <div className="hidden items-center gap-2 text-[10px] text-[#71717A] md:flex">
          {tags.map((tag, idx) => (
            <React.Fragment key={tag}>
              {idx > 0 && <span className="text-[#3B5B78]">•</span>}
              <span>{tag}</span>
            </React.Fragment>
          ))}
        </div>

        <div>
          <span className="text-[10.5px] font-medium text-[#71717A]">
            {t("sheetCode")}
          </span>
        </div>
      </motion.div>

      {/* Garis Pembatas Horisontal CAD yang Ditarik Memanjang Saat Masuk Layar */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.15, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute bottom-0 inset-x-0 h-px bg-[#18181B]/20"
      />
    </div>
  )
}

export default AboutHeaderStrip
