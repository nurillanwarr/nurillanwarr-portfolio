"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { DOCK_ITEMS } from "./constants"
import { LanguagePill } from "./LanguagePill"
import { SITE_CONFIG } from "@/configs/site"

const DRAWER_SOCIALS = [
  { label: "RESUME", href: "/resume.pdf", external: true },
  { label: "GITHUB", href: SITE_CONFIG.socials.github, external: true },
  { label: "LINKEDIN", href: SITE_CONFIG.socials.linkedin, external: true },
  { label: "INSTAGRAM", href: SITE_CONFIG.socials.instagram, external: true },
]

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
          aria-label="Mobile Navigation"
        >
          {/* Backdrop Liquid Glass Blur — konten halaman di kiri tetap terlihat samar */}
          <motion.button
            type="button"
            aria-label="Close menu backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="absolute inset-0 bg-[#EBE3D7]/30 backdrop-blur-md backdrop-saturate-125"
          />

          {/* Panel Kanan Penuh (Full-Height Obsidian ala iqmal.dev) */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-[74%] max-w-md flex-col justify-between bg-[#181816] px-7 pt-24 pb-8 text-[#FAF6F0] shadow-2xl sm:w-[54%] sm:px-10"
          >
            {/* Daftar Menu Kapital Besar (Kiri) + Nomor 01..06 (Kanan) */}
            <nav aria-label="Mobile Links" className="my-auto">
              <ul className="space-y-2.5 sm:space-y-3">
                {DOCK_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.num}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.06 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between py-1 transition-colors"
                    >
                      <span className="font-sans text-2xl font-bold tracking-tight text-[#FAF6F0] uppercase transition-colors group-hover:text-[#A3724B] sm:text-3xl">
                        {item.label[locale]}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#FAF6F0]/45 transition-colors group-hover:text-[#A3724B]">
                        {item.num}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Footer: SOCIALS (Resume, GitHub, LinkedIn, Instagram) + Language Switcher */}
            <div className="space-y-5 border-t border-[#FAF6F0]/12 pt-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#FAF6F0]/45 uppercase">
                  SOCIALS
                </p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2">
                  {DRAWER_SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#FAF6F0]/80 uppercase transition-colors hover:text-[#A3724B]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#FAF6F0]/10 pt-4">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#FAF6F0]/45 uppercase">
                  {locale === "id" ? "BAHASA" : "LANGUAGE"}
                </span>
                <LanguagePill dark />
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

export default MobileLiquidDrawer
