"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLocale } from "next-intl"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface AboutDetailsProps {
  locale?: string
}

/**
 * Komponen AboutDetails ("Who Am I?")
 * Menampilkan profil profesional lengkap berdasarkan /public/resume.pdf:
 * - Kiri: Komposisi 3 pelat arsitektural (Foto utama + Pelat Spesifikasi Full-Stack + Pelat Applied AI) dengan GSAP parallax
 * - Kanan: Narasi profesional terstruktur (ringkasan, rekam jejak pengiriman proyek nyata, dan ekosistem teknologi aktif)
 */
export default function AboutDetails({ locale: localeProp }: AboutDetailsProps) {
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const collageRef = useRef<HTMLDivElement>(null)
  const card1Ref = useRef<HTMLDivElement>(null)
  const card2Ref = useRef<HTMLDivElement>(null)
  const card3Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const collageEl = collageRef.current
    if (!collageEl) return

    const ctx = gsap.context(() => {
      if (card1Ref.current) {
        gsap.to(card1Ref.current, {
          yPercent: -6,
          rotate: -1.5,
          ease: "none",
          scrollTrigger: {
            trigger: collageEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        })
      }

      if (card2Ref.current) {
        gsap.to(card2Ref.current, {
          yPercent: 8,
          rotate: 2,
          ease: "none",
          scrollTrigger: {
            trigger: collageEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        })
      }

      if (card3Ref.current) {
        gsap.to(card3Ref.current, {
          yPercent: -10,
          rotate: 1,
          ease: "none",
          scrollTrigger: {
            trigger: collageEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        })
      }
    }, collageEl)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="who-am-i"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 md:px-8 md:py-24 lg:px-12"
    >
      {/* Garis Pembatas CAD Atas */}
      <div className="relative mb-12 pt-3">
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-x-0 top-0 h-px bg-[#1C1C1A]"
        />
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[#736E65]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#A3724B]">(02)</span>
            <span>{isId ? "PROFIL PROFESIONAL" : "PROFESSIONAL PROFILE"}</span>
          </div>
          <div className="hidden text-[10px] text-[#736E65]/80 md:block">
            {isId
              ? "RINGKASAN EKSEKUTIF • FULL-STACK & APPLIED AI"
              : "EXECUTIVE SUMMARY • FULL-STACK & APPLIED AI"}
          </div>
          <div>
            <span>SHEET A-202</span>
          </div>
        </div>
      </div>

      {/* Judul Seksi */}
      <div className="mb-12">
        <div className="mb-2 font-mono text-[11px] tracking-widest text-[#A3724B]">
          / / / / / / / {isId ? "LATAR BELAKANG REKAYASA" : "ENGINEERING BACKGROUND"}
        </div>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="text-3xl font-medium tracking-[-0.03em] text-[#1C1C1A] md:text-5xl"
        >
          <span className="mr-[0.2em] inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              variants={{
                hidden: { opacity: 0, y: "0.6em", skewX: -7, filter: "blur(4px)" },
                show: {
                  opacity: 1,
                  y: "0em",
                  skewX: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block will-change-[transform,opacity,filter]"
            >
              {isId ? "Profil" : "Executive"}
            </motion.span>
          </span>
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              variants={{
                hidden: { opacity: 0, y: "0.6em", skewX: -7, filter: "blur(4px)" },
                show: {
                  opacity: 1,
                  y: "0em",
                  skewX: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="inline-block font-serif italic font-normal text-[#A3724B] will-change-[transform,opacity,filter]"
            >
              {isId ? "Singkat" : "Overview"}
            </motion.span>
          </span>
        </motion.h2>
      </div>

      {/* Grid 2-Kolom */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Kolom Kiri: Komposisi 3 Pelat Arsitektural */}
        <div className="lg:col-span-5">
          <div
            ref={collageRef}
            className="relative mx-auto aspect-square w-full max-w-[440px]"
          >
            {/* Pelat A: Potret Utama */}
            <div ref={card1Ref} className="absolute top-16 left-2 z-20 w-[56%]">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: 30 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 130, damping: 20 }}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 40 }}
                className="group aspect-[4/4.4] w-full cursor-pointer border border-[#1C1C1A]/30 bg-[#F5F2EB] p-2.5 shadow-sm transition-colors duration-300 hover:border-[#A3724B]"
              >
                <div className="relative h-full w-full overflow-hidden border border-[#1C1C1A]/15 bg-[#E6DEC8] grayscale transition-all duration-500 group-hover:grayscale-0">
                  <Image
                    src="/profile.jpg"
                    alt="Nuril Anwar — Software Engineer"
                    fill
                    sizes="(max-width: 768px) 50vw, 240px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                  <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                    <span className="font-mono text-[10px] tracking-widest text-[#A3724B]">
                      FIG. 02A
                    </span>
                    <span className="mt-1 font-serif text-2xl italic text-[#1C1C1A]">
                      Nuril Anwar
                    </span>
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[8.5px] uppercase text-[#736E65]">
                  <span>FIG. A</span>
                  <span>SURAKARTA, ID</span>
                </div>
              </motion.div>
            </div>

            {/* Pelat B: Kartu Spesifikasi Sistem Full-Stack */}
            <div ref={card2Ref} className="absolute top-3 right-3 z-10 w-[44%]">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: -30 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.14, type: "spring", stiffness: 130, damping: 20 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 40 }}
                className="border border-[#1C1C1A]/30 bg-[#FAF6F0] p-3 shadow-sm transition-colors duration-300 hover:border-[#A3724B]"
              >
                <div className="flex items-center justify-between border-b border-[#1C1C1A]/15 pb-1.5 font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#8C5E38]">
                  <span>SPEC // 01</span>
                  <span>FULL-STACK</span>
                </div>
                <div className="mt-2.5 space-y-1.5 font-mono text-[10px] text-[#1C1C1A]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#736E65]">WEB</span>
                    <span className="font-semibold">Next.js · React</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#736E65]">API</span>
                    <span className="font-semibold">NestJS · FastAPI</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#736E65]">MOBILE</span>
                    <span className="font-semibold">Flutter · Dart</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#736E65]">DATA</span>
                    <span className="font-semibold">PostgreSQL · Prisma</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Pelat C: Kartu Spesifikasi Applied AI & Produksi */}
            <div ref={card3Ref} className="absolute right-3 bottom-6 z-30 w-[48%]">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.24, type: "spring", stiffness: 130, damping: 20 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 40 }}
                className="border border-[#1C1C1A] bg-[#1C1C1A] p-3.5 text-[#F5F2EB] shadow-md"
              >
                <div className="flex items-center justify-between border-b border-[#F5F2EB]/15 pb-1.5 font-mono text-[8.5px] tracking-[0.14em] uppercase text-[#D49B6A]">
                  <span>SPEC // 02</span>
                  <span>APPLIED AI</span>
                </div>
                <div className="mt-2.5 font-serif text-lg italic leading-snug text-[#FAF6F0]">
                  RAG &amp; NLP Pipelines
                </div>
                <p className="mt-1 font-mono text-[9.5px] leading-relaxed text-[#F5F2EB]/70">
                  ChromaDB · Gemini 1.5 Flash · IndoBERT · REST Integration
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Biografi Profesional berbasis resume.pdf */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-2 font-mono text-xs tracking-[0.16em] uppercase text-[#A3724B]">
            SOFTWARE ENGINEER • FULL-STACK &amp; APPLIED AI
          </div>
          <h3 className="mb-5 text-2xl font-medium tracking-tight text-[#1C1C1A] md:text-3xl">
            Nuril Anwar
          </h3>

          <div className="space-y-4 text-base leading-relaxed text-[#4A4742] md:text-[17px]">
            {isId ? (
              <>
                <p>
                  Saya adalah seorang{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Software Engineer yang berspesialisasi pada pengembangan full-stack dan applied AI
                  </span>
                  , serta sedang menempuh studi{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    S1 Informatika di Universitas Muhammadiyah Surakarta (IPK 3.24 / 4.00)
                  </span>
                  . Saya berpengalaman merancang dan membangun solusi perangkat lunak end-to-end lintas web, mobile, dan backend — memadukan fondasi rekayasa yang kuat pada perancangan API, arsitektur basis data, dan integrasi sistem.
                </p>

                <p>
                  Dalam praktik rekayasa nyata, saya mengembangkan sistem manajemen dokumen paperless{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    SIPASI PDAM (Next.js 16, React 19, PostgreSQL, Prisma ORM)
                  </span>{" "}
                  dengan kontrol akses berbasis peran (RBAC), tanda tangan digital QR pada PDF, dan audit logging selama magang sebagai{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Full-Stack Web Developer Intern di PDAM Tirta Makmur SKH
                  </span>
                  . Di bidang AI terapan dan mobile, saya membangun{" "}
                  <span className="font-medium text-[#A3724B]">
                    NusaTerminal (FastAPI, RAG ChromaDB + Gemini 1.5 Flash, IndoBERT)
                  </span>{" "}
                  untuk Hackathon X Digdaya serta aplikasi manajemen stroke{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Synexa Apps (Flutter &amp; NestJS)
                  </span>{" "}
                  untuk I2ASPO UGM.
                </p>

                <p>
                  Di luar rekayasa teknis, saya berperan sebagai{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Staf Ahli Social Community (Des 2023 – Des 2025)
                  </span>{" "}
                  yang mengoordinasikan program internal, kemitraan media, serta kolaborasi lintas institusi — memperkuat kemampuan komunikasi dan kerja tim saya dalam lingkungan produk yang kolaboratif.
                </p>
              </>
            ) : (
              <>
                <p>
                  I am a{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Software Engineer specializing in full-stack development and applied AI
                  </span>
                  , currently pursuing a{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Bachelor of Informatics at Muhammadiyah University of Surakarta (GPA 3.24 / 4.00)
                  </span>
                  . I design and build end-to-end software solutions across web, mobile, and backend systems — combining solid engineering fundamentals with practical experience in API engineering, relational database architecture, and system integration.
                </p>

                <p>
                  My hands-on delivery spans enterprise workflows and AI-driven products: during my{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Full-Stack Web Developer Internship at PDAM Tirta Makmur SKH
                  </span>
                  , I built{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    SIPASI PDAM (Next.js 16, React 19, PostgreSQL, Prisma ORM)
                  </span>{" "}
                  with role-based access control (RBAC), QR-verified PDF digital signatures, and audit logging. I also engineered{" "}
                  <span className="font-medium text-[#A3724B]">
                    NusaTerminal (FastAPI, ChromaDB + Gemini 1.5 Flash RAG, IndoBERT)
                  </span>{" "}
                  for Hackathon X Digdaya, and built the{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Synexa stroke management system (Flutter &amp; NestJS)
                  </span>{" "}
                  for I2ASPO UGM.
                </p>

                <p>
                  Alongside engineering work, I served as{" "}
                  <span className="font-medium text-[#1C1C1A]">
                    Expert Staff in Social Community (Dec 2023 – Dec 2025)
                  </span>
                  , coordinating internal programs, media partnerships, and cross-institutional collaborations — reinforcing clear stakeholder communication and team execution.
                </p>
              </>
            )}
          </div>

          {/* Kartu Ekosistem Teknologi Aktif */}
          <div className="mt-8 border border-[#1C1C1A]/20 bg-[#F5F2EB] p-4 transition-colors hover:border-[#A3724B]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#1C1C1A] bg-[#1C1C1A] text-[#F5F2EB]">
                  <div className="flex h-4 items-end gap-1">
                    <span className="h-full w-1 animate-[pulse_0.8s_ease-in-out_infinite] bg-[#A3724B]" />
                    <span className="h-2.5 w-1 animate-[pulse_1.1s_ease-in-out_infinite] bg-[#F5F2EB]" />
                    <span className="h-3.5 w-1 animate-[pulse_0.9s_ease-in-out_infinite] bg-[#A3724B]" />
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#A3724B]">
                    {isId ? "STACK REKAYASA UTAMA" : "PRIMARY ENGINEERING STACK"}
                  </div>
                  <div className="text-sm font-medium text-[#1C1C1A] md:text-base">
                    Next.js &amp; TypeScript • NestJS &amp; FastAPI • Flutter • PostgreSQL &amp; Prisma • LLMs
                  </div>
                </div>
              </div>

              <span className="hidden shrink-0 border border-[#1C1C1A]/20 bg-[#EBE3D7] px-3 py-1 font-mono text-[10px] uppercase text-[#55534E] sm:inline-block">
                SURAKARTA, ID
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
