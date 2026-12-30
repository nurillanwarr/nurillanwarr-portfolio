"use client"

import React, { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { ScrollStage } from "@/components/shared/ScrollStage"
import { AboutHeaderStrip } from "./AboutHeaderStrip"
import { AboutStudioStamp } from "./AboutStudioStamp"
import { AboutManifesto } from "./AboutManifesto"
import { AboutMarquee } from "./AboutMarquee"

/**
 * Komponen AboutSection (Open-Canvas Editorial — Alvalens × Iqmal × Arsaludin)
 * Tanpa kotak pembungkus berat: langsung bernapas di atas kanvas #F5F4F0
 * dengan garis rambut, GSAP parallax watermark tipis, diagram orbit Anwar.dev,
 * baris kapabilitas engineering terarah, dan marquee stack.
 */
export const AboutSection: React.FC = () => {
  const t = useTranslations("about")
  const sectionRef = useRef<HTMLElement>(null)
  const watermarkTextRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!watermarkTextRef.current || !sectionRef.current) return

      gsap.fromTo(
        watermarkTextRef.current,
        { y: -24 },
        {
          y: 24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 overflow-hidden px-4 py-14 md:px-8 md:py-20 lg:px-12"
    >
      {/* Tipografi Watermark Latar Sangat Halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span
          ref={watermarkTextRef}
          className="inline-block font-sans text-[26vw] font-extrabold leading-none tracking-[-0.06em] text-[#18181B]/[0.03] will-change-transform md:text-[21vw] lg:text-[280px]"
        >
          {t("watermark")}
        </span>
      </div>

      <ScrollStage className="relative z-10">
        {/* 1. Header Seksi Garis Rambut */}
        <AboutHeaderStrip />

        {/* 2. Orbit Sistem Kiri + Manifesto & Baris Kapabilitas Kanan */}
        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2, margin: "0px 0px -70px 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2"
          >
            <AboutStudioStamp />
          </motion.div>

          <AboutManifesto />
        </div>

        {/* 3. Marquee Stack Teknologi */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15, margin: "0px 0px -60px 0px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          <AboutMarquee />
        </motion.div>
      </ScrollStage>
    </section>
  )
}

export default AboutSection
