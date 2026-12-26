/**
 * Komponen Loading Global Lokal
 * Menampilkan indikator pemuatan (loading state) saat transisi rute atau pengambilan data:
 * - Menempati tinggi layar penuh (`min-h-screen`) dengan estetika lembar gambar arsitektur
 * - Menampilkan spinner tembaga/grafit dan teks status monospaced
 *
 * @returns {JSX.Element} Elemen antarmuka penanda proses pemuatan halaman
 */
// export default function Loading() {
//   return (
//     <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 bg-transparent px-4">
//       <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#18181B]/20 border-t-[#3B5B78]" />
//       <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#52525B]">
//         LOADING ARCHITECTURAL SHEET...
//       </p>
//     </div>
//   )
// }


export default function Loading() {
  return (
    <main
      className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#111113]"
      role="status"
      aria-label="Loading"
    >
      <div className="relative flex h-32 w-32 items-center justify-center">
        <svg
          viewBox="0 0 150 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-28 w-28 overflow-visible"
          aria-hidden="true"
        >
          {/* Logo A - Animated Stroke */}
          <path
            d="M35 115 L75 33 L115 115 L97 115 L75 69 L53 115 Z"
            fill="white"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="origin-center animate-[logo-reveal_1.2s_ease-out_forwards] motion-reduce:animate-none"
          />

          {/* Blue Core - Animated */}
          <circle
            cx="75"
            cy="103"
            r="10"
            fill="#83B9F5"
            className="origin-center animate-[core-appear_0.6s_ease-out_0.8s_both,core-pulse_2s_ease-in-out_1.4s_infinite] motion-reduce:animate-none"
          />

          {/* Blue Glow */}
          <circle
            cx="75"
            cy="103"
            r="10"
            fill="#83B9F5"
            className="origin-center animate-[core-glow_2s_ease-in-out_1.4s_infinite] motion-reduce:animate-none"
            style={{ filter: "blur(8px)" }}
          />
        </svg>
      </div>
    </main>
  )
}
