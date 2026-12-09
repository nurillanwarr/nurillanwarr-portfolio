"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ChevronUp, Loader2 } from "lucide-react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"

const LOCALES = [
  { code: "en", label: "English", flag: "/flag/en.svg" },
  { code: "id", label: "Indonesia", flag: "/flag/id.svg" },
] as const

const POPOVER_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 28,
  mass: 0.75,
}

export function LanguagePill({ dark = false }: { dark?: boolean }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [hoveredCode, setHoveredCode] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const ref = useRef<HTMLDivElement>(null)

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0]

  useEffect(() => {
    if (!open) return
    const onOutside = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("pointerdown", onOutside)
    window.addEventListener("keydown", onEsc)
    return () => {
      document.removeEventListener("pointerdown", onOutside)
      window.removeEventListener("keydown", onEsc)
    }
  }, [open])

  const selectLocale = (next: "en" | "id") => {
    setOpen(false)
    if (next === locale) return
    window.dispatchEvent(
      new CustomEvent("language-change-start", { detail: { locale: next } })
    )
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div ref={ref} className="relative [perspective:800px]">
      {/* Trigger Pill — responsif & taktil saat ditekan tanpa efek membesar berlebihan */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        aria-expanded={open}
        aria-label="Pilih bahasa"
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.12 }}
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-3 font-mono text-xs font-semibold uppercase transition-colors duration-200 disabled:opacity-60 ${dark
            ? "border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] hover:bg-[#FAF6F0]/18"
            : open
              ? "border border-[#A3724B] bg-[#F2ECE1] text-[#1C1C1A]"
              : "border border-[#1C1C1A]/15 bg-[#FAF6F0] text-[#1C1C1A] hover:border-[#A3724B]"
          }`}
      >
        {isPending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#A3724B]" />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.code}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2"
            >
              <Image
                src={current.flag}
                alt={current.label}
                width={16}
                height={16}
                className="h-4 w-4 rounded-full object-cover ring-1 ring-[#1C1C1A]/15"
              />
              <span>{current.code}</span>
            </motion.span>
          </AnimatePresence>
        )}

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="inline-flex items-center justify-center"
        >
          <ChevronUp
            className={`h-3.5 w-3.5 transition-colors duration-200 ${open ? "text-[#A3724B]" : "text-[#736E65]"
              }`}
          />
        </motion.span>
      </motion.button>

      {/* Popover — membuka mulus dengan fisika pegas + lipatan perspektif ringan */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{
              opacity: 0,
              y: 6,
              scale: 0.97,
              rotateX: 8,
              transition: { duration: 0.15, ease: [0.4, 0, 1, 1] },
            }}
            transition={POPOVER_SPRING}
            style={{ transformOrigin: "bottom right" }}
            onMouseLeave={() => setHoveredCode(null)}
            className={`absolute right-0 bottom-full mb-3 w-42 overflow-hidden rounded-2xl border p-1.5 shadow-[0_14px_34px_rgba(28,28,26,0.16)] will-change-transform ${dark
                ? "border-[#FAF6F0]/20 bg-[#1C1C1A] text-[#FAF6F0]"
                : "border-[#1C1C1A]/25 bg-[#FAF6F0] text-[#1C1C1A]"
              }`}
          >
            {LOCALES.map((item) => {
              const active = item.code === locale
              const isHovered = hoveredCode === item.code

              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => selectLocale(item.code)}
                  onMouseEnter={() => setHoveredCode(item.code)}
                  className={`relative flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors duration-150 ${active
                      ? "text-[#FAF6F0]"
                      : dark
                        ? "text-[#FAF6F0]/80"
                        : "text-[#1C1C1A]/85"
                    }`}
                >
                  {/* Sorotan hover yang meluncur mulus antar item */}
                  {isHovered && !active && (
                    <motion.span
                      layoutId={dark ? "lang-hover-dark" : "lang-hover-light"}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-xl ${dark ? "bg-[#FAF6F0]/10" : "bg-[#1C1C1A]/8"
                        }`}
                    />
                  )}

                  {/* Latar item aktif */}
                  {active && (
                    <span
                      className={`absolute inset-0 rounded-xl ${dark ? "bg-[#FAF6F0]/18" : "bg-[#1C1C1A]"
                        }`}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2">
                    <Image
                      src={item.flag}
                      alt={item.label}
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    <span>{item.label}</span>
                  </span>

                  {active && (
                    <Check className="relative z-10 h-3.5 w-3.5 text-[#A3724B]" />
                  )}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguagePill