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

export function LanguagePill({ dark = false }: { dark?: boolean }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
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
    window.dispatchEvent(new CustomEvent("language-change-start", { detail: { locale: next } }))
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div ref={ref} className="relative">
      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        aria-expanded={open}
        aria-label="Pilih bahasa"
        className={`inline-flex h-10 items-center gap-2 rounded-full px-3 font-mono text-xs font-semibold uppercase transition-all disabled:opacity-60 ${dark
            ? "border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] hover:bg-[#FAF6F0]/20"
            : "border border-[#1C1C1A]/15 bg-[#FAF6F0] text-[#1C1C1A] hover:border-[#A3724B]"
          }`}
      >
        {isPending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#A3724B]" />
        ) : (
          <Image
            src={current.flag}
            alt={current.label}
            width={16}
            height={16}
            className="h-4 w-4 rounded-full object-cover ring-1 ring-[#1C1C1A]/15"
          />
        )}
        <span>{current.code}</span>
        <ChevronUp
          className={`h-3.5 w-3.5 text-[#736E65] transition-transform duration-200 ${open ? "rotate-180 text-[#A3724B]" : ""
            }`}
        />
      </button>

      {/* Popover Bahasa Solid Arsitektural — membuka ke ATAS agar tidak terpotong di bawah layar */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute bottom-full right-0 mb-3 w-40 overflow-hidden rounded-2xl border p-1.5 shadow-[0_12px_30px_rgba(28,28,26,0.14)] ${dark
                ? "border-[#FAF6F0]/20 bg-[#1C1C1A] text-[#FAF6F0]"
                : "border-[#1C1C1A]/25 bg-[#FAF6F0] text-[#1C1C1A]"
              }`}
          >
            {LOCALES.map((item) => {
              const active = item.code === locale
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => selectLocale(item.code)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${active
                      ? dark
                        ? "bg-[#FAF6F0]/15 text-[#FAF6F0]"
                        : "bg-[#1C1C1A] text-[#FAF6F0]"
                      : dark
                        ? "text-[#FAF6F0]/75 hover:bg-[#FAF6F0]/10"
                        : "text-[#1C1C1A]/80 hover:bg-[#1C1C1A]/8"
                    }`}
                >
                  <span className="flex items-center gap-2">
                    <Image
                      src={item.flag}
                      alt={item.label}
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    <span>{item.label}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 text-[#A3724B]" />}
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