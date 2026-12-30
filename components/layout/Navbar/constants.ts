import { NavItem, NavSocialItem } from "./types"
import { Home, User, FolderKanban, Award, Mail, type LucideIcon } from "lucide-react"

/**
 * Teks logo bawaan untuk identitas navbar
 */
export const DEFAULT_LOGO_TEXT = "Anwar.dev"

/**
 * Subjudul brand bawaan di bawah teks logo
 */
export const DEFAULT_BRAND_SUBTITLE = "Software Engineer"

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
 * Menyajikan About, Projects, Achievements, dan Contact
 */
export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { num: "02", label: "About", ariaLabel: "Tentang Nuril Anwar", link: "/#about" },
  { num: "03", label: "Projects", ariaLabel: "Galeri Portofolio Proyek", link: "/#projects" },
  { num: "04", label: "Achievements", ariaLabel: "Sertifikasi & Prestasi", link: "/achievements" },
  { num: "05", label: "Contact", ariaLabel: "Hubungi Saya", link: "/#contact" },
]

export const DOCK_ITEMS: DockItem[] = [
  { num: "01", href: "/", icon: Home, label: { en: "Home", id: "Beranda" } },
  { num: "02", href: "/about", icon: User, label: { en: "About", id: "Tentang" } },
  { num: "03", href: "/projects", icon: FolderKanban, label: { en: "Projects", id: "Proyek" } },
  { num: "04", href: "/achievements", icon: Award, label: { en: "Achievements", id: "Prestasi" } },
  { num: "05", href: "/#contact", icon: Mail, label: { en: "Contact", id: "Kontak" } },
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
  { label: "LinkedIn", link: "https://www.linkedin.com/in/nurillanwarr" },
  { label: "Instagram", link: "https://instagram.com/nurillanwarr" },
]

/**
 * Palet warna arsitektural bawaan untuk transisi tirai/prelayer drawer navigasi
 */
export const DEFAULT_PALETTE = ["#18181B", "#2C465E", "#4A6D8C", "#C9D2D6"]
