"use client"

import Image from "next/image"
import React, { useState } from "react"
import { motion } from "motion/react"
import { useTranslations } from "next-intl"
import { HERO_PORTRAIT } from "./constants"

/**
 * Komponen HeroPortrait
 * Kartu foto profil editorial yang bersih dan presisi tanpa distorsi 3D tilt:
 * grayscale -> berwarna saat hover dengan zoom lembut.
 */
export const HeroPortrait: React.FC = () => {
  const t = useTranslations("hero.portrait")
  const [hasError, setHasError] = useState(false)
  const p = HERO_PORTRAIT
  const hasImage = Boolean(p.src && p.src.trim() !== "" && !hasError)

  return (
    <div className="relative mx-auto w-full max-w-[310px] select-none sm:max-w-[360px] lg:max-w-[390px]">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full"
      >
        <div className="relative rounded-2xl border border-[#18181B]/10 bg-[#FFFFFF] p-2.5 shadow-[0_18px_40px_-20px_rgba(24,24,27,0.16)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-22px_rgba(24,24,27,0.22)] md:p-3">
          {/* Bingkai foto bersih */}
          <div className="group relative aspect-[4/4.4] overflow-hidden rounded-xl bg-[#ECEBE6]">
            {hasImage ? (
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                onError={() => setHasError(true)}
                className="object-cover object-top scale-[1.05] origin-center grayscale contrast-[1.06] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.09] group-hover:grayscale-0 group-hover:contrast-100"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                <span className="font-serif text-[72px] leading-none font-semibold tracking-tight text-[#18181B]/80">
                  A
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#71717A] uppercase">
                  {t("photoPrompt")}
                </span>
              </div>
            )}
          </div>

          {/* Baris keterangan minimal */}
          <div className="relative mt-3 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono">
            <span className="text-[10.5px] font-medium tracking-[0.14em] text-[#71717A] uppercase">
              Anwar<span className="text-[#3B5B78]">.dev</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#2F7D57]/10 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.08em] text-[#2F7D57] uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2F7D57]" />
              {t("status")}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default HeroPortrait
