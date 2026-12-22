"use client"

import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { HeroActions } from "./HeroActions"
import { HeroBadge } from "./HeroBadge"
import { HeroFooterStrip } from "./HeroFooterStrip"
import { HeroHeadline } from "./HeroHeadline"
import { HeroPortrait } from "./HeroPortrait"
import { HeroThreeCanvas } from "./HeroThreeCanvas"

/**
 * Komponen HeroSection (Soft Engineering Lab + Three.js 3D Kinetic Core)
 * - Lebar konsisten max-w-[1440px] sejajar presisi dengan seluruh section di bawahnya
 * - Proporsi vertikal seimbang (min-h-[calc(100svh-7.5rem)]) dengan kartu editorial bersih
 * - Three.js 3D interaktif membingkai kolom kanan tanpa mengganggu keterbacaan teks kiri
 */
export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0.2, 0.95], [1, 0.35])
  const scale = useTransform(scrollYProgress, [0.2, 0.95], [1, 0.98])
  const y = useTransform(scrollYProgress, [0.2, 0.95], [0, -20])

  return (
    <motion.section
      id="home"
      ref={heroRef}
      style={{ opacity, scale, y }}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-2 pb-6 will-change-transform md:px-8 lg:px-12"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#18181B]/10 bg-[#FFFFFF] px-6 py-7 shadow-[0_16px_48px_-24px_rgba(24,24,27,0.12)] md:px-10 md:py-10 lg:flex lg:min-h-[calc(100svh-8.5rem)] lg:flex-col lg:justify-between lg:px-14 lg:py-11">
        {/* Three.js 3D Kinetic System Core */}
        <HeroThreeCanvas />

        {/* Subtle left gradient scrim so headline stays razor-sharp over 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-3/5 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/90 to-transparent"
        />

        <div className="relative z-10 flex flex-1 flex-col justify-between">
          <HeroBadge />

          <div className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12 lg:py-8">
            <div className="lg:col-span-7">
              <HeroHeadline />
              <HeroActions />
            </div>

            <div className="lg:col-span-5">
              <HeroPortrait />
            </div>
          </div>

          <HeroFooterStrip />
        </div>
      </div>
    </motion.section>
  )
}

export default HeroSection
