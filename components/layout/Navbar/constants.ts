import { NavItem, NavSocialItem } from "./types"
import { Home, User, FolderKanban, Workflow, Award, Mail, type LucideIcon } from "lucide-react"

/**
 * Teks logo bawaan untuk identitas navbar
 */
export const DEFAULT_LOGO_TEXT = "N28/Labs"

/**
 * Subjudul brand bawaan di bawah teks logo
 */
export const DEFAULT_BRAND_SUBTITLE = "Portfolio"

export interface DockItem {
  num: string
  href: string
  icon: LucideIcon
  label: {
    en: string
    id: string
  }
}

/**
 * Daftar item menu navigasi bawaan untuk tampilan desktop (header)
 * Menyajikan About, Projects, Process, Achievements, dan Contact
 */
export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { num: "02", label: "About", ariaLabel: "Tentang Nuril Anwar", link: "/#about" },
  { num: "03", label: "Projects", ariaLabel: "Galeri Portofolio Proyek", link: "/#projects" },
  { num: "04", label: "Process", ariaLabel: "Proses Pengembangan Sistem", link: "/#process" },
  { num: "05", label: "Achievements", ariaLabel: "Sertifikasi & Prestasi", link: "/achievements" },
  { num: "06", label: "Contact", ariaLabel: "Hubungi Saya", link: "/#contact" },
]

export const DOCK_ITEMS: DockItem[] = [
  { num: "01", href: "/", icon: Home, label: { en: "Home", id: "Beranda" } },
  { num: "02", href: "/about", icon: User, label: { en: "About", id: "Tentang" } },
  { num: "03", href: "/projects", icon: FolderKanban, label: { en: "Projects", id: "Proyek" } },
  { num: "04", href: "/#process", icon: Workflow, label: { en: "Process", id: "Proses" } },
  { num: "05", href: "/achievements", icon: Award, label: { en: "Achievements", id: "Prestasi" } },
  { num: "06", href: "/#contact", icon: Mail, label: { en: "Contact", id: "Kontak" } },
]

/**
 * Daftar item menu navigasi bawaan di dalam drawer mobile
 * Berisi daftar lengkap dari nomor 01 (Home) hingga 06 (Contact)
 */
export const DEFAULT_DRAWER_ITEMS: NavItem[] = [
  { num: "01", label: "Home", ariaLabel: "Kembali ke Beranda", link: "/#home" },
  ...DEFAULT_NAV_ITEMS,
]

/**
 * Daftar tautan akun media sosial bawaan untuk footer drawer navigasi
 */
export const DEFAULT_SOCIAL_ITEMS: NavSocialItem[] = [
  { label: "GitHub", link: "https://github.com/nurillanwarr" },
  { label: "LinkedIn", link: "https://linkedin.com/in/nurillanwarr" },
  { label: "Instagram", link: "https://instagram.com/nurillanwarr" },
]

/**
 * Palet warna arsitektural bawaan untuk transisi tirai/prelayer drawer navigasi
 */
export const DEFAULT_PALETTE = ["#1C1C1A", "#8C5E38", "#B7835A", "#C9D2D6"]
