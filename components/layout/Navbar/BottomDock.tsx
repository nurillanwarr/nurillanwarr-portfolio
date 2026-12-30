"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion"
import { useLocale } from "next-intl"
import { usePathname, Link } from "@/i18n/navigation"
import { DOCK_ITEMS } from "./constants"
import { LanguagePill } from "./LanguagePill"

interface BottomDockProps {
  /** "number" = tampilkan 01–05 | "icon" = tampilkan ikon saja */
  mode?: "number" | "icon"
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const HOME_SECTIONS = [
  { id: "home", href: "/" },
  { id: "about", href: "/about" },
  { id: "projects", href: "/projects" },
  { id: "achievements", href: "/achievements" },
  { id: "contact", href: "/#contact" },
]

// Atur rasa gerakannya di sini: stiffness lebih kecil = lebih pelan
const DOCK_SPRING = { type: "spring" as const, stiffness: 120, damping: 22, mass: 1 }

const slide = (offset: { x?: number; y?: number }): Variants => ({
  hidden: { opacity: 0, ...offset },
  show: { opacity: 1, x: 0, y: 0, transition: DOCK_SPRING },
  exit: { opacity: 0, ...offset, transition: { duration: 0.3, ease: EASE } },
})

const INDICATOR_SPRING = { type: "spring" as const, stiffness: 170, damping: 26 }

const BOTTOM_VARIANTS = slide({ y: 96 })
const SIDE_VARIANTS = slide({ x: -96 })
const FADE_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
  exit: { opacity: 0 },
}

export function BottomDock({ mode = "icon" }: BottomDockProps) {
  const locale = useLocale() as "en" | "id"
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState<string | null>(null)
  const [pending, setPending] = useState<{ href: string; fromPath: string } | null>(null)
  // null = posisi belum diukur, supaya tidak "lompat" saat halaman dimuat
  const [isSide, setIsSide] = useState<boolean | null>(null)
  const [section, setSection] = useState("/")
  const clicked = pending && pending.fromPath === pathname ? pending.href : pathname
  const activeHref = pathname === "/" ? section : clicked

  useEffect(() => {
    if (pathname !== "/") return

    const updatePosition = () => {
      const hero = document.getElementById("home")
      if (!hero) {
        setIsSide(true)
        return
      }

      const y = window.scrollY
      const h = hero.offsetHeight
      // Dua ambang batas agar dock tidak berkedip di titik peralihan
      setIsSide((prev) => (prev ? y > h * 0.45 : y > h * 0.6))
    }

    const spy = () => {
      let current = "/"
      for (const { id, href } of HOME_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = href
      }
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      setSection(atBottom ? "/#contact" : current)
    }

    const onUpdate = () => {
      updatePosition()
      spy()
    }

    onUpdate()
    window.addEventListener("scroll", onUpdate, { passive: true })
    window.addEventListener("resize", onUpdate)
    return () => {
      window.removeEventListener("scroll", onUpdate)
      window.removeEventListener("resize", onUpdate)
    }
  }, [pathname])

  // Di halaman sub-rute (/projects, /about, /achievements) dock disembunyikan agar bersih
  if (pathname !== "/" || isSide === null) return null

  const side = isSide

  return (
    <nav aria-label="Primary Navigation" className="hidden lg:block">
      {/* Tanpa mode="wait": dock lama keluar sambil dock baru masuk */}
      <AnimatePresence initial={false}>
        <motion.div
          key={side ? "side" : "bottom"}
          variants={reduceMotion ? FADE_VARIANTS : side ? SIDE_VARIANTS : BOTTOM_VARIANTS}
          initial="hidden"
          animate="show"
          exit="exit"
          className={`pointer-events-none fixed inset-0 z-50 flex ${side ? "items-center justify-start pl-5" : "items-end justify-center pb-6"
            }`}
        >
          <div
            onMouseLeave={() => setHovered(null)}
            className={`pointer-events-auto flex items-center rounded-full border border-[#18181B]/10 bg-[#FFFFFF]/90 p-1.5 shadow-[0_10px_30px_rgba(24,24,27,0.10)] backdrop-blur-md ${side ? "flex-col gap-1.5" : "flex-row gap-1"
              }`}
          >
            {DOCK_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = activeHref === item.href
              const isHovered = hovered === item.num
              const showInlineLabel = !side && (isHovered || isActive)

              return (
                <Link
                  key={item.num}
                  href={item.href}
                  data-dock-item="true"
                  aria-label={item.label[locale]}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setPending({ href: item.href, fromPath: pathname })}
                  onMouseEnter={() => setHovered(item.num)}
                  onFocus={() => setHovered(item.num)}
                  onBlur={() => setHovered(null)}
                  className={`relative flex h-10 items-center justify-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#3B5B78] ${side ? "w-10" : "min-w-10 px-3"
                    } ${isActive ? "text-[#FFFFFF]" : "text-[#52525B] hover:text-[#18181B]"}`}
                >
                  {/* Latar aktif meluncur antar menu */}
                  {isActive && (
                    <motion.span
                      layoutId={side ? "dock-active-side" : "dock-active-bottom"}
                      transition={INDICATOR_SPRING}
                      className="absolute inset-0 rounded-full bg-[#18181B]"
                    />
                  )}
                  {!isActive && isHovered && (
                    <span className="absolute inset-0 rounded-full bg-[#ECEBE6]" />
                  )}

                  <span className="relative z-10 flex items-center">
                    {mode === "number" ? (
                      <span className="font-mono text-xs font-semibold">{item.num}</span>
                    ) : (
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                    )}

                    <AnimatePresence initial={false}>
                      {showInlineLabel && (
                        <motion.span
                          initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                          animate={{ width: "auto", opacity: 1, marginLeft: 8 }}
                          exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden whitespace-nowrap text-xs font-medium"
                        >
                          {item.label[locale]}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>

                  {/* Mode samping: label jadi tooltip, lebar rail tetap */}
                  <AnimatePresence>
                    {side && isHovered && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="pointer-events-none absolute left-full ml-4 whitespace-nowrap rounded-lg bg-[#18181B] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] shadow-lg"
                      >
                        {item.label[locale]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              )
            })}

            <span
              aria-hidden="true"
              className={side ? "h-px w-5 bg-[#18181B]/10" : "mx-1 h-5 w-px bg-[#18181B]/10"}
            />

            <LanguagePill orientation={side ? "side" : "bottom"} />
          </div>
        </motion.div>
      </AnimatePresence>
    </nav>
  )
}