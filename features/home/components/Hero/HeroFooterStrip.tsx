"use client"

import React from "react"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { HERO_SOCIALS } from "./constants"

/**
 * Komponen HeroFooterStrip
 * Menampilkan bilah footer pembatas di bagian bawah seksi Hero:
 * - Garis pembatas animasi ditarik dari kiri ke kanan (Line Drawing Animation)
 * - Tautan media sosial eksternal (GitHub, LinkedIn, Instagram) dengan indikator panah serong
 * - Daftar lencana pil teknologi utama (Next.js, TypeScript, Tailwind, GSAP, React)
 * - Penunjuk arah navigasi gulir (Scroll indicator) dengan animasi pantulan panah ke bawah (bounce)
 */

const WrittenFooterText: React.FC<{
  text: string
  startDelay: number
  step?: number
}> = ({ text, startDelay, step = 0.03 }) => (
  <>
    {Array.from(text).map((char, i) => (
      <motion.span
        key={`${char}-${i}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1, delay: startDelay + i * step }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </>
)

export const HeroFooterStrip: React.FC = () => {
  const t = useTranslations("hero.footer")

  return (
    <div className="relative mt-7 pt-4">
      {/* Garis Pembatas Horisontal Hero yang Ditarik Memanjang */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="absolute top-0 inset-x-0 h-px bg-[#1C1C1A]/25"
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Sosial media tertulis huruf demi huruf secara berurutan */}
        {/* <motion.ul
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 1.0 },
            },
          }}
          className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
          {HERO_SOCIALS.map((s) => (
            <motion.li
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#55534E] transition-colors duration-300 hover:text-[#1C1C1A]"
              >
                <span className="relative py-0.5">
                  {s.label}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#1C1C1A] transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </span>
                <span className="flex h-6 w-6 items-center justify-center bg-transparent text-[#1C1C1A] transition-colors duration-500 group-hover:text-[#1C1C1A]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul> */}

        {/* <motion.a
          href="#about"
          aria-label={t("scroll")}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="group hidden items-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-[#55534E] uppercase hover:text-[#1C1C1A] md:inline-flex transition-colors duration-300"
        >
          <span>{t("scroll")}</span>

          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1C1A]/e35 transition-all duration-300 group-hover:border-[#A3724B] group-hover:bg-[#1C1C1A]/5">

            <span className="flex h-6 w-4 justify-center rounded-full transition-colors duration-300 border-[1.5px] border-[#1C1C1A] pt-1 group-hover:border-[#A3724B]">
              <motion.span
                animate={{ y: [0, 7, 0], opacity: [1, 0.2, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-[2px] rounded-full bg-[#A3724B]"
              />
            </span>
          </span>
        </motion.a> */}

        {/* 2. Sosial Media tertulis huruf demi huruf secara berurutan */}
        <ul className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
          {HERO_SOCIALS.map((s, idx) => {
            const itemDelay = 1.55 + idx * 0.22
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#55534E] transition-colors duration-300 hover:text-[#1C1C1A]"
                >
                  <span className="relative py-0.5">
                    <WrittenFooterText text={s.label} startDelay={itemDelay} step={0.028} />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#1C1C1A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.25,
                      delay: itemDelay + s.label.length * 0.028,
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-transparent text-[#55534E] transition-colors duration-300 group-hover:text-[#1C1C1A]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </motion.span>
                </a>
              </li>
            )
          })}
        </ul>
        {/* 3. Tulisan SCROLL tertulis huruf demi huruf + Lingkaran Mouse tergambar */}
        <a
          href="#about"
          aria-label={t("scroll")}
          className="group hidden items-center gap-3 font-mono text-[10.5px] tracking-[0.14em] text-[#55534E] uppercase transition-colors duration-300 hover:text-[#1C1C1A] md:inline-flex"
        >
          <span>
            <WrittenFooterText text={t("scroll") || "SCROLL"} startDelay={2.15} step={0.04} />
          </span>
          {/* Lingkaran luar digambar melingkar (pathLength 0 -> 1) + Mouse muncul di tengah */}
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-[#1C1C1A]/5">
            <svg
              viewBox="0 0 44 44"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <motion.circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="text-[#1C1C1A]/40 transition-colors duration-300 group-hover:text-[#A3724B]"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 2.6 }}
              className="flex h-6 w-4 justify-center rounded-full border-[1.5px] border-[#1C1C1A] pt-1 transition-colors duration-300 group-hover:border-[#A3724B]"
            >
              <motion.span
                animate={{ y: [0, 7, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-[2px] rounded-full bg-[#A3724B]"
              />
            </motion.span>
          </span>
        </a>
      </div>
    </div>
  )
}

export default HeroFooterStrip
