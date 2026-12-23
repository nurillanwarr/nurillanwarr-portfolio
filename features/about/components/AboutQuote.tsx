"use client"

import React from "react"
import { motion } from "framer-motion"
import { Link } from "@/i18n/navigation"
import { useLocale } from "next-intl"

const QUOTE_LINE_1_EN = '"Reliable software starts with clear architecture and disciplined engineering —'.split(" ")
const QUOTE_LINE_2_EN = 'turning complex operational requirements into maintainable products."'.split(" ")

const QUOTE_LINE_1_ID = '"Perangkat lunak yang andal dimulai dari arsitektur yang jelas dan rekayasa yang disiplin —'.split(" ")
const QUOTE_LINE_2_ID = 'mengubah kebutuhan kompleks menjadi produk yang mudah dirawat dan berdampak."'.split(" ")

interface AboutQuoteProps {
  locale?: string
}

/**
 * Komponen AboutQuote ("Closing Philosophy")
 * Menampilkan kutipan penutup dwibahasa dengan animasi blur-to-sharp di dalam bingkai DrawingSheet.
 */
export default function AboutQuote({ locale: localeProp }: AboutQuoteProps) {
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"

  const line1 = isId ? QUOTE_LINE_1_ID : QUOTE_LINE_1_EN
  const line2 = isId ? QUOTE_LINE_2_ID : QUOTE_LINE_2_EN

  return (
    <section
      id="about-quote"
      className="mx-auto mt-6 mb-16 w-full max-w-[1440px] px-4 md:px-8 lg:px-12"
    >
      <div className="border-t border-[#18181B]/15 py-14 text-center md:py-20">
        <div className="mb-8 flex items-center justify-between border-b border-[#18181B]/15 pb-3 font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#71717A]">
          <span className="font-semibold text-[#3B5B78]">(06) {isId ? "PENUTUP" : "CLOSING"}</span>
          <span>{isId ? "PRINSIP REKAYASA" : "ENGINEERING PRINCIPLE"}</span>
          <span>SEC // 06</span>
        </div>

        {/* Kalimat Kutipan Baris 1 */}
        <h3 className="mx-auto max-w-3xl text-2xl font-normal leading-snug tracking-tight text-[#18181B] md:text-4xl">
          {line1.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)", scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                delay: index * 0.06,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h3>

        {/* Kalimat Kutipan Baris 2 */}
        <p className="mx-auto mt-3 max-w-2xl font-serif text-xl italic text-[#3B5B78] md:text-3xl">
          {line2.map((word, index) => (
            <motion.span
              key={index + line1.length}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)", scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                delay: (line1.length + index) * 0.06,
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </p>

        {/* Tombol Navigasi Penutup */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-3 rounded-full border border-[#18181B] bg-[#18181B] px-7 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2C465E] hover:bg-[#2C465E] hover:shadow-md"
          >
            <span>{isId ? "Mulai Kolaborasi" : "Start A Collaboration"}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/#about"
            className="inline-flex items-center gap-2 rounded-full border border-[#18181B]/25 bg-transparent px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#18181B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#18181B]/5"
          >
            <span>{isId ? "← Kembali ke Beranda" : "← Back to Home"}</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
