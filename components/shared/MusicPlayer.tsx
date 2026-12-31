"use client"

import { useState } from "react"
import { Music2, Play, Square } from "lucide-react"
import { useLocale } from "next-intl"

const VIDEO_ID = "JT0R5mAoHQw"

export function MusicPlayer() {
  const locale = useLocale()
  const isId = locale === "id"
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-4 left-4 z-[35] flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-6">
      {open && (
        <div className="overflow-hidden rounded-2xl border border-[#18181B]/15 bg-[#FFFFFF] p-1.5 shadow-[0_18px_40px_-16px_rgba(24,24,27,0.28)]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&loop=1&playlist=${VIDEO_ID}&playsinline=1`}
            title="Reality Club - Prologue"
            width={240}
            height={160}
            allow="autoplay; encrypted-media"
            className="rounded-xl"
            style={{ pointerEvents: "auto" }}
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={
          open
            ? isId
              ? "Hentikan musik"
              : "Stop music"
            : isId
              ? "Putar musik"
              : "Play music"
        }
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-3.5 font-mono text-[11px] font-medium tracking-wider uppercase shadow-[0_8px_24px_rgba(24,24,27,0.10)] backdrop-blur-md transition-all duration-200 sm:h-10 sm:px-4 ${
          open
            ? "border-[#18181B] bg-[#18181B] text-[#FFFFFF] hover:border-[#3B5B78] hover:bg-[#3B5B78]"
            : "border-[#18181B]/15 bg-[#FFFFFF]/95 text-[#18181B] hover:border-[#3B5B78] hover:text-[#3B5B78]"
        }`}
      >
        {open ? (
          <>
            <Square className="h-3 w-3 fill-current" />
            <span>{isId ? "Berhenti" : "Stop"}</span>
          </>
        ) : (
          <>
            <Music2 className="h-3.5 w-3.5 text-[#3B5B78] sm:hidden" />
            <Play className="hidden h-3 w-3 fill-current text-[#3B5B78] sm:block" />
            <span className="hidden sm:inline">{isId ? "Putar" : "Play"}</span>
          </>
        )}
      </button>
    </div>
  )
}
