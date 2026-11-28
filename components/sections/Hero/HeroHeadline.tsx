"use client"

import React, { useState, useEffect } from "react"
import { motion, Variants } from "framer-motion"
import { useTranslations } from "next-intl"

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const draftingWordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: "0.6em",
    skewX: -8,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: "0em",
    skewX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

/**
 * Komponen HeroHeadline
 * Menampilkan tajuk utama perkenalan dan ringkasan profil pengantar:
 * - Animasi teks bergaya coretan pena gambar teknik (architectural drafting motion)
 * - Responsif terhadap variasi scroll ke bawah dan ke atas (bidirectional scroll trigger)
 * - Garis panduan dasar (drafting baseline ruler) yang ditarik tepat di bawah nama
 * - Animasi mesin ketik mekanikal (Typewriter) yang berganti peran secara otomatis
 * - Kursor blok solid █ yang berkedip khas terminal / CAD spec
 * - Mendukung multi-bahasa terpadu (English & Indonesian)
 */
export const HeroHeadline: React.FC = () => {
  const t = useTranslations("hero")
  const roles: string[] = t.raw("roles") || [
    "Full-Stack Web Developer",
    "Applied AI Developer",
    "Informatics @UMS",
    "Dicoding Bootcamp Alum",
  ]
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
      }, 350)
      return () => clearTimeout(switchTimer)
    }

    const stepSpeed = isDeleting ? 45 : 80
    const stepTimer = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      )
    }, stepSpeed)

    return () => clearTimeout(stepTimer)
  }, [text, isDeleting, roleIndex, roles])

  const greetingWords = (t("greeting") || "Hi, I'm").split(" ")
  const nameText = t("name") || "Nuril"

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Definisi keyframe Animasi Kursor */}
      <style>{`
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .typewriting-cursor {
          animation: cursorBlink 0.9s steps(2, start) infinite;
        }
      `}</style>

      {/* Label Sub-Heading */}
      <motion.div
        variants={draftingWordVariants}
        className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#736E65]"
      >
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#16A34A] animate-pulse" />
        <span>{t("locationStatus")}</span>
      </motion.div>

      {/* Headline Nama Utama Bergaya Drafting Drawing */}
      <h1 className="text-[clamp(2.8rem,5.8vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#1C1C1A]">
        {greetingWords.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden pb-1 align-bottom mr-[0.28em]"
          >
            <motion.span
              variants={draftingWordVariants}
              className="inline-block will-change-[transform,opacity,filter]"
            >
              {word}
            </motion.span>
          </span>
        ))}
        <span className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            variants={draftingWordVariants}
            className="inline-block font-serif italic font-normal text-[#A3724B] will-change-[transform,opacity,filter]"
          >
            {nameText}
          </motion.span>
        </span>
        <motion.span
          variants={draftingWordVariants}
          className="inline-block text-[#B7835A] ml-0.5"
        >
          .
        </motion.span>
      </h1>

      {/* Garis Dasar Panduan Gambar Teknik (Drafting Baseline Guide) */}
      <motion.div
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] },
          },
        }}
        style={{ originX: 0 }}
        className="mt-3.5 h-[2px] w-24 bg-[#A3724B]/70"
      />

      {/* Subtitle Animasi Mesin Ketik */}
      <motion.div
        variants={draftingWordVariants}
        className="mt-4 flex items-center font-mono text-lg text-[#3A3834] sm:text-xl md:text-2xl"
      >
        <span className="min-h-[1.5em] text-[#A3724B]">{text}</span>
        <span className="architect-cursor ml-1 inline-block h-[1.15em] w-2.5 bg-[#A3724B]" />
      </motion.div>
    </motion.div>
  )
}

export default HeroHeadline
