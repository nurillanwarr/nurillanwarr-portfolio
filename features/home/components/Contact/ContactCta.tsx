"use client"

import React, { useEffect, useState, useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useTranslations } from "next-intl"
import { CONTACT_METADATA } from "./constants"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Komponen ContactCta
 * Menampilkan seksi Call-to-Action utama yang terinspirasi dari referensi Iqmal & Oda:
 * - Live ticking WIB Clock untuk Surakarta, Indonesia
 * - Background watermark "COLLABORATE" dengan efek parallax subtil
 * - Headline monumental "LET'S WORK TOGETHER" / "MARI BEKERJA SAMA" dengan animasi reveal kata per kata (GSAP)
 * - Subtitle pengantar ketersediaan kolaborasi engineering
 * - Tombol interaktif Salin Email dengan tooltip "Email Copied! ✓"
 * - Tombol unduh Resume / CV
 */
export const ContactCta: React.FC = () => {
  const t = useTranslations("contact")
  const containerRef = useRef<HTMLDivElement>(null)
  const [timeString, setTimeString] = useState<string>("--:--:-- WIB")
  const [copied, setCopied] = useState<boolean>(false)

  // Live ticking clock untuk Surakarta, ID (Asia/Jakarta / WIB)
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date()
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
        setTimeString(`${formatter.format(now)} WIB`)
      } catch {
        const now = new Date()
        const hh = String(now.getHours()).padStart(2, "0")
        const mm = String(now.getMinutes()).padStart(2, "0")
        const ss = String(now.getSeconds()).padStart(2, "0")
        setTimeString(`${hh}:${mm}:${ss} WIB`)
      }
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Clipboard copy handler
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_METADATA.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${CONTACT_METADATA.email}`
    }
  }

  // GSAP scroll animations (respects prefers-reduced-motion + safe on fast scroll / #contact jump)
  useGSAP(
    () => {
      if (!containerRef.current) return
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".unified-hero-word",
          { y: 48, opacity: 0, scale: 0.9, rotateX: -22 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            stagger: 0.09,
            duration: 0.78,
            ease: "back.out(1.45)",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
              fastScrollEnd: true,
              invalidateOnRefresh: true,
            },
          }
        )

        gsap.to(".unified-watermark-text", {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
          y: -28,
          ease: "none",
        })
      })

      return () => mm.revert()
    },
    { scope: containerRef }
  )

  const headline = t("headline")
  const words = headline.split(" ")

  return (
    <div
      ref={containerRef}
      className="relative mb-16 flex flex-col items-center overflow-hidden text-center md:mb-24"
    >
      {/* Subtle Background Watermark "COLLABORATE" */}
      <div
        aria-hidden="true"
        className="unified-watermark-text pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex select-none justify-center overflow-hidden text-center opacity-100"
      >
        <span className="text-[17vw] font-black leading-none tracking-tighter text-[#18181B]/[0.03] lg:text-[18vw]">
          COLLABORATE
        </span>
      </div>

      {/* Live Clock & Location Status Bar */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2C465E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2C465E]" />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.26em] text-[#2C465E] uppercase sm:text-xs">
            {t("subheading")}
          </span>
        </div>

        <div className="font-mono text-xs tracking-widest text-[#6B6964] sm:text-sm">
          <span>{CONTACT_METADATA.timezoneCity}</span>
          <span className="mx-2 text-[#9E9B93]">/</span>
          <span className="tabular-nums font-semibold text-[#18181B]">
            {timeString}
          </span>
        </div>
      </div>

      {/* Bold Editorial Headline */}
      <h2 className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-serif text-5xl font-normal tracking-tight text-[#18181B] sm:text-7xl md:mt-12 md:text-8xl lg:text-9xl">
        {words.map((word, idx) => (
          <span
            key={idx}
            className="unified-hero-word inline-block will-change-transform"
          >
            {word}
          </span>
        ))}
      </h2>

      {/* Subtitle statement */}
      <p className="relative z-10 mt-4 max-w-xl font-mono text-xs leading-relaxed text-[#52525B] sm:text-sm">
        {t("description")}
      </p>

      {/* Interactive Action Buttons: Email Copy Pill & Download CV */}
      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 md:mt-10">
        {/* Email Copy Pill */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="group relative inline-flex items-center gap-3.5 rounded-full bg-[#18181B] py-3 pr-3 pl-6 text-[#FAF9F6] shadow-md transition-all duration-300 hover:bg-[#2C465E] hover:shadow-lg active:scale-95 sm:py-3.5 sm:pr-3.5 sm:pl-7 cursor-pointer"
          aria-label={`Copy email address ${CONTACT_METADATA.email}`}
        >
          <span className="font-mono text-xs tracking-tight sm:text-sm md:text-base">
            {CONTACT_METADATA.email}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF9F6] text-[#18181B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>

          {/* Copied Tooltip Badge */}
          <span
            className={`absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-[#2C465E] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#FAF9F6] uppercase shadow-lg transition-all duration-300 ${
              copied
                ? "scale-100 opacity-100"
                : "pointer-events-none scale-90 opacity-0"
            }`}
          >
            {t("actions.copied")} ✓
          </span>
        </button>

        {/* Download Resume / CV Pill */}
        <a
          href={CONTACT_METADATA.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-[#18181B]/30 bg-[#FFFFFF] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#18181B] uppercase transition-all duration-300 hover:border-[#2C465E] hover:bg-[#F5F4F0] hover:text-[#2C465E] sm:px-6 sm:py-3.5 sm:text-sm"
        >
          <span>{t("actions.resume")}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </div>
  )
}

export default ContactCta
