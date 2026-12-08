"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocale } from "next-intl"
import { usePathname, Link } from "@/i18n/navigation"
import { DOCK_ITEMS } from "./constants"
import { LanguagePill } from "./LanguagePill"

interface BottomDockProps {
  /** "number" = tampilkan 01–05 | "icon" = tampilkan ikon saja */
  mode?: "number" | "icon"
}

export function BottomDock({ mode = "icon" }: BottomDockProps) {
  const locale = useLocale() as "en" | "id"
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)
  const [pending, setPending] = useState<{ href: string; fromPath: string } | null>(null)

  const activeHref =
    pending && pending.fromPath === pathname ? pending.href : pathname

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 lg:block"
    >
      {/* Kapsul Navigasi Arsitektural (Solid Vellum — Non-Glass) */}
      <div className="flex items-center gap-1 rounded-full border border-[#1C1C1A]/25 bg-[#FAF6F0] p-1.5 shadow-[0_10px_28px_rgba(28,28,26,0.12)] ring-1 ring-[#1C1C1A]/5">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeHref === item.href
          const isExpanded = hovered === item.num || isActive

          return (
            <Link
              key={item.num}
              href={item.href}
              data-dock-item="true"
              onClick={() => setPending({ href: item.href, fromPath: pathname })}
              onMouseEnter={() => setHovered(item.num)}
              onMouseLeave={() => setHovered(null)}
              className={`relative flex h-10 items-center gap-2 rounded-full px-3.5 transition-colors duration-200 ${isActive
                ? "bg-[#1C1C1A] text-[#FAF6F0]"
                : "text-[#1C1C1A]/75 hover:bg-[#1C1C1A]/8 hover:text-[#1C1C1A]"
                }`}
            >
              {mode === "number" ? (
                <span
                  className={`font-mono text-xs font-semibold ${isActive ? "text-[#A3724B]" : "text-[#A3724B]"
                    }`}
                >
                  {item.num}
                </span>
              ) : (
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              )}

              {/* Label keluar mulus saat kursor di sekitar item */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.span
                    key="label"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden whitespace-nowrap font-sans text-xs font-medium tracking-wide"
                  >
                    {item.label[locale]}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )
        })}

        {/* Pembatas tipis */}
        <span className="mx-1 h-5 w-px bg-[#1C1C1A]/15" aria-hidden="true" />

        {/* Tombol Bahasa tepat di samping */}
        <LanguagePill />
      </div>
    </nav>
  )
}