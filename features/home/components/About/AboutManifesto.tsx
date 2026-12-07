"use client"

import React, { useEffect, useRef } from "react"
import { Link } from "@/i18n/navigation"
import { motion } from "framer-motion"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { HIGHLIGHT_KEYWORDS } from "./constants"

/**
 * Komponen AboutManifesto Terpadu
 * Menggabungkan kekuatan tipografi IntroStatement (serif italic tembaga) dan AboutManifesto
 * (kata demi kata menyala mengikuti scroll + tombol eksplorasi /about).
 */

const WrittenWords: React.FC<{
  text: string
  startDelay: number
  step?: number
  className?: string
  highlightKeywords?: string[]
}> = ({ text, startDelay, step = 0.075, className = "", highlightKeywords = [] }) => {
  const words = text.split(" ")
  return (
    <>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[^a-zA-Z-]/g, "")
        const isHighlight = highlightKeywords.includes(cleanWord)
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, x: -5, filter: "blur(3px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: startDelay + idx * step,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`mr-[0.28em] inline-block ${isHighlight
              ? "font-medium text-[#8C5E38] underline decoration-[#A3724B]/35 decoration-1 underline-offset-4"
              : className
              }`}
          >
            {word}
          </motion.span>
        )
      })}
    </>
  )
}

// export const AboutManifesto: React.FC = () => {
//   const t = useTranslations("about")
//   const containerRef = useRef<HTMLDivElement>(null)
//   const leadRef = useRef<HTMLParagraphElement>(null)
//   const paragraphRef = useRef<HTMLParagraphElement>(null)

//   useEffect(() => {
//     gsap.registerPlugin(ScrollTrigger)

//     const ctx = gsap.context(() => {
//       if (leadRef.current) {
//         gsap.fromTo(
//           leadRef.current,
//           {
//             opacity: 0.2,
//             y: 20,
//             filter: "blur(3px)",
//           },
//           {
//             opacity: 1,
//             y: 0,
//             filter: "blur(0px)",
//             ease: "power3.out",
//             scrollTrigger: {
//               trigger: leadRef.current,
//               start: "top 88%",
//               end: "top 58%",
//               scrub: 0.45,
//             },
//           }
//         )
//       }

//       if (paragraphRef.current) {
//         const wordSpans =
//           paragraphRef.current.querySelectorAll(".manifesto-word")

//         gsap.fromTo(
//           wordSpans,
//           {
//             opacity: 0.22,
//             y: 6,
//             filter: "blur(2.5px)",
//             color: "#8C877E",
//           },
//           {
//             opacity: 1,
//             y: 0,
//             filter: "blur(0px)",
//             color: "#1C1C1A",
//             stagger: 0.025,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: paragraphRef.current,
//               start: "top 86%",
//               end: "top 44%",
//               scrub: 0.35,
//             },
//           }
//         )
//       }

//       ScrollTrigger.refresh()
//     }, containerRef)

//     return () => ctx.revert()
//   }, [])

//   const description = t("description")
//   const words = description.split(" ")

//   return (
//     <div ref={containerRef} className="relative z-10 lg:col-span-10">
//       {/* Baris Utama Pernyataan Visi dengan Sorotan Serif Miring Tembaga */}
//       <div className="max-w-4xl">
//         <p
//           ref={leadRef}
//           className="text-2xl font-normal leading-[1.32] tracking-[-0.025em] text-[#1C1C1A] md:text-4xl lg:text-[40px]"
//         >
//           {t("leadPrefix")}{" "}
//           <span className="font-serif italic text-[#A3724B]">
//             {t("leadHighlight")}
//           </span>
//           {t("leadSuffix")}
//         </p>
//         <motion.div
//           initial={{ scaleX: 0 }}
//           whileInView={{ scaleX: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
//           className="mt-5 h-[2px] w-24 origin-left bg-[#A3724B]"
//         />
//       </div>

//       {/* Paragraf Manifesto Kedua (GSAP Scroll-Reveal per Kata dengan Kata Kunci Tegas) */}
//       <div className="my-6 max-w-4xl">
//         <p
//           ref={paragraphRef}
//           className="text-lg font-light leading-[1.6] tracking-[-0.01em] text-[#1C1C1A]/90 md:text-2xl lg:text-[26px] lg:leading-[1.52]"
//         >
//           {words.map((word, idx) => {
//             const cleanWord = word.replace(/[^a-zA-Z-]/g, "")
//             const isHighlight = HIGHLIGHT_KEYWORDS.includes(cleanWord)

//             return (
//               <span
//                 key={idx}
//                 className={`manifesto-word mr-[0.28em] inline-block whitespace-nowrap will-change-[transform,opacity,filter] ${isHighlight
//                   ? "font-medium !text-[#8C5E38] underline decoration-[#A3724B]/35 decoration-1 underline-offset-4"
//                   : ""
//                   }`}
//               >
//                 {word}
//               </span>
//             )
//           })}
//         </p>
//       </div>

//       {/* Baris Stempel Kredensial Monospace + Tombol Pill Eksplorasi */}
//       <div className="mt-7 flex flex-col items-start justify-between gap-5 border-t border-[#1C1C1A]/10 pt-5 md:flex-row md:items-center">
//         <p className="font-mono text-[11px] tracking-wider text-[#1C1C1A]/60 md:text-xs">
//           {t("caption")}
//         </p>

//         <motion.div
//           initial={{ opacity: 0, y: -28 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.3 }}
//           transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
//           className="shrink-0"
//         >
//           <Link
//             href="/about"
//             className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#1C1C1A] bg-[#1C1C1A] py-2 pr-2 pl-6 font-mono text-xs font-medium uppercase tracking-wider text-[#FAF8F5] transition-all duration-300 hover:border-[#8C5E38] hover:bg-[#8C5E38] hover:shadow-md"
//           >
//             <span>{t("cta")}</span>
//             <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#1C1C1A] transition-transform duration-300 ease-out group-hover:-rotate-45">
//               →
//             </span>
//           </Link>
//         </motion.div>
//       </div>
//     </div>
//   )
// }
export const AboutManifesto: React.FC = () => {
  const t = useTranslations("about")
  const leadPrefix = t("leadPrefix")
  const leadHighlight = t("leadHighlight")
  const leadSuffix = t("leadSuffix")
  const description = t("description")
  // Hitung jeda otomatis supaya tiap kalimat menunggu kalimat sebelumnya selesai ditulis
  const prefixCount = leadPrefix.split(" ").length
  const highlightCount = leadHighlight.split(" ").length
  const suffixCount = leadSuffix.split(" ").length
  const stepLead = 0.085 // Kecepatan tulis judul utama (pelan & terbaca satu per satu)
  const highlightStart = 0.8 + prefixCount * stepLead
  const suffixStart = highlightStart + highlightCount * stepLead
  const lineStart = suffixStart + suffixCount * stepLead + 0.15
  const descStart = lineStart + 0.45
  const ctaStart = descStart + Math.min(description.split(" ").length * 0.045, 1.8) + 0.2
  return (
    <div className="relative z-10 lg:col-span-10">
      {/* 1. Pernyataan Visi Utama tertulis pelan satu per satu */}
      <div className="max-w-4xl">
        <p className="text-2xl font-normal leading-[1.32] tracking-[-0.025em] text-[#1C1C1A] md:text-4xl lg:text-[40px]">
          <WrittenWords text={leadPrefix} startDelay={0.8} step={stepLead} />
          <WrittenWords
            text={leadHighlight}
            startDelay={highlightStart}
            step={stepLead}
            className="font-serif italic text-[#A3724B]"
          />
          <WrittenWords text={leadSuffix} startDelay={suffixStart} step={stepLead} />
        </p>
        {/* 2. Garis Tembaga baru ditarik SETELAH judul utama selesai ditulis */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: lineStart, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="mt-5 h-[2px] w-24 bg-[#A3724B]"
        />
      </div>
      {/* 3. Paragraf Manifesto Kedua tertulis menyusul di bawahnya */}
      <div className="my-6 max-w-4xl">
        <p className="text-lg font-light leading-[1.6] tracking-[-0.01em] text-[#1C1C1A]/90 md:text-2xl lg:text-[26px] lg:leading-[1.52]">
          <WrittenWords
            text={description}
            startDelay={descStart}
            step={0.045}
            highlightKeywords={HIGHLIGHT_KEYWORDS}
          />
        </p>
      </div>
      {/* 4. Tombol CTA meluncur dari kiri ke kanan setelah teks selesai */}
      <div className="mt-8 flex items-center justify-end border-t border-[#1C1C1A]/10 pt-6">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: ctaStart, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0"
        >
          <Link
            href="/about"
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#1C1C1A] bg-[#1C1C1A] py-2 pr-2 pl-6 font-mono text-xs font-medium uppercase tracking-wider text-[#FAF8F5] transition-all duration-300 hover:border-[#8C5E38] hover:bg-[#8C5E38] hover:shadow-md"
          >
            <span>{t("cta")}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#1C1C1A] transition-transform duration-300 ease-out group-hover:-rotate-45">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutManifesto
