/**
 * @file PageTransition.tsx
 * @description Komponen pembungkus animasi transisi antar halaman.
 * Menggunakan Framer Motion untuk memberikan efek animasi lingkaran (circle clip-path)
 * berpalet arsitektural saat pengguna berpindah antar halaman.
 * @returns {JSX.Element | null} Elemen wrapper halaman utama
 */

"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react"
import { usePathname, useRouter } from "next/navigation"
import React, { useCallback, useEffect, useRef, useState } from "react"

type TransitionPhase = "idle" | "covering" | "revealing"

const transitionEase = [0.76, 0, 0.24, 1] as const
const DOCK_ORIGIN = "50% calc(100% - 44px)"

interface PageTransitionProps {
  children: React.ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname()
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()

  const [phase, setPhase] = useState<TransitionPhase>("idle")
  const [origin, setOrigin] = useState<string>(DOCK_ORIGIN)

  const originPathRef = useRef(pathname)
  const targetHrefRef = useRef<string | null>(null)
  const targetHashRef = useRef<string>("")
  const isSameDocHashRef = useRef<boolean>(false)

  useEffect(() => {
    if (phase !== "idle") return

    const handleInternalNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        prefersReducedMotion
      ) {
        return
      }

      const target = event.target
      if (!(target instanceof Element)) return

      const anchor = target.closest("a")
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        anchor.dataset.noPageTransition === "true"
      ) {
        return
      }

      const anchorTarget = anchor.getAttribute("target")
      if (anchorTarget && anchorTarget !== "_self") return

      const rawHref = anchor.getAttribute("href")
      if (!rawHref || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return

      const currentUrl = new URL(window.location.href)
      const destination = new URL(
        rawHref,
        rawHref.startsWith("/") ? currentUrl.origin : currentUrl,
      )
      if (
        destination.origin !== window.location.origin ||
        !["http:", "https:"].includes(destination.protocol) ||
        /\.[a-z0-9]+$/i.test(destination.pathname)
      ) {
        return
      }

      const normalizePath = (p: string) => p.replace(/\/+$/, "") || "/"
      const curPath = normalizePath(currentUrl.pathname)
      const destPath = normalizePath(destination.pathname)
      const isLocaleHome = /^\/(en|id)$/.test(curPath)

      const isSameDocument =
        (curPath === destPath || (isLocaleHome && destPath === "/")) &&
        destination.search === currentUrl.search

      const isFromDock = anchor.dataset.dockItem === "true"

      if (isSameDocument && !(isFromDock && destination.hash)) return

      event.preventDefault()
      event.stopPropagation()

      const rect = anchor.getBoundingClientRect()
      const cx = Math.round(rect.left + rect.width / 2)
      const cy = Math.round(rect.top + rect.height / 2)
      setOrigin(`${cx}px ${cy}px`)

      originPathRef.current = pathname
      targetHrefRef.current = `${destination.pathname}${destination.search}${destination.hash}`
      targetHashRef.current = destination.hash
      isSameDocHashRef.current = isSameDocument && Boolean(destination.hash)

      window.dispatchEvent(new Event("route-change-start"))
      setPhase("covering")
    }

    document.addEventListener("click", handleInternalNavigation, true)
    return () => document.removeEventListener("click", handleInternalNavigation, true)
  }, [pathname, phase, prefersReducedMotion])

  useEffect(() => {
    if (phase !== "covering" || pathname === originPathRef.current) return
    const frame = window.requestAnimationFrame(() => setPhase("revealing"))
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, phase])

  const handleAnimationComplete = useCallback(() => {
    if (phase === "covering") {
      if (isSameDocHashRef.current && targetHashRef.current) {
        const targetId = decodeURIComponent(targetHashRef.current.replace(/^#/, ""))
        const el = document.getElementById(targetId)
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 64
          window.scrollTo({ top, behavior: "instant" as ScrollBehavior })
        }
        window.history.replaceState(null, "", targetHashRef.current)
        isSameDocHashRef.current = false
        setPhase("revealing")
        return
      }

      const targetHref = targetHrefRef.current
      if (!targetHref) {
        setPhase("idle")
        return
      }
      router.push(targetHref, { scroll: !targetHashRef.current })
      return
    }

    if (phase === "revealing") {
      targetHrefRef.current = null
      targetHashRef.current = ""
      isSameDocHashRef.current = false
      originPathRef.current = pathname
      setPhase("idle")
    }
  }, [pathname, phase, router])

  return (
    <>
      {children}

      <LazyMotion features={domAnimation}>
        {phase !== "idle" && (
          <m.div
            key={origin}
            aria-hidden="true"
            data-page-transition
            className="fixed inset-0 z-[90] bg-[#A3724B]"
            initial={{ clipPath: `circle(0vmax at ${origin})` }}
            animate={{
              clipPath:
                phase === "covering"
                  ? `circle(150vmax at ${origin})`
                  : "circle(0vmax at 50% 0%)",
            }}
            transition={{
              duration: phase === "covering" ? 0.55 : 0.6,
              ease: transitionEase,
            }}
            onAnimationComplete={handleAnimationComplete}
            style={{
              pointerEvents: "auto",
              willChange: "clip-path",
            }}
          />
        )}
      </LazyMotion>
    </>
  )
}