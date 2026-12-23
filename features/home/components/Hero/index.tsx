"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { HeroActions } from "./HeroActions"
import { HeroBadge } from "./HeroBadge"
import { HeroFooterStrip } from "./HeroFooterStrip"
import { HeroHeadline } from "./HeroHeadline"
import { HeroPortrait } from "./HeroPortrait"
import { HeroThreeCanvas } from "./HeroThreeCanvas"

/**
 * Komponen HeroSection (Open-Canvas Quiet Systems + Three.js + GSAP Parallax)
 * Menggabungkan ruang napas lega Alvalens, ketenangan editorial Iqmal, dan
 * kedalaman 3D Kinetic System Core yang halus langsung di atas kanvas #F5F4F0.
 */
export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const textColRef = useRef<HTMLDivElement>(null)
  const portraitColRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return

      if (portraitColRef.current) {
        gsap.to(portraitColRef.current, {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        })
      }

      if (textColRef.current) {
        gsap.to(textColRef.current, {
          y: -12,
          opacity: 0.82,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        })
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[1440px] scroll-mt-24 overflow-hidden px-4 pt-3 pb-10 md:px-8 md:pt-5 lg:flex lg:min-h-[calc(100svh-5.5rem)] lg:flex-col lg:justify-between lg:px-12 lg:pb-12"
    >
      {/* Ambient Three.js 3D Kinetic System Core di sisi kanan kanvas terbuka */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <HeroThreeCanvas />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-[#F5F4F0] via-[#F5F4F0]/88 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F5F4F0] to-transparent"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <HeroBadge />

        <div className="my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
          <div ref={textColRef} className="will-change-transform lg:col-span-7">
            <HeroHeadline />
            <HeroActions />
          </div>

          <div ref={portraitColRef} className="will-change-transform lg:col-span-5">
            <HeroPortrait />
          </div>
        </div>

        <HeroFooterStrip />
      </div>
    </section>
  )
}

export default HeroSection
