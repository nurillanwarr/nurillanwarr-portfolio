"use client"

import React, { useState, useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

const FALLBACK_ROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "Applied AI Engineer",
  "Mobile & Backend Developer",
]

const WrittenChars: React.FC<{
  text: string
  startDelay: number
  step?: number
  className?: string
}> = ({ text, startDelay, step = 0.032, className = "" }) => (
  <>
    {Array.from(text).map((char, i) => (
      <motion.span
        key={`${char}-${i}`}
        initial={{ opacity: 0, x: -3, filter: "blur(2px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{
          duration: 0.2,
          delay: startDelay + i * step,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`inline-block ${className}`}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </>
)

/**
 * Komponen HeroHeadline
 * Menampilkan tajuk utama perkenalan, peran dinamis (typewriter), dan ringkasan eksekutif
 * yang diselaraskan dengan /public/resume.pdf.
 */
export const HeroHeadline: React.FC = () => {
  const t = useTranslations("hero")
  const rawRoles = t.raw("roles")
  const roles = useMemo<string[]>(
    () => (Array.isArray(rawRoles) && rawRoles.length > 0 ? rawRoles : FALLBACK_ROLES),
    [rawRoles]
  )
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = roles[roleIndex] || roles[0]

    if (!isDeleting && text === currentWord) {
      const pauseTimer = setTimeout(() => {
        setIsDeleting(true)
      }, 2200)
      return () => clearTimeout(pauseTimer)
    }

    if (isDeleting && text === "") {
      const switchTimer = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length)
      }, 320)
      return () => clearTimeout(switchTimer)
    }

    const stepSpeed = isDeleting ? 40 : 75
    const stepTimer = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      )
    }, stepSpeed)

    return () => clearTimeout(stepTimer)
  }, [text, isDeleting, roleIndex, roles])

  const locationText =
    t("locationStatus") || "SURAKARTA, INDONESIA • OPEN TO OPPORTUNITIES"
  const greetingWords = t("greeting") || "Hi, I'm"
  const nameText = t("name") || "Nuril Anwar"
  const summaryText = t("summary")

  return (
    <div>
      <style>{`
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .typewriting-cursor {
          animation: cursorBlink 0.9s steps(2, start) infinite;
        }
      `}</style>

      {/* Indikator Status & Domisili */}
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#736E65]">
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#16A34A] animate-pulse"
        />
        <span>
          <WrittenChars text={locationText} startDelay={0.22} step={0.012} />
        </span>
      </div>

      {/* Headline Nama Utama */}
      <h1 className="text-[clamp(2.8rem,5.6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#1C1C1A]">
        <WrittenChars text={`${greetingWords} `} startDelay={0.32} step={0.035} />
        <WrittenChars
          text={nameText}
          startDelay={0.32 + (greetingWords.length + 1) * 0.035}
          step={0.04}
          className="font-serif italic font-normal text-[#A3724B]"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.25,
            delay: 0.32 + (greetingWords.length + nameText.length + 1) * 0.038,
          }}
          className="ml-0.5 inline-block text-[#B7835A]"
        >
          .
        </motion.span>
      </h1>

      {/* Garis Dasar Panduan Gambar Teknik */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="mt-4 h-[2px] w-24 bg-[#A3724B]/70"
      />

      {/* Subtitle Peran Dinamis (Typewriter) */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.92, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 flex items-center font-mono text-lg text-[#3A3834] sm:text-xl md:text-2xl"
      >
        <span className="min-h-[1.5em] text-[#A3724B]">{text}</span>
        <span
          aria-hidden="true"
          className="typewriting-cursor ml-1 inline-block h-[1.1em] w-2.5 bg-[#A3724B]"
        />
      </motion.div>

      {/* Ringkasan Eksekutif Profesional (diselaraskan dengan resume.pdf) */}
      {summaryText && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.02, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A4742] sm:text-base"
        >
          {summaryText}
        </motion.p>
      )}
    </div>
  )
}

export default HeroHeadline
