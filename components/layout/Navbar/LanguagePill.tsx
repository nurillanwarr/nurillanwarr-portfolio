"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ChevronUp, Loader2 } from "lucide-react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"

interface LanguagePillProps {
  dark?: boolean
  orientation?: "bottom" | "side" | "top"
}

const LOCALES = [
  { code: "en", label: "English", flag: "/flag/en.svg" },
  { code: "id", label: "Indonesia", flag: "/flag/id.svg" },
] as const

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function LanguagePill({ dark = false, orientation = "bottom" }: LanguagePillProps) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const ref = useRef<HTMLDivElement>(null)

  const isSide = orientation === "side"
  const isTop = orientation === "top"
  const current = LOCALES.find((item) => item.code === locale) ?? LOCALES[0]

  useEffect(() => {
    if (!open) return

    const onOutside = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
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
    window.dispatchEvent(new CustomEvent("language-change-start", { detail: { locale: next } }))
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div ref={ref} className="relative">
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        disabled={isPending}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={locale === "id" ? "Pilih bahasa" : "Change language"}
        whileTap={{ scale: 0.96 }}
        className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full font-mono text-xs font-semibold uppercase outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#3B5B78] disabled:opacity-60 ${isSide ? "w-10" : "px-3"
          } ${dark
            ? "bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF]/20"
            : open
              ? "bg-[#ECEBE6] text-[#18181B]"
              : "text-[#18181B] hover:bg-[#ECEBE6]"
          }`}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin text-[#3B5B78]" />
        ) : (
          <>
            <Image
              src={current.flag}
              alt={current.label}
              width={20}
              height={20}
              className="h-5 w-5 rounded-full object-cover ring-1 ring-[#18181B]/15"
            />
            {!isSide && <span>{current.code}</span>}
          </>
        )}

        {!isSide && (
          <motion.span
            animate={{ rotate: isTop ? (open ? 0 : 180) : (open ? 180 : 0) }}
            transition={{ duration: 0.35, ease: EASE }}
            className="inline-flex"
          >
            <ChevronUp className="h-3.5 w-3.5 text-[#71717A]" />
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, x: isSide ? -8 : 0, y: isSide ? 0 : isTop ? -8 : 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: isSide ? -6 : 0, y: isSide ? 0 : isTop ? -6 : 6 }}
            transition={{ duration: 0.3, ease: EASE }}
            className={`absolute z-50 w-40 rounded-2xl border p-1.5 shadow-[0_14px_34px_rgba(24,24,27,0.14)] ${
              isSide
                ? "bottom-0 left-full ml-4"
                : isTop
                  ? "top-full right-0 mt-3"
                  : "bottom-full right-0 mb-4"
            } ${dark
                ? "border-[#FFFFFF]/20 bg-[#18181B] text-[#FFFFFF]"
                : "border-[#18181B]/10 bg-[#FFFFFF] text-[#18181B]"
              }`}
          >
            {LOCALES.map((item) => {
              const active = item.code === locale

              return (
                <button
                  key={item.code}
                  type="button"
                  role="menuitem"
                  onClick={() => selectLocale(item.code)}
                  disabled={isPending}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors duration-200 disabled:opacity-60 ${active
                      ? dark
                        ? "bg-[#FFFFFF]/20"
                        : "bg-[#18181B] text-[#FFFFFF]"
                      : dark
                        ? "hover:bg-[#FFFFFF]/10"
                        : "hover:bg-[#ECEBE6]"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <Image
                      src={item.flag}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    {item.label}
                  </span>
                  {active && <Check className="h-3.5 w-3.5" />}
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