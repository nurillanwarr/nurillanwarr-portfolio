// "use client"

// import { useEffect, useRef, useState } from "react"
// import { Play, X } from "lucide-react"

// const TRACK_URI = "spotify:track:2QfJ7I5W9mdYifVF6McNUU"

// type PlaybackEvent = {
//   data: { isPaused: boolean; position: number; duration: number }
// }
// type Controller = {
//   togglePlay: () => void
//   pause: () => void
//   restart: () => void
//   play: () => void
//   destroy: () => void
//   addListener: (name: string, cb: (e: PlaybackEvent) => void) => void
// }
// type SpotifyApi = {
//   createController: (
//     el: HTMLElement,
//     options: { uri: string; width: number; height: number; theme?: "dark" },
//     cb: (c: Controller) => void
//   ) => void
// }
// declare global {
//   interface Window {
//     onSpotifyIframeApiReady?: (api: SpotifyApi) => void
//     spotifyApi?: SpotifyApi
//   }
// }

// export function MusicPlayer() {
//   const host = useRef<HTMLDivElement>(null)
//   const controller = useRef<Controller | null>(null)
//   // true setelah tombol X ditekan, supaya lagu tidak mengulang sendiri
//   const stopped = useRef(false)
//   const [ready, setReady] = useState(false)
//   const [open, setOpen] = useState(false)

//   useEffect(() => {
//     const box = host.current
//     if (!box) return
//     let cancelled = false

//     const create = (api: SpotifyApi) => {
//       const el = document.createElement("div")
//       box.replaceChildren(el)

//       api.createController(el, { uri: TRACK_URI, width: 300, height: 80, theme: "dark" }, (c) => {
//         if (cancelled) return c.destroy()
//         controller.current = c
//         let last = 0

//         c.addListener("playback_update", ({ data }) => {
//           const { isPaused, position, duration } = data
//           // Untuk melihat nilai dari Spotify saat lagu berhenti
//           if (isPaused) console.log("spotify berhenti", { position, duration, last })

//           // Selesai = kembali ke 0, sampai di ujung, atau ujung cuplikan (±30 detik)
//           const ended =
//             position === 0 ||
//             position >= duration - 1500 ||
//             Math.abs(position - 30000) <= 1500

//           if (isPaused && last > 0 && ended && !stopped.current) {
//             last = 0
//             c.restart()
//             setTimeout(() => c.play(), 300)
//             return
//           }
//           last = position
//         })

//         setReady(true)
//       })
//     }

//     if (window.spotifyApi) {
//       create(window.spotifyApi)
//     } else {
//       window.onSpotifyIframeApiReady = (api) => {
//         window.spotifyApi = api
//         if (!cancelled) create(api)
//       }
//       if (!document.getElementById("spotify-api")) {
//         const script = document.createElement("script")
//         script.id = "spotify-api"
//         script.src = "https://open.spotify.com/embed/iframe-api/v1"
//         document.body.appendChild(script)
//       }
//     }

//     return () => {
//       cancelled = true
//       controller.current?.destroy()
//       controller.current = null
//     }
//   }, [])

//   return (
//     <div className="fixed bottom-6 left-20 z-[55] flex flex-col items-start gap-3">
//       <div
//         ref={host}
//         className={`w-[300px] overflow-hidden rounded-xl transition-all duration-500 ${open
//             ? "translate-y-0 opacity-100 [&_iframe]:!pointer-events-auto"
//             : "pointer-events-none absolute bottom-14 translate-y-3 opacity-0 [&_iframe]:!pointer-events-none"
//           }`}
//       />

//       {open ? (
//         <button
//           type="button"
//           onClick={() => {
//             stopped.current = true
//             controller.current?.pause()
//             setOpen(false)
//           }}
//           aria-label="Matikan musik"
//           className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#18181B] text-[#FFFFFF] shadow-lg"
//         >
//           <X className="h-4 w-4" />
//         </button>
//       ) : (
//         <button
//           type="button"
//           disabled={!ready}
//           onClick={() => {
//             stopped.current = false
//             controller.current?.togglePlay()
//             setOpen(true)
//           }}
//           className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#18181B] pr-5 pl-4 text-xs font-medium text-[#FFFFFF] shadow-lg disabled:opacity-50"
//         >
//           <Play className="h-4 w-4" />
//           Putar Prologue
//         </button>
//       )}
//     </div>
//   )
// }

"use client"

import { useState } from "react"
import { Play, X } from "lucide-react"

const VIDEO_ID = "JT0R5mAoHQw"

export function MusicPlayer() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 left-20 z-[55] flex flex-col items-start gap-3">
      {open && (
        <iframe
          // loop=1 baru bekerja kalau playlist diisi ID video yang sama
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&loop=1&playlist=${VIDEO_ID}&playsinline=1`}
          title="Reality Club - Prologue"
          width={240}
          height={200}
          allow="autoplay; encrypted-media"
          className="rounded-xl shadow-lg"
          style={{ pointerEvents: "auto" }}
        />
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#18181B] pr-5 pl-4 text-xs font-medium text-[#FFFFFF] shadow-lg hover:bg-[#3B5B78]"
      >
        {open ? <X className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {open ? "Matikan musik" : "Putar Prologue"}
      </button>
    </div>
  )
}