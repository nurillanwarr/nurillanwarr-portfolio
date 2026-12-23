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
    <div className="relative mx-auto w-full max-w-[390px] select-none [perspective:1200px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full"
      >
        <motion.div
          ref={cardRef}
          style={{
            boxShadow: cardShadow,
            rotateX,
            rotateY,
            scale,
            transformStyle: "preserve-3d",
          }}
          className="relative rounded-2xl border border-[#18181B]/10 bg-[#FFFFFF] p-2.5 will-change-transform md:p-3"
        >
          {/* Bingkai foto bersih ala Alvalens (grayscale -> berwarna saat hover) */}
          <div className="group relative aspect-[4/4.3] overflow-hidden rounded-xl bg-[#ECEBE6]">
            {hasImage ? (
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                onError={() => setHasError(true)}
                className="object-cover object-top scale-[1.06] origin-center grayscale contrast-[1.08] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.1] group-hover:grayscale-0 group-hover:contrast-100"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                <span className="font-serif text-[72px] leading-none font-semibold tracking-tight text-[#18181B]/80">
                  A
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                  {t("photoPrompt")}
                </span>
              </div>
            )}

            {/* Efek kilau halus mengikuti kursor */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: pressureGlare }}
            />
          </div>

          {/* Keterangan bawah foto */}
          <div className="relative mt-3 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono">
            <div>
              <p className="font-sans text-[13.5px] font-semibold text-[#18181B]">{t("name")}</p>
              <p className="mt-0.5 text-[9.5px] tracking-[0.12em] text-[#71717A] uppercase">
                {t("role")}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2F7D57]/10 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.08em] text-[#2F7D57] uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2F7D57]" />
              {t("status")}
            </span>
          </div>
        </motion.div>

        {/* Signature Dark Obsidian Strip — Anwar.dev Quick Jump & Active Stack */}
        <motion.button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -2 }}
          className="group mt-3 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#18181B] bg-[#111113] px-4 py-3 text-left text-[#FAF9F6] shadow-[0_14px_32px_-16px_rgba(17,17,19,0.5)] transition-colors hover:border-[#3B5B78]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#1F1F23" />
              <path d="M16 7.5L24.5 24.5H20.3L16 15.5L11.7 24.5H7.5L16 7.5Z" fill="#FFFFFF" />
              <circle cx="16" cy="22.3" r="2.2" fill="#93C5FD" />
            </svg>
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.14em] text-[#93C5FD] uppercase">
                Anwar.dev · Systems
              </div>
              <div className="truncate font-mono text-[10.5px] text-[#FAF9F6]/70">
                Next.js · FastAPI · Flutter · RAG
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-[#FFFFFF]/15 bg-[#FFFFFF]/8 px-2.5 py-1 font-mono text-[10px] text-[#FAF9F6]/85 transition-colors group-hover:border-[#93C5FD]/50 group-hover:text-[#93C5FD]">
            ⌘K
          </span>
        </motion.button>
      </motion.div>
    </div>
  )
}

export default HeroPortrait