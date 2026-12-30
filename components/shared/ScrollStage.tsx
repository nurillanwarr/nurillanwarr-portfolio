"use client"

import React, { useRef } from "react"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"

interface ScrollStageProps {
  children: React.ReactNode
  className?: string
  /**
   * "tilt": pop-in/out dengan kedalaman 3D perspective pitch + scale spring
   * "splash": aperture clip-path splash (membuka & menutup seperti tirai panggung)
   */
  variant?: "tilt" | "splash"
  /** Jarak geser masuk dari bawah (px) */
  enterY?: number
  /** Jarak geser keluar ke atas (px) */
  exitY?: number
  /** Nonaktifkan animasi keluar (mis. untuk seksi paling bawah halaman) */
  disableExit?: boolean
}

const SPRING = { stiffness: 165, damping: 20, mass: 0.4 }

/**
 * ScrollStage — Animasi masuk & keluar ekspresif berbasis posisi scroll:
 * - Variant "tilt": 3D perspective pitch (rotateX) + scale pop + glide in/out
 * - Variant "splash": clip-path aperture splash + scale pop + rounded morph
 */
export const ScrollStage: React.FC<ScrollStageProps> = ({
  children,
  className = "",
  variant = "tilt",
  enterY = 84,
  exitY = -64,
  disableExit = false,
}) => {
  const triggerRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  const { scrollYProgress: rawEnter } = useScroll({
    target: triggerRef,
    offset: ["start 96%", "start 52%"],
  })

  const { scrollYProgress: rawExit } = useScroll({
    target: triggerRef,
    offset: ["end 44%", "end 2%"],
  })

  const enter = useSpring(rawEnter, SPRING)
  const exit = useSpring(rawExit, SPRING)

  const opacity = useTransform([enter, exit], ([e, x]: number[]) => {
    if (disableExit) return Math.min(1, e * 1.15)
    return Math.max(0, Math.min(1, e * 1.15 * (1 - x * 0.94)))
  })

  const y = useTransform([enter, exit], ([e, x]: number[]) => {
    const inOffset = (1 - e) * enterY
    const outOffset = disableExit ? 0 : x * exitY
    return inOffset + outOffset
  })

  const scale = useTransform([enter, exit], ([e, x]: number[]) => {
    const inScale = variant === "splash" ? 0.89 + e * 0.11 : 0.92 + e * 0.08
    const outScale = disableExit ? 1 : 1 - x * (variant === "splash" ? 0.08 : 0.065)
    return inScale * outScale
  })

  const rotateX = useTransform([enter, exit], ([e, x]: number[]) => {
    if (variant === "splash") return 0
    const inPitch = (1 - e) * 7.5
    const outPitch = disableExit ? 0 : -x * 6
    return inPitch + outPitch
  })

  const clipPath = useTransform([enter, exit], ([e, x]: number[]) => {
    if (variant !== "splash") return "none"
    const inInsetY = (1 - e) * 9
    const inInsetX = (1 - e) * 4.5
    const outInsetY = disableExit ? 0 : x * 7
    const outInsetX = disableExit ? 0 : x * 3.5
    const topBottom = Math.max(0, inInsetY + outInsetY).toFixed(2)
    const leftRight = Math.max(0, inInsetX + outInsetX).toFixed(2)
    const radius = Math.round(24 + (1 - e) * 20 + (disableExit ? 0 : x * 16))
    return `inset(${topBottom}% ${leftRight}% ${topBottom}% ${leftRight}% round ${radius}px)`
  })

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <div ref={triggerRef} className={`overflow-x-clip [perspective:1200px] ${className}`}>
      <motion.div
        style={{
          opacity,
          y,
          scale,
          rotateX,
          clipPath: variant === "splash" ? clipPath : undefined,
          transformOrigin: "50% 45%",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}

export default ScrollStage
