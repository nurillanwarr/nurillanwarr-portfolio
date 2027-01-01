"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  Award,
  Check,
  Compass,
  Copy,
  FileText,
  FolderKanban,
  Globe,
  Home,
  Mail,
  Search,
  User,
  X,
} from "lucide-react"
import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { PROJECTS } from "@/features/projects/data"
import { SITE_CONFIG } from "@/configs/site"

interface CommandItem {
  id: string
  group: "navigation" | "projects" | "actions"
  title: string
  subtitle?: string
  keywords: string
  icon: React.ReactNode
  onSelect: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Komponen CommandPalette (Ctrl+K / ⌘K — Anwar.dev Quick Jump)
 * Ciri khas portofolio Software Engineer (terinspirasi paco.me / Linear):
 * navigasi keyboard instan ke seluruh halaman, 10 proyek, unduh CV, salin email, & ganti bahasa.
 */
export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const locale = useLocale()
  const isId = locale === "id"
  const router = useRouter()
  const pathname = usePathname()

  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClose = () => {
    setQuery("")
    setActiveIndex(0)
    onClose()
  }

  const items: CommandItem[] = useMemo(() => {
    const go = (href: string) => {
      setQuery("")
      setActiveIndex(0)
      onClose()
      router.push(href)
    }

    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "navigation",
        title: isId ? "Beranda" : "Home",
        subtitle: "/",
        keywords: "home beranda start top",
        icon: <Home className="h-4 w-4" />,
        onSelect: () => go("/"),
      },
      {
        id: "nav-about",
        group: "navigation",
        title: isId ? "Tentang Saya & Pengalaman" : "About & Experience",
        subtitle: "/about",
        keywords: "about tentang profile experience education skills",
        icon: <User className="h-4 w-4" />,
        onSelect: () => go("/about"),
      },
      {
        id: "nav-projects",
        group: "navigation",
        title: isId ? `Semua Proyek (${PROJECTS.length})` : `All Projects (${PROJECTS.length})`,
        subtitle: "/projects",
        keywords: "projects proyek portfolio case study work",
        icon: <FolderKanban className="h-4 w-4" />,
        onSelect: () => go("/projects"),
      },
      {
        id: "nav-achievements",
        group: "navigation",
        title: isId ? "Prestasi & Sertifikasi" : "Achievements & Certificates",
        subtitle: "/achievements",
        keywords: "achievements prestasi certificates dicoding awards",
        icon: <Award className="h-4 w-4" />,
        onSelect: () => go("/achievements"),
      },
      {
        id: "nav-inspirations",
        group: "navigation",
        title: isId ? "Inspirasi & Referensi" : "Inspirations & References",
        subtitle: "/inspirations",
        keywords: "inspirations inspirasi references referensi credits design alvalens arsaludin oda",
        icon: <Compass className="h-4 w-4" />,
        onSelect: () => go("/inspirations"),
      },
      {
        id: "nav-contact",
        group: "navigation",
        title: isId ? "Kontak & GitHub" : "Contact & GitHub",
        subtitle: "/#contact",
        keywords: "contact kontak email github hire",
        icon: <Mail className="h-4 w-4" />,
        onSelect: () => go("/#contact"),
      },
    ]

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `prj-${p.slug}`,
      group: "projects",
      title: p.title,
      subtitle: `${p.sheetCode} · ${p.role}`,
      keywords: `${p.title} ${p.subtitle} ${p.sheetCode} ${p.techStack.join(" ")}`,
      icon: <ArrowUpRight className="h-4 w-4" />,
      onSelect: () => go(`/projects/${p.slug}`),
    }))

    const actionItems: CommandItem[] = [
      {
        id: "act-cv",
        group: "actions",
        title: isId ? "Unduh CV (PDF)" : "Download CV (PDF)",
        subtitle: "/resume.pdf",
        keywords: "cv resume pdf download unduh",
        icon: <FileText className="h-4 w-4" />,
        onSelect: () => {
          window.open("/resume.pdf", "_blank", "noopener,noreferrer")
          onClose()
        },
      },
      {
        id: "act-email",
        group: "actions",
        title: copiedEmail
          ? isId
            ? "Email Disalin!"
            : "Email Copied!"
          : isId
            ? "Salin Alamat Email"
            : "Copy Email Address",
        subtitle: SITE_CONFIG.email,
        keywords: "copy email mail contact nuril",
        icon: copiedEmail ? (
          <Check className="h-4 w-4 text-[#2F7D57]" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        onSelect: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email)
          setCopiedEmail(true)
          setTimeout(() => {
            setCopiedEmail(false)
            onClose()
          }, 700)
        },
      },
      {
        id: "act-lang",
        group: "actions",
        title: isId ? "Ganti ke Bahasa Inggris (EN)" : "Switch to Indonesian (ID)",
        subtitle: isId ? "en" : "id",
        keywords: "language bahasa english indonesia locale switch",
        icon: <Globe className="h-4 w-4" />,
        onSelect: () => {
          const next = isId ? "en" : "id"
          window.dispatchEvent(new CustomEvent("language-change-start", { detail: { locale: next } }))
          onClose()
          router.replace(pathname, { locale: next })
        },
      },
    ]

    return [...navItems, ...actionItems, ...projectItems]
  }, [copiedEmail, isId, onClose, pathname, router])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    )
  }, [items, query])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30)
    return () => window.clearTimeout(timer)
  }, [open])

  const safeActiveIndex = filtered.length
    ? Math.min(activeIndex, filtered.length - 1)
    : 0

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        setQuery("")
        setActiveIndex(0)
        onClose()
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        )
      } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
        e.preventDefault()
        filtered[safeActiveIndex].onSelect()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [filtered, onClose, open, safeActiveIndex])

  const groups: { key: CommandItem["group"]; label: string }[] = [
    { key: "navigation", label: isId ? "Navigasi" : "Navigation" },
    { key: "actions", label: isId ? "Aksi Cepat" : "Quick Actions" },
    { key: "projects", label: isId ? `Proyek (${PROJECTS.length})` : `Projects (${PROJECTS.length})` },
  ]

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label={isId ? "Palet Perintah" : "Command Palette"}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#18181B]/35 backdrop-blur-[2px]"
          />

          {/* Modal Solid */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#18181B]/15 bg-[#FFFFFF] shadow-[0_24px_60px_-16px_rgba(24,24,27,0.28)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#18181B]/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#71717A]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder={
                  isId
                    ? "Cari proyek, halaman, atau aksi cepat..."
                    : "Jump to a project, page, or quick action..."
                }
                className="w-full bg-transparent text-sm text-[#18181B] placeholder:text-[#71717A] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label={isId ? "Tutup" : "Close"}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#71717A] transition-colors hover:bg-[#F5F4F0] hover:text-[#18181B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[#71717A]">
                  {isId ? "Tidak ada hasil yang cocok." : "No matching results."}
                </div>
              ) : (
                groups.map((grp) => {
                  const groupItems = filtered.filter((item) => item.group === grp.key)
                  if (!groupItems.length) return null

                  return (
                    <div key={grp.key} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#71717A]">
                        {grp.label}
                      </div>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.indexOf(item)
                          const isActive = flatIdx === safeActiveIndex
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={item.onSelect}
                              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                                isActive
                                  ? "bg-[#F5F4F0] text-[#18181B]"
                                  : "text-[#52525B] hover:bg-[#FAF9F6]"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <span
                                  className={
                                    isActive ? "text-[#3B5B78]" : "text-[#71717A]"
                                  }
                                >
                                  {item.icon}
                                </span>
                                <span className="truncate text-sm font-medium">
                                  {item.title}
                                </span>
                              </span>
                              {item.subtitle && (
                                <span className="shrink-0 font-mono text-[10.5px] text-[#71717A]">
                                  {item.subtitle}
                                </span>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#18181B]/10 bg-[#FAF9F6] px-4 py-2 font-mono text-[10px] text-[#71717A]">
              <span>Anwar.dev · Quick Jump</span>
              <div className="hidden items-center gap-3 sm:flex">
                <span>↑↓ {isId ? "Pilih" : "Navigate"}</span>
                <span>↵ {isId ? "Buka" : "Open"}</span>
                <span>ESC {isId ? "Tutup" : "Close"}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette
