"use client"

import React from "react"
import { motion, Variants } from "framer-motion"

interface DraftingTextProps {
  /** Text content or nodes to be animated with architectural pen-drafting motion */
  text: string
  /** HTML tag wrapper (defaults to "span") */
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div"
  /** Additional CSS class names for the outer container */
  className?: string
  /** Stagger delay between each word in seconds (default: 0.04) */
  stagger?: number
  /** Initial delay before starting the animation in seconds (default: 0.05) */
  delay?: number
  /** Whether the animation should trigger only once (default: false for bidirectional scroll) */
  once?: boolean
  /** Viewport intersection threshold (default: 0.25) */
  amount?: number
  /** Words that should be styled with special accent (e.g. copper italic) */
  highlightWords?: string[]
  /** Custom CSS class for highlighted words */
  highlightClassName?: string
  /** Whether to animate character-by-character (finer drafting) instead of word-by-word */
  mode?: "word" | "character"
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { stagger: number; delay: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
  exit: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
}

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: "0.55em",
    skewX: -6,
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
  exit: {
    opacity: 0.25,
    y: "-0.25em",
    filter: "blur(2px)",
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

/**
 * DraftingText
 * Komponen teks arsitektur yang memunculkan huruf / kata dengan motion seperti digambar tangan
 * (ruling pen ink drafting). Mendukung variasi scroll dua arah (scroll down dan scroll up)
 * melalui viewport bidirectional (`once: false`).
 */
export const DraftingText: React.FC<DraftingTextProps> = ({
  text,
  as = "span",
  className = "",
  stagger = 0.035,
  delay = 0.05,
  once = false,
  amount = 0.25,
  highlightWords = [],
  highlightClassName = "font-serif italic text-[#A3724B]",
  mode = "word",
}) => {
  const Component = motion[as] as typeof motion.span

  if (mode === "character") {
    const chars = Array.from(text)
    return (
      <Component
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        exit="exit"
        viewport={{ once, amount }}
        custom={{ stagger: stagger * 0.6, delay }}
        className={`inline-block will-change-[transform,opacity,filter] ${className}`}
      >
        {chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            variants={wordVariants}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </Component>
    )
  }

  const words = text.split(" ")

  return (
    <Component
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      exit="exit"
      viewport={{ once, amount }}
      custom={{ stagger, delay }}
      className={`inline will-change-[transform,opacity,filter] ${className}`}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, "")
        const isHighlight = highlightWords.includes(cleanWord)

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-1 align-bottom mr-[0.28em]"
          >
            <motion.span
              variants={wordVariants}
              className={`inline-block will-change-[transform,opacity,filter] ${
                isHighlight ? highlightClassName : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
        )
      })}
    </Component>
  )
}

export default DraftingText
