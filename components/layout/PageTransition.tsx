"use client"

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react"
import { usePathname, useRouter } from "next/navigation"
import { useLocale } from "next-intl"
import React, { useCallback, useEffect, useRef, useState } from "react"

type TransitionPhase = "idle" | "covering" | "revealing"

const transitionEase = [0.76, 0, 0.24, 1] as const
const DOCK_ORIGIN = "50% calc(100% - 44px)"

function getDestinationLabel(href: string, isId: boolean): string {
  const [rawPath, hash] = href.split("#")
  if (hash === "contact") return isId ? "Kontak" : "Contact"
  if (hash === "projects") return isId ? "Proyek" : "Projects"
  if (hash === "achievements") return isId ? "Prestasi" : "Achievements"
  if (hash === "about") return isId ? "Tentang" : "About"

  const clean = rawPath.replace(/^\/(en|id)(?=\/|$)/, "").replace(/\/+$/, "") || "/"
  if (clean === "/") return isId ? "Beranda" : "Home"
  if (clean === "/about") return isId ? "Tentang" : "About"
  if (clean === "/projects") return isId ? "Proyek" : "Projects"
  if (clean.startsWith("/projects/")) return isId ? "Studi Kasus" : "Case Study"
  if (clean === "/achievements") return isId ? "Prestasi" : "Achievements"
  if (clean === "/inspirations") return isId ? "Inspirasi" : "Inspirations"
  return "Anwar.dev"
}

interface PageTransitionProps {
  children: React.ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname()
  const router = useRouter()
  const locale = useLocale()
  const isId = locale === "id"
  const prefersReducedMotion = useReducedMotion()

  const [phase, setPhase] = useState<TransitionPhase>("idle")
  const [origin, setOrigin] = useState<string>(DOCK_ORIGIN)
  const [destLabel, setDestLabel] = useState<string>("Anwar.dev")
  const [progress, setProgress] = useState<number>(0)

  const originPathRef = useRef(pathname)
  const targetHrefRef = useRef<string | null>(null)
  const targetHashRef = useRef<string>("")
  const isSameDocHashRef = useRef<boolean>(false)

  // Animasi progress sinkron (sapuan teks + bar bawah ujung ke ujung)
  useEffect(() => {
    if (phase === "idle") return

    let rafId = 0
    const start = performance.now()

    if (phase === "covering") {
      const tick = (now: number) => {
        const elapsed = now - start
        // Melaju halus ke 88% sembari menunggu rute selesai dirender
        const next = 88 * (1 - Math.exp(-elapsed / 420))
        setProgress(next)
        rafId = window.requestAnimationFrame(tick)
      }
      rafId = window.requestAnimationFrame(tick)
    } else if (phase === "revealing") {
      setProgress(100)
    }

    return () => window.cancelAnimationFrame(rafId)
  }, [phase])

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

      const fullTarget = `${destination.pathname}${destination.search}${destination.hash}`
      originPathRef.current = pathname
      targetHrefRef.current = fullTarget
      targetHashRef.current = destination.hash
      isSameDocHashRef.current = isSameDocument && Boolean(destination.hash)
      setDestLabel(getDestinationLabel(fullTarget, isId))
      setProgress(0)

      window.dispatchEvent(new Event("route-change-start"))
      setPhase("covering")
    }

    document.addEventListener("click", handleInternalNavigation, true)
    return () => document.removeEventListener("click", handleInternalNavigation, true)
  }, [isId, pathname, phase, prefersReducedMotion])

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
      setProgress(0)
      setPhase("idle")
    }
  }, [pathname, phase, router])

  const clipRight = Math.max(0, 100 - progress).toFixed(2)

  return (
    <>
      {children}

      <LazyMotion features={domAnimation}>
        {phase !== "idle" && (
          <m.div
            key={origin}
            aria-hidden="true"
            data-page-transition
            className="fixed inset-0 z-[90] flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#F5F4F0] px-5 text-[#18181B]"
            initial={{ clipPath: `circle(0vmax at ${origin})` }}
            animate={{
              clipPath:
                phase === "covering"
                  ? `circle(150vmax at ${origin})`
                  : "circle(0vmax at 50% 0%)",
            }}
            transition={{
              duration: phase === "covering" ? 0.44 : 0.48,
              ease: transitionEase,
            }}
            onAnimationComplete={handleAnimationComplete}
            style={{
              pointerEvents: "auto",
              willChange: "clip-path",
            }}
          >
            {/* Grid teknik tipis menyatu dengan tema kertas hangat #F5F4F0 */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.45]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(24,24,27,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.035) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Tengah: Nama halaman tujuan terisi tinta kiri -> kanan mengikuti loading bar */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === "covering" ? 1 : 0,
                y: phase === "covering" ? 0 : -14,
              }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 select-none text-center"
            >
              <p className="font-serif text-[clamp(2.5rem,10vw,5.25rem)] font-normal italic leading-none tracking-[-0.02em] text-[#18181B]/14">
                {destLabel}
                <span className="not-italic">.</span>
              </p>
              <p
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${clipRight}% 0 0)` }}
                className="pointer-events-none absolute inset-0 font-serif text-[clamp(2.5rem,10vw,5.25rem)] font-normal italic leading-none tracking-[-0.02em] text-[#18181B]"
              >
                {destLabel}
                <span className="not-italic text-[#3B5B78]">.</span>
              </p>
            </m.div>

            {/* Full-bleed loading bar ujung kiri ke ujung kanan di tepi bawah layar (identik dengan InitialPreloader) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1.5 w-full bg-[#18181B]/14">
              <div
                className="h-full bg-[#3B5B78] transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </m.div>
        )}
      </LazyMotion>
    </>
  )
}
