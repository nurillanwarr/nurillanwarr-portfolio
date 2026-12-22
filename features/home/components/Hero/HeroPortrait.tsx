"use client"

import Image from "next/image"
import React, { useEffect, useRef, useState } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"
import { useTranslations } from "next-intl"
import { HERO_PORTRAIT } from './constants';

const springConfig = {
  stiffness: 260,
  damping: 26,
  mass: 0.7,
}

/**
 * Komponen HeroPortrait
 * Menampilkan kartu foto profil interaktif 3D tilt bergaya Soft Engineering Lab
 */
export const HeroPortrait: React.FC = () => {
  const t = useTranslations("hero.portrait")
  const [hasError, setHasError] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const p = HERO_PORTRAIT
  const hasImage = Boolean(p.src && p.src.trim() !== "" && !hasError)

  const cursorX = useMotionValue(50)
  const cursorY = useMotionValue(50)
  const rotateXTarget = useMotionValue(0)
  const rotateYTarget = useMotionValue(0)
  const scaleTarget = useMotionValue(1)

  const rotateX = useSpring(rotateXTarget, springConfig)
  const rotateY = useSpring(rotateYTarget, springConfig)
  const scale = useSpring(scaleTarget, springConfig)

  const glareX = useTransform(rotateY, [-10, 10], [80, 20])
  const glareY = useTransform(rotateX, [-10, 10], [20, 80])
  const pressureGlare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 45%)`

  const shadowX = useTransform(rotateY, [-10, 10], [18, -18])
  const shadowY = useTransform(rotateX, [-10, 10], [-14, 24])
  const cardShadow = useMotionTemplate`${shadowX}px ${shadowY}px 36px rgba(24,24,27, 0.16)`

  useEffect(() => {
    if (prefersReducedMotion) return

    const card = cardRef.current
    if (!card) return

    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0)
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const clampedX = Math.max(0, Math.min(rect.width, x))
      const clampedY = Math.max(0, Math.min(rect.height, y))

      cursorX.set((clampedX / rect.width) * 100)
      cursorY.set((clampedY / rect.height) * 100)

      const normX = clampedX / rect.width - 0.5
      const normY = clampedY / rect.height - 0.5

      rotateYTarget.set(normX * 12)
      rotateXTarget.set(-normY * 12)
    }

    const handleMouseEnter = () => {
      scaleTarget.set(1.025)
    }

    const handleMouseLeave = () => {
      scaleTarget.set(1)
      rotateXTarget.set(0)
      rotateYTarget.set(0)
      cursorX.set(50)
      cursorY.set(50)
    }

    card.addEventListener("mousemove", handleMouseMove)
    card.addEventListener("mouseenter", handleMouseEnter)
    card.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      card.removeEventListener("mousemove", handleMouseMove)
      card.removeEventListener("mouseenter", handleMouseEnter)
      card.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [
    cursorX,
    cursorY,
    prefersReducedMotion,
    rotateXTarget,
    rotateYTarget,
    scaleTarget,
  ])

  return (
    <div className="relative mx-auto w-full max-w-[410px] pt-6 select-none [perspective:1200px]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full pt-4"
      >
        {/* Label Telemetri Pojok Kanan Atas (Software Lab — menggantikan 1:1 CAD) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute top-0 right-1 flex items-center gap-2 font-mono text-[9px] tracking-[0.18em] text-[#71717A] uppercase"
        >
          <span>SYS // PROFILE</span>
          <span className="h-[1px] w-6 bg-[#18181B]/20" />
          <span className="text-[#3B5B78] font-semibold">3D ACTIVE</span>
        </motion.div>

        <motion.div
          ref={cardRef}
          style={{
            boxShadow: cardShadow,
            rotateX,
            rotateY,
            scale,
            transformStyle: "preserve-3d",
          }}
          className="relative rounded-2xl border border-[#18181B]/12 bg-[#FAF9F6] p-3 will-change-transform md:p-3.5"
        >
          {/* Bingkai foto modern soft-editorial (tanpa selotip arsitek) */}
          <div className="group relative aspect-[4/4.2] overflow-hidden rounded-xl border border-[#18181B]/10 bg-[#ECEBE6]">
            {hasImage ? (
              <>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 90vw"
                  onError={() => setHasError(true)}
                  className="object-cover object-top scale-[1.10] origin-center grayscale contrast-[1.22] brightness-[0.96] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.14] group-hover:grayscale-0 group-hover:contrast-[1.05] group-hover:brightness-100"
                />
                {/* Lapisan tinta kertas hangat & grid halus agar foto menyatu seperti sketsa di atas kertas kalkir */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 bg-[#DFD3C0]/30 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
                />
                <div
                  aria-hidden="true"
                  className="oda-mm-grid pointer-events-none absolute inset-0 z-10 opacity-25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
                />
              </>
            ) : (
              <div className="oda-mm-grid absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[72px] leading-none font-semibold tracking-tight text-[#18181B]/80">
                  N
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#6B6964] uppercase">
                  {t("photoPrompt")}
                </span>
              </div>
            )}

            {/* Efek kilau halus mengikuti kursor */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 opacity-15 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: pressureGlare }}
            />
          </div>

          {/* Keterangan bawah foto */}
          <div className="relative mt-3 flex items-end justify-between gap-4 font-mono">
            <div>
              <p className="text-[13px] font-semibold text-[#18181B]">{t("name")}</p>
              <p className="mt-0.5 text-[10px] tracking-[0.12em] text-[#71717A] uppercase">
                {t("role")}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F7D57]/10 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.1em] text-[#2F7D57] uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2F7D57]" />
              {t("status")}
            </span>
          </div>
        </motion.div>
      </motion.div >
    </div>
  )
}

export default HeroPortrait