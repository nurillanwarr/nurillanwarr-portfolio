"use client"

import React, { useState } from "react"
import { TopBrandBar } from "./TopBrandBar"
import { NavbarMobileToggle } from "./NavbarMobileToggle"
import { BottomDock } from "./BottomDock"
import { MobileLiquidDrawer } from "./MobileLiquidDrawer"
import type { NavbarProps } from "./types"

/**
 * Komponen Navbar:
 * - TopBrandBar: pil logo N28/Labs di kiri atas
 * - NavbarMobileToggle: pil MENU = <-> CLOSE × di kanan atas (mobile)
 * - BottomDock: kapsul navigasi bawah interaktif (desktop)
 * - MobileLiquidDrawer: drawer kanan penuh ala iqmal.dev dengan backdrop liquid glass blur
 */
export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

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
