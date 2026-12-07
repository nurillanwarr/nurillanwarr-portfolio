"use client"

import React, { useState } from "react"
import { TopBrandBar } from "./TopBrandBar"
import { BottomDock } from "./BottomDock"
import { MobileLiquidDrawer } from "./MobileLiquidDrawer"
import type { NavbarProps } from "./types"

/**
 * Komponen Navbar (Top Logo Bar + Bottom Hover-Expand Dock + Mobile Liquid Glass Drawer)
 */
export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <TopBrandBar mobileOpen={mobileOpen} onToggleMobile={() => setMobileOpen(!mobileOpen)} />
      <BottomDock mode="icon" />
      <MobileLiquidDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}

export default Navbar
export * from "./constants"
export * from "./types"
