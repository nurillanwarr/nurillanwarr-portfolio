"use client"

import React, { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useLocale } from "next-intl"

type LocaleCode = "en" | "id"

const EASE = [0.22, 1, 0.36, 1] as const
const MIN_VISIBLE_MS = 450
const MAX_VISIBLE_MS = 3500

/**
 * LanguageTransitionOverlay
 * Loading overlay minimal bertema Soft Engineering Lab saat berpindah bahasa (EN <-> ID).
 * Mendengarkan event "language-change-start" dari LanguagePill dan CommandPalette,
 * lalu menutup otomatis begitu locale baru aktif + durasi minimum agar tidak berkedip.
 */
export const LanguageTransitionOverlay: React.FC = () => {
  const locale = useLocale() as LocaleCode
  const [targetLocale, setTargetLocale] = useState<LocaleCode | null>(null)
  const startedAtRef = useRef<number>(0)
  const hideTimerRef = useRef<number | null>(null)
  const safetyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const clearTimers = () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current)
        safetyTimerRef.current = null
      }
    }

    const handleStart = (e: Event) => {
      const next = (e as CustomEvent<{ locale?: LocaleCode }>).detail?.locale
      if (!next || next === locale) return

      clearTimers()
      startedAtRef.current = Date.now()
      setTargetLocale(next)

      // Pengaman agar overlay tidak pernah tertahan jika navigasi dibatalkan
      safetyTimerRef.current = window.setTimeout(() => {
        setTargetLocale(null)
      }, MAX_VISIBLE_MS)
    }

    window.addEventListener("language-change-start", handleStart)
    return () => {
      window.removeEventListener("language-change-start", handleStart)
      clearTimers()
    }
  }, [locale])

  useEffect(() => {
    if (!targetLocale || locale !== targetLocale) return

    const elapsed = Date.now() - startedAtRef.current
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed)

    hideTimerRef.current = window.setTimeout(() => {
      setTargetLocale(null)
      hideTimerRef.current = null
    }, remaining)

    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
    }
  }, [locale, targetLocale])

  const isToId = targetLocale === "id"

  return (
    <AnimatePresence>
      {targetLocale && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#F5F4F0]/90 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="flex flex-col items-center gap-4 px-6 text-center"
          >
            {/* Geometric Anwar.dev Mark */}
            <svg viewBox="0 0 32 32" className="h-9 w-9 fill-none" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#18181B" />
              <path d="M16 7.5L24.5 24.5H20.3L16 15.5L11.7 24.5H7.5L16 7.5Z" fill="#FFFFFF" />
              <circle cx="16" cy="22.3" r="2.2" fill="#93C5FD" />
            </svg>

            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#18181B] uppercase">
                {isToId ? "MEMUAT BAHASA INDONESIA" : "LOADING ENGLISH"}
              </p>
              <p className="text-xs text-[#71717A]">
                {isToId ? "Switching locale to ID..." : "Beralih bahasa ke EN..."}
              </p>
            </div>

            {/* Slim progress bar */}
            <div className="relative h-[2px] w-44 overflow-hidden rounded-full bg-[#18181B]/12">
              <motion.span
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  ease: [0.45, 0, 0.55, 1],
                }}
                className="block h-full w-1/2 rounded-full bg-[#3B5B78]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LanguageTransitionOverlay
