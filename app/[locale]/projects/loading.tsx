/**
 * Komponen Loading Galeri Proyek
 * Menampilkan indikator pemuatan bertema blueprint arsitektur
 *
 * @returns {JSX.Element} Elemen indikator pemuatan galeri proyek
 */
export default function ProjectsLoading() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 bg-transparent px-4">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#18181B]/20 border-t-[#3B5B78]" />
      <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#52525B]">
        LOADING PROJECT ARCHIVE...
      </p>
    </div>
  )
}
