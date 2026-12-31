"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { DOCK_ITEMS } from "./constants"
import { LanguagePill } from "./LanguagePill"
import { SITE_CONFIG } from "@/configs/site"

const DRAWER_SOCIALS = [
  { label: "RESUME", href: "/resume.pdf" },
  { label: "GITHUB", href: SITE_CONFIG.socials.github },
  { label: "LINKEDIN", href: SITE_CONFIG.socials.linkedin },
  { label: "INSTAGRAM", href: SITE_CONFIG.socials.instagram },
]

// Palet tirai berlapis (prelayers) khas N28/Labs: Vellum -> Tembaga -> Grafit
const PRELAYER_COLORS = ["#F5F4F0", "#3B5B78", "#2C2B28"]
const POWER4_OUT = [0.16, 1, 0.3, 1] as const

export function MobileLiquidDrawer({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const locale = useLocale() as "en" | "id"

  useEffect(() => {
    if (!open) return
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onEsc)
    return () => window.removeEventListener("keydown", onEsc)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          id="mobile-liquid-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "id" ? "Navigasi Mobile" : "Mobile Navigation"}
        >
          {/* Backdrop Liquid Glass Blur — konten halaman di belakang tetap terlihat samar */}
          <motion.button
            type="button"
            aria-label={locale === "id" ? "Tutup latar menu" : "Close menu backdrop"}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[#F5F4F0]/35 backdrop-blur-md backdrop-saturate-125"
          />

          {/* 3 Lapisan Tirai Berurutan */}
          {PRELAYER_COLORS.map((color, i) => (
            <motion.div
              key={color}
              aria-hidden="true"
              initial={{ x: "100%" }}
              animate={{
                x: "0%",
                transition: { duration: 0.48, delay: i * 0.055, ease: POWER4_OUT },
              }}
              exit={{
                x: "100%",
                transition: { duration: 0.42, delay: (PRELAYER_COLORS.length - 1 - i) * 0.04, ease: POWER4_OUT },
              }}
              style={{ backgroundColor: color }}
              className="pointer-events-none absolute inset-y-0 right-0 w-[76%] max-w-md sm:w-[54%]"
            />
          ))}

          {/* Panel Utama Tinta Arsitektur (#18181B) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{
              x: "0%",
              transition: { duration: 0.56, delay: 0.16, ease: POWER4_OUT },
            }}
            exit={{
              x: "100%",
              transition: { duration: 0.44, delay: 0, ease: POWER4_OUT },
            }}
            className="absolute inset-y-0 right-0 flex w-[76%] max-w-md flex-col justify-between border-l border-[#3B5B78]/25 bg-[#18181B] px-7 pt-24 pb-8 text-[#FFFFFF] shadow-2xl sm:w-[54%] sm:px-10"
          >
            {/* Daftar Menu: Masked Upward Reveal */}
            <nav aria-label={locale === "id" ? "Tautan Mobile" : "Mobile Links"} className="my-auto">
              <ul className="space-y-2.5 sm:space-y-3">
                {DOCK_ITEMS.map((item, idx) => (
                  <li
                    key={item.num}
                    className="relative overflow-hidden py-0.5"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between"
                    >
                      <motion.span
                        initial={{ y: "140%", rotate: 6 }}
                        animate={{ y: "0%", rotate: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.24 + idx * 0.06,
                          ease: POWER4_OUT,
                        }}
                        className="inline-block origin-bottom-left font-sans text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase transition-colors group-hover:text-[#93C5FD] sm:text-3xl"
                      >
                        {item.label[locale]}
                      </motion.span>

                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.3 + idx * 0.05,
                        }}
                        className="font-mono text-[10px] tracking-[0.2em] text-[#93C5FD]/80 transition-opacity group-hover:opacity-100"
                      >
                        {item.num}
                      </motion.span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Footer: SOCIALS (stagger y: 20 -> 0) + Pengalih Bahasa */}
            <div className="space-y-5 border-t border-[#FFFFFF]/12 pt-5">
              <div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: 0.45 }}
                  className="font-mono text-[10px] tracking-[0.22em] text-[#3B5B78] uppercase"
                >
                  {locale === "id" ? "SOSIAL" : "SOCIALS"}
                </motion.p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
                  {DRAWER_SOCIALS.map((social, idx) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 12, opacity: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.48 + idx * 0.06,
                        ease: POWER4_OUT,
                      }}
                      className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FFFFFF]/80 uppercase transition-colors hover:text-[#3B5B78]"
                    >
                      {social.label}
                    </motion.a>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.56 }}
                className="flex items-center justify-between border-t border-[#FFFFFF]/10 pt-4"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#FFFFFF]/45 uppercase">
                  {locale === "id" ? "BAHASA" : "LANGUAGE"}
                </span>
                <LanguagePill dark />
              </motion.div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export default MobileLiquidDrawer
