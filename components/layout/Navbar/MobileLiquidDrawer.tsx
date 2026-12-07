"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { DOCK_ITEMS } from "./constants"
import { LanguagePill } from "./LanguagePill"

export function MobileLiquidDrawer({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const locale = useLocale() as "en" | "id"

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop Liquid Glass — konten halaman di belakang tetap terlihat buram elegan */}
          <motion.button
            type="button"
            aria-label="Tutup menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#EBE3D7]/35 backdrop-blur-xl backdrop-saturate-150"
          />

          {/* Panel Menu Liquid Dark Glass di Kanan */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="absolute inset-y-3 right-3 flex w-[76%] max-w-xs flex-col justify-between rounded-3xl border border-[#FAF6F0]/15 bg-[#1C1C1A]/82 p-6 text-[#FAF6F0] shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#FAF6F0]/12 pb-4">
              <span className="font-mono text-[11px] tracking-widest text-[#A3724B] uppercase">
                • Surakarta
              </span>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6F0]/15 hover:bg-[#FAF6F0]/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="my-6 space-y-3">
              {DOCK_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.num}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-[#FAF6F0]/10"
                    >
                      <span className="font-mono text-xs text-[#A3724B]">{item.num}.</span>
                      <Icon className="h-4 w-4 text-[#FAF6F0]/70 group-hover:text-[#FAF6F0]" />
                      <span className="font-sans text-lg font-semibold tracking-tight">
                        {item.label[locale]}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-[#FAF6F0]/12 pt-4">
              <span className="font-mono text-[10px] tracking-widest text-[#FAF6F0]/55 uppercase">
                Language
              </span>
              <LanguagePill dark />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}