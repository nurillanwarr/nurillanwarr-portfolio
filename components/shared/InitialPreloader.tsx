"use client"

import React, { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

/**
 * Hanya berjalan saat halaman pertama kali dibuka atau di-refresh.
 * Navigasi SPA internal & ganti bahasa tidak memutar ulang intro.
 */
let hasPlayedInitialBoot = false

const BOOT_DURATION_MS = 1650
const HOLD_AT_100_MS = 220
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const
const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const

export const InitialPreloader: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => !hasPlayedInitialBoot)
  // Float 0..100 agar sapuan teks & loading bar meluncur halus di 60/120fps
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    if (!visible) return
    hasPlayedInitialBoot = true

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      const quick = window.setTimeout(() => setVisible(false), 260)
      return () => window.clearTimeout(quick)
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const start = performance.now()
    let rafId = 0
    let doneTimer: number | null = null

    const step = (now: number) => {
      const raw = Math.min(1, (now - start) / BOOT_DURATION_MS)
      // Ease-in-out cubic: pelan di awal, lancar di tengah, mendarat lembut di 100%
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2
      setProgress(eased * 100)

      if (raw < 1) {
        rafId = window.requestAnimationFrame(step)
      } else {
        setProgress(100)
        doneTimer = window.setTimeout(() => {
          setVisible(false)
        }, HOLD_AT_100_MS)
      }
    }

    rafId = window.requestAnimationFrame(step)

    return () => {
      window.cancelAnimationFrame(rafId)
      if (doneTimer !== null) window.clearTimeout(doneTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [visible])

  const pctInt = Math.min(100, Math.round(progress))
  const clipRight = Math.max(0, 100 - progress).toFixed(2)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Anwar.dev"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: CURTAIN_EASE },
          }}
          className="fixed inset-0 z-[140] flex h-[100dvh] flex-col justify-between overflow-hidden border-b border-[#18181B]/12 bg-[#F5F4F0] px-5 pt-6 pb-8 text-[#18181B] sm:px-10 sm:py-9"
        >
          {/* Grid teknik tipis yang menyatu dengan kanvas halaman utama */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.45]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(24,24,27,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.035) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Top Bar Minimalis */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: REVEAL_EASE }}
            className="relative z-10 flex items-center justify-between font-mono text-[10.5px] tracking-[0.2em] text-[#71717A] uppercase"
          >
            <span className="font-semibold text-[#18181B]">
              Anwar<span className="text-[#3B5B78]">.dev</span>
            </span>
            <span>SURAKARTA, ID</span>
          </motion.div>

          {/* Centerpiece: Tulisan "Nuril Anwar." terisi seiring Loading Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -28,
              transition: { duration: 0.35, ease: CURTAIN_EASE },
            }}
            transition={{ duration: 0.45, ease: REVEAL_EASE }}
            className="relative z-10 mx-auto flex flex-col items-center text-center"
          >
            <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#71717A] uppercase sm:text-[10.5px] sm:tracking-[0.24em]">
              SOFTWARE ENGINEER · FULL-STACK &amp; APPLIED AI
            </p>

            {/* Layered Progressive Fill Typography */}
            <div className="relative mt-3 select-none sm:mt-4">
              {/* Lapisan dasar redup */}
              <h1 className="font-serif text-[clamp(2.5rem,11vw,5.75rem)] font-normal italic leading-none tracking-[-0.02em] text-[#18181B]/14">
                Nuril Anwar<span className="not-italic">.</span>
              </h1>

              {/* Lapisan tinta penuh yang menyapu kiri -> kanan mengikuti progress */}
              <span
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${clipRight}% 0 0)` }}
                className="pointer-events-none absolute inset-0 font-serif text-[clamp(2.5rem,11vw,5.75rem)] font-normal italic leading-none tracking-[-0.02em] text-[#18181B]"
              >
                Nuril Anwar<span className="not-italic text-[#3B5B78]">.</span>
              </span>
            </div>
          </motion.div>

          {/* Bottom Bar + Full-Width Edge-to-Edge Loading Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: REVEAL_EASE }}
            className="relative z-10 flex items-end justify-between font-mono text-[10.5px] tracking-[0.2em] text-[#71717A] uppercase"
          >
            <span>PORTFOLIO · 2026</span>
            <span className="text-sm font-semibold tracking-[0.08em] text-[#18181B] tabular-nums">
              {String(pctInt).padStart(2, "0")}%
            </span>
          </motion.div>

          {/* Full-bleed loading bar ujung kiri ke ujung kanan di tepi bawah layar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1.5 w-full bg-[#18181B]/14">
            <div
              className="h-full bg-[#3B5B78]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default InitialPreloader
