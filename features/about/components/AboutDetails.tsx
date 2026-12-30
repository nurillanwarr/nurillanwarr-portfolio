"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLocale } from "next-intl"

interface AboutDetailsProps {
  locale?: string
}

const ARCHITECTURE_LAYERS = [
  {
    num: "01",
    layer: { en: "CLIENT & UI", id: "KLIEN & UI" },
    stack: "Next.js 16 · React 19 · TypeScript · Flutter",
  },
  {
    num: "02",
    layer: { en: "API & SERVICES", id: "API & LAYANAN" },
    stack: "Node.js · NestJS · FastAPI · RESTful APIs",
  },
  {
    num: "03",
    layer: { en: "DATA & AUTH", id: "DATA & AUTENTIKASI" },
    stack: "PostgreSQL · Prisma ORM · Supabase · RBAC",
  },
  {
    num: "04",
    layer: { en: "APPLIED AI", id: "AI TERAPAN" },
    stack: "LLMs · ChromaDB RAG · Gemini · IndoBERT",
  },
]

/**
 * Komponen AboutDetails ("Engineering Overview" — Non-Alvalens Layout)
 * Menggantikan kolase 3 foto miring ala Alvalens dengan komposisi khas Anwar.dev:
 * - Kiri (5 col): Dark Obsidian System Stack Architecture Card (#111113) dengan GSAP stagger
 * - Kanan (7 col): Narasi pendekatan rekayasa yang ringkas dan profesional
 */
export default function AboutDetails({ locale: localeProp }: AboutDetailsProps) {
  const hookLocale = useLocale()
  const locale = localeProp || hookLocale || "en"
  const isId = locale === "id"
  const sectionRef = useRef<HTMLElement>(null)
  const layersRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!layersRef.current) return
      const rows = layersRef.current.querySelectorAll(".arch-layer-row")
      if (!rows.length) return

      gsap.fromTo(
        rows,
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: layersRef.current,
            start: "top 86%",
            once: true,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="who-am-i"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-14 md:px-8 md:py-20 lg:px-12"
    >
      {/* Hairline Section Header */}
      <div className="mb-12 flex items-center justify-between border-t border-[#18181B]/15 pt-3.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#71717A]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#3B5B78]">(02)</span>
          <span>{isId ? "PROFIL PROFESIONAL" : "PROFESSIONAL PROFILE"}</span>
        </div>
        <div className="hidden text-[10px] md:block">
          {isId ? "PENDEKATAN REKAYASA · FULL-STACK & AI" : "ENGINEERING APPROACH · FULL-STACK & AI"}
        </div>
        <span>ANWAR.DEV</span>
      </div>

      {/* 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* KIRI (5 col): Dark Obsidian Engineering Stack Card */}
        <div
          ref={layersRef}
          className="overflow-hidden rounded-3xl border border-[#FFFFFF]/10 bg-[#111113] p-6 text-[#FAF9F6] shadow-[0_24px_60px_-24px_rgba(17,17,19,0.5)] lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3.5 font-mono text-[10px] tracking-[0.18em] uppercase">
            <span className="text-[#93C5FD]">
              {isId ? "LAPISAN ARSITEKTUR" : "SYSTEM ARCHITECTURE"}
            </span>
            <span className="text-[#FAF9F6]/45">
              {isId ? "4 LAPISAN" : "4 LAYERS"}
            </span>
          </div>

          <div className="mt-2 divide-y divide-[#FFFFFF]/10">
            {ARCHITECTURE_LAYERS.map((item) => (
              <div key={item.num} className="arch-layer-row py-4">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase">
                  <span className="text-[#93C5FD]">
                    {item.num} · {isId ? item.layer.id : item.layer.en}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#FFFFFF]">
                  {item.stack}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.04] px-4 py-3 font-mono text-[10.5px] leading-relaxed text-[#FAF9F6]/70">
            {isId
              ? "Fokus pada kode yang mudah dirawat, tipe data ketat, keamanan RBAC, dan integrasi AI yang relevan."
              : "Focused on maintainable architecture, strict typing, RBAC security, and practical AI integration."}
          </div>
        </div>

        {/* KANAN (7 col): Narasi Profesional */}
        <div className="lg:col-span-7">
          <div className="mb-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[#3B5B78]">
            {isId ? "LATAR BELAKANG REKAYASA" : "ENGINEERING BACKGROUND"}
          </div>
          <h2 className="mb-6 text-3xl font-medium tracking-[-0.03em] text-[#18181B] md:text-5xl">
            {isId ? "Profil " : "Executive "}
            <span className="font-serif italic font-normal text-[#3B5B78]">
              {isId ? "Singkat" : "Overview"}
            </span>
          </h2>

          <div className="space-y-4 text-base leading-relaxed text-[#52525B] md:text-[17px]">
            {isId ? (
              <>
                <p>
                  Saya adalah seorang{" "}
                  <span className="font-medium text-[#18181B]">
                    Software Engineer yang berspesialisasi pada pengembangan full-stack dan applied AI
                  </span>
                  , berpengalaman merancang dan membangun sistem end-to-end lintas web, mobile, dan backend.
                </p>

                <p>
                  Pekerjaan saya berfokus pada{" "}
                  <span className="font-medium text-[#18181B]">
                    rekayasa API, arsitektur basis data relasional, kontrol akses berbasis peran (RBAC), dan integrasi sistem
                  </span>{" "}
                  — memastikan antarmuka yang responsif tetap ditopang oleh logika server yang bersih, aman, dan mudah dirawat.
                </p>

                <p>
                  Di sisi kecerdasan buatan, saya menerapkan{" "}
                  <span className="font-medium text-[#3B5B78]">
                    Large Language Models (LLM), pipeline Retrieval-Augmented Generation (RAG), dan model NLP
                  </span>{" "}
                  ke dalam produk nyata yang langsung membantu pengambilan keputusan pengguna.
                </p>
              </>
            ) : (
              <>
                <p>
                  I am a{" "}
                  <span className="font-medium text-[#18181B]">
                    Software Engineer specializing in full-stack development and applied AI
                  </span>
                  , experienced in designing and building end-to-end software across web, mobile, and backend systems.
                </p>

                <p>
                  My core engineering work centers on{" "}
                  <span className="font-medium text-[#18181B]">
                    API engineering, relational database architecture, role-based access control (RBAC), and system integration
                  </span>{" "}
                  — pairing clean user interfaces with maintainable, dependable backend services.
                </p>

                <p>
                  On the applied AI side, I integrate{" "}
                  <span className="font-medium text-[#3B5B78]">
                    Large Language Models (LLMs), Retrieval-Augmented Generation (RAG) pipelines, and NLP models
                  </span>{" "}
                  into practical software products built for real-world workflows.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
