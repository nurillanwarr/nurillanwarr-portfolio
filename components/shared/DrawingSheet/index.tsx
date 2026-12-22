"use client"

import React, { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { PaperTexture } from "./PaperTexture"
import { RegistrationMark } from "./RegistrationMark"

interface DrawingSheetProps {
  children: React.ReactNode
  paperSrc?: string
  id?: string
  className?: string
  variant?: "default" | "second" | "third"
  theme?: "light" | "dark"
}

const smoothEase = [0.22, 1, 0.36, 1] as const

/**
 * Komponen DrawingSheet (Evolved -> Soft Engineering Lab Container)
 * Menggantikan estetika kertas arsitek bangunan (CAD / SCALE 1:100) menjadi
 * panel sistem perangkat lunak modern yang lembut, bersih, dan presisi:
 * - Permukaan putih lembut (#FFFFFF) & soft bone (#FAF9F6) di atas kanvas #F5F4F0
 * - Bar telemetri sistem di atas (N28/LABS // FULL-STACK & APPLIED AI)
 * - Tetap menjaga animasi masuk halus & proporsi lebar penuh (max-w-[2800px])
 */
export const DrawingSheet: React.FC<DrawingSheetProps> = ({
  children,
  id,
  className = "",
  variant = "default",
  theme = "light",
}) => {
  const secondRef = useRef<HTMLElement>(null)
  const isSecondInView = useInView(secondRef, {
    once: true,
    margin: "0px 0px -80px 0px",
  })

  if (variant === "second") {
    const isDark = theme === "dark"

    return (
      <section
        ref={secondRef}
        id={id}
        className={`relative mx-auto w-full max-w-[2800px] scroll-mt-24 px-3 md:px-6 ${className}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isSecondInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, ease: smoothEase }}
          className={`relative overflow-hidden rounded-3xl border transition-colors duration-500 ${
            isDark
              ? "border-[#FFFFFF]/15 bg-[#141416] shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
              : "border-[#18181B]/12 bg-[#FFFFFF] shadow-[0_14px_40px_-22px_rgba(24,24,27,0.12)]"
          }`}
        >
          {/* Bar Telemetri Sistem Atas (Pengganti mistar skala CAD arsitek) */}
          <div
            aria-hidden="true"
            className={`hidden items-center justify-between border-b px-6 py-2.5 font-mono text-[9.5px] tracking-[0.18em] uppercase md:flex ${
              isDark
                ? "border-[#FFFFFF]/10 bg-[#1B1B1F] text-[#A1A1AA]"
                : "border-[#18181B]/8 bg-[#FAF9F6] text-[#71717A]"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3B5B78]" />
              <span>ANWAR.DEV // SOFTWARE ENGINEERING</span>
            </div>
            <div className="flex items-center gap-5 opacity-75">
              <span>WEB</span>
              <span>·</span>
              <span>MOBILE</span>
              <span>·</span>
              <span>IOT</span>
              <span>·</span>
              <span>APPLIED AI</span>
            </div>
            <span>BUILD 2026</span>
          </div>

          <div className="relative z-10">{children}</div>
        </motion.div>
      </section>
    )
  }

  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[2800px] scroll-mt-24 px-3 md:px-6 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="relative overflow-hidden rounded-3xl border border-[#18181B]/12 bg-[#FFFFFF] shadow-[0_16px_48px_-24px_rgba(24,24,27,0.14)]"
      >
        <div className="relative z-10">{children}</div>
      </motion.div>
    </section>
  )
}

export { PaperTexture, RegistrationMark }
export default DrawingSheet
