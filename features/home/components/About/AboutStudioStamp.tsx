"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { STUDIO_STAMP_CONFIG } from "./constants"

/**
 * Komponen AboutStudioStamp (Evolved -> Software Systems Telemetry Ring)
 * Menggantikan kompas matahari arsitek bangunan menjadi diagram orbit
 * lapisan sistem (WEB · API · IOT · AI) yang berputar mulus mengikuti scroll.
 */
export const AboutStudioStamp: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const stampRef = useRef<HTMLDivElement>(null)
  const [maxTravel, setMaxTravel] = useState(140)

  useEffect(() => {
    const track = trackRef.current
    const stamp = stampRef.current
    if (!track || !stamp) return

    const updateBounds = () => {
      const travel = Math.max(0, track.offsetHeight - stamp.offsetHeight - 8)
      setMaxTravel(travel)
    }

    updateBounds()
    const observer = new ResizeObserver(updateBounds)
    observer.observe(track)
    observer.observe(stamp)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 25%"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  })

  const translateY = useTransform(smoothProgress, [0, 1], [0, maxTravel])
  const ringRotate = useTransform(smoothProgress, [0, 1], [0, 180])

  return (
    <div ref={trackRef} className="hidden lg:col-span-2 lg:block">
      <div className="relative h-full">
        <motion.div
          ref={stampRef}
          style={{ y: translateY }}
          className="inline-flex flex-col items-start space-y-3 will-change-transform"
        >
          {/* SVG Diagram Orbit Sistem Perangkat Lunak (WEB · API · IOT · AI) */}
          <svg
            width="96"
            height="96"
            viewBox="0 0 100 100"
            fill="none"
            className="overflow-visible text-[#18181B]"
            aria-label="Anwar.dev Software Systems Node Diagram"
          >
            {/* Ring Luar Statis */}
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.18"
            />
            {/* Ring Orbit Berputar Mengikuti Scroll */}
            <motion.g
              style={{
                rotate: ringRotate,
                transformOrigin: "50px 50px",
              }}
            >
              <circle
                cx="50"
                cy="50"
                r="32"
                stroke="#3B5B78"
                strokeWidth="1"
                strokeDasharray="3 4"
                strokeOpacity="0.65"
              />
              <circle cx="50" cy="18" r="3.5" fill="#3B5B78" />
              <circle cx="82" cy="50" r="3" fill="#8C7A6B" />
              <circle cx="50" cy="82" r="3.5" fill="#18181B" />
              <circle cx="18" cy="50" r="3" fill="#2F7D57" />
            </motion.g>

            {/* Inti Sistem — Geometric A Mark */}
            <rect
              x="38"
              y="38"
              width="24"
              height="24"
              rx="6"
              fill="#18181B"
            />
            <path
              d="M50 43L56.5 56H53.3L50 49.2L46.7 56H43.5L50 43Z"
              fill="#FFFFFF"
            />
            <circle cx="50" cy="54.2" r="1.6" fill="#93C5FD" />

            {/* Label Domain */}
            <text x="50" y="9" textAnchor="middle" className="fill-[#71717A] font-mono text-[6.5px] font-semibold">
              WEB
            </text>
            <text x="95" y="52" textAnchor="middle" className="fill-[#71717A] font-mono text-[6.5px] font-semibold">
              AI
            </text>
            <text x="50" y="96" textAnchor="middle" className="fill-[#71717A] font-mono text-[6.5px] font-semibold">
              API
            </text>
            <text x="5" y="52" textAnchor="middle" className="fill-[#71717A] font-mono text-[6.5px] font-semibold">
              IOT
            </text>
          </svg>

          <div className="space-y-0.5 pl-1">
            <div className="font-mono text-[9px] font-semibold tracking-[0.18em] uppercase text-[#3B5B78]">
              {STUDIO_STAMP_CONFIG.code}
            </div>
            <p className="font-mono text-[10px] leading-relaxed tracking-[0.14em] uppercase text-[#71717A]">
              {STUDIO_STAMP_CONFIG.line1}
              <br />
              {STUDIO_STAMP_CONFIG.line2}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutStudioStamp
