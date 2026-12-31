"use client"

import React, { useEffect, useState } from "react"
import { usePathname } from "@/i18n/navigation"
import { TopBrandBar } from "./TopBrandBar"
import { NavbarMobileToggle } from "./NavbarMobileToggle"
import { BottomDock } from "./BottomDock"
import { MobileLiquidDrawer } from "./MobileLiquidDrawer"
import type { NavbarProps } from "./types"

/**
 * Komponen Navbar:
 * - TopBrandBar: pil logo Anwar.dev di kiri atas
 * - NavbarMobileToggle: pil MENU + <-> CLOSE × di kanan atas (mobile)
 * - BottomDock: kapsul navigasi bawah/samping (desktop, khusus beranda)
 * - MobileLiquidDrawer: drawer kanan mobile yang otomatis menutup saat pindah rute
 */
export const Navbar: React.FC<NavbarProps> = () => {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const closeOnRoute = () => setMobileOpen(false)
    window.addEventListener("route-change-start", closeOnRoute)
    return () => window.removeEventListener("route-change-start", closeOnRoute)
  }, [])

  return (
    <>
      <TopBrandBar />
      <NavbarMobileToggle
        open={mobileOpen}
        toggleMenu={() => setMobileOpen((prev) => !prev)}
      />
      <BottomDock mode="icon" />
      <MobileLiquidDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  )
}

export default Navbar
export * from "./constants"
export * from "./types"
