"use client"

import { useState } from "react"
import { Music, X } from "lucide-react"

// Ganti dengan ID dari link lagu di Spotify
const TRACK_ID = "ISI_ID_LAGU"

export function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="fixed bottom-6 left-5 z-[55] flex flex-col items-start gap-3">
      {/* Iframe tetap terpasang saat ditutup, supaya lagu tidak berhenti */}
      {loaded && (
        <div className={open ? "w-[300px]" : "pointer-events-none absolute w-[300px] opacity-0"}>
          <iframe
            src={`https://open.spotify.com/embed/track/${TRACK_ID}`}
            title="Pemutar musik Spotify"
            width="100%"
            height="80"
            allow="autoplay; encrypted-media"
            className="rounded-xl"
            // menimpa aturan Lenis yang mematikan klik pada iframe
            style={{ pointerEvents: open ? "auto" : "none" }}
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setLoaded(true)
          setOpen((v) => !v)
        }}
        aria-label={open ? "Tutup pemutar musik" : "Buka pemutar musik"}
        aria-expanded={open}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#18181B] text-[#FFFFFF] shadow-lg"
      >
        {open ? <X className="h-4 w-4" /> : <Music className="h-4 w-4" />}
      </button>
    </div>
  )
}