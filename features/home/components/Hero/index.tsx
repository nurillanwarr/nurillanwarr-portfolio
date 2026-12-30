"use client"

import React, { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { HeroActions } from "./HeroActions"
import { HeroFooterStrip } from "./HeroFooterStrip"
import { HeroHeadline } from "./HeroHeadline"
import { HeroPortrait } from "./HeroPortrait"
import { HeroThreeCanvas } from "./HeroThreeCanvas"

const HERO_SPRING = { stiffness: 150, damping: 24, mass: 0.35 }

/**
 * Komponen HeroSection (Quiet Systems + Three.js + Scroll-Linked Depth Exit/Return)
 * - Masuk dengan animasi choreographed saat halaman dimuat
 * - Keluar berlapis (teks, portrait, footer, kanvas 3D bergerak di kedalaman berbeda)
 *   saat scroll ke bawah, lalu kembali mulus saat scroll naik ke atas.
 */
export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  const { scrollYProgress: rawScroll } = useScroll({
    target: sectionRef,
    offset: ["start start", "end 20%"],
  })
  const progress = useSpring(rawScroll, HERO_SPRING)

  const textY = useTransform(progress, [0, 1], [0, -76])
  const textOpacity = useTransform(progress, [0, 0.85, 1], [1, 0.15, 0])
  const textScale = useTransform(progress, [0, 1], [1, 0.96])

  const portraitY = useTransform(progress, [0, 1], [0, -118])
  const portraitOpacity = useTransform(progress, [0, 0.85, 1], [1, 0.2, 0])
  const portraitScale = useTransform(progress, [0, 1], [1, 0.93])

  const canvasY = useTransform(progress, [0, 1], [0, 64])
  const canvasOpacity = useTransform(progress, [0, 1], [1, 0.12])

  const footerOpacity = useTransform(progress, [0, 0.45], [1, 0])
  const footerY = useTransform(progress, [0, 0.45], [0, -24])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 overflow-hidden px-4 pt-6 pb-10 md:px-8 md:pt-8 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-between lg:px-12 lg:pb-12"
    >
      {/* Ambient Three.js 3D Kinetic System Core di sisi kanan kanvas terbuka */}
      <motion.div
        style={reduce ? undefined : { y: canvasY, opacity: canvasOpacity }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <HeroThreeCanvas />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-[#F5F4F0] via-[#F5F4F0]/92 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F5F4F0] to-transparent"
        />
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12 lg:py-8">
          <motion.div
            style={
              reduce
                ? undefined
                : { y: textY, opacity: textOpacity, scale: textScale }
            }
            className="will-change-transform lg:col-span-7"
          >
            <HeroHeadline />
            <HeroActions />
          </motion.div>

          <motion.div
            style={
              reduce
                ? undefined
                : {
                    y: portraitY,
                    opacity: portraitOpacity,
                    scale: portraitScale,
                  }
            }
            className="will-change-transform lg:col-span-5"
          >
            <HeroPortrait />
          </motion.div>
        </div>

        <motion.div
          style={reduce ? undefined : { y: footerY, opacity: footerOpacity }}
          className="will-change-transform"
        >
          <HeroFooterStrip />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
