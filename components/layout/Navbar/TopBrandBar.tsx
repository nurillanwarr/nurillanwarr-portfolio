"use client"

import { useEffect, useState } from "react"
import { Command } from "lucide-react"
import { useLocale } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"
import { DEFAULT_BRAND_SUBTITLE, DEFAULT_LOGO_TEXT } from "./constants"
import { LanguagePill } from "./LanguagePill"
import { NavbarStatus } from "./NavbarStatus"
import { useLiveWeatherClock } from "./useLiveWeatherClock"
import { CommandPalette } from "./CommandPalette"

export function TopBrandBar() {
  const locale = useLocale()
  const isId = locale === "id"
  const pathname = usePathname()
  const isSubpage = pathname !== "/"
  const { city, time, weather, isLoading } = useLiveWeatherClock("Surakarta")
  const [cmdOpen, setCmdOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }
    const onOpenCmd = () => setCmdOpen(true)
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("open-command-palette", onOpenCmd)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("open-command-palette", onOpenCmd)
    }
  }, [])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-4 pt-3.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
          {/* Kiri: Pil Logo Anwar.dev — Geometric A + AI Core */}
          <Link
            href="/"
            aria-label={isId ? "Beranda - Anwar.dev" : "Home - Anwar.dev"}
            className="group pointer-events-auto inline-flex h-11 items-center gap-2.5 rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-3.5 shadow-[0_6px_20px_rgba(24,24,27,0.06)] transition-colors duration-200 hover:border-[#3B5B78]"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 shrink-0 fill-none transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <rect width="32" height="32" rx="8" fill="#18181B" />
              <path d="M16 7.5L24.5 24.5H20.3L16 15.5L11.7 24.5H7.5L16 7.5Z" fill="#FFFFFF" />
              <circle cx="16" cy="22.3" r="2.2" fill="#93C5FD" />
            </svg>

            <div className="flex flex-col leading-none">
              <span className="font-sans text-[14px] font-semibold tracking-[-0.02em] text-[#18181B]">
                {DEFAULT_LOGO_TEXT.includes(".") ? (
                  <>
                    {DEFAULT_LOGO_TEXT.split(".")[0]}
                    <span className="text-[#3B5B78]">.{DEFAULT_LOGO_TEXT.split(".")[1]}</span>
                  </>
                ) : (
                  DEFAULT_LOGO_TEXT
                )}
              </span>
              <span className="mt-0.5 font-mono text-[8.5px] font-medium tracking-[0.16em] text-[#71717A] uppercase">
                {DEFAULT_BRAND_SUBTITLE}
              </span>
            </div>
          </Link>

          {/* Kanan: Pengalih Bahasa (di sub-halaman) + Tombol ⌘K + Pil Status */}
          <div className="pointer-events-auto flex items-center gap-2">
            {isSubpage && (
              <div className="hidden h-11 items-center rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-1 shadow-[0_6px_20px_rgba(24,24,27,0.06)] lg:inline-flex">
                <LanguagePill orientation="top" />
              </div>
            )}

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label={isId ? "Buka Palet Perintah (Ctrl+K)" : "Open Command Palette (Ctrl+K)"}
              className="hidden h-11 cursor-pointer items-center gap-1.5 rounded-full lg:inline-flex border border-[#18181B]/12 bg-[#FFFFFF] px-3.5 font-mono text-[11px] font-medium text-[#52525B] shadow-[0_6px_20px_rgba(24,24,27,0.06)] transition-colors duration-200 hover:border-[#3B5B78] hover:text-[#18181B]"
            >
              <Command className="h-3.5 w-3.5 text-[#3B5B78]" />
              <span>K</span>
            </button>

            <div className="hidden h-11 items-center rounded-full border border-[#18181B]/12 bg-[#FFFFFF] px-4 shadow-[0_6px_20px_rgba(24,24,27,0.06)] lg:inline-flex">
              <NavbarStatus
                city={city}
                time={time}
                weather={weather}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </header>

      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  )
}

export default TopBrandBar
