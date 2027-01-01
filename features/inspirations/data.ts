import type { InspirationItem } from "./types"

/**
 * Kurasi website, portofolio, dan studio desain yang menjadi referensi
 * dalam merancang arsitektur, tipografi, dan interaksi Anwar.dev.
 */
export const INSPIRATIONS_DATA: InspirationItem[] = [
  {
    id: "insp-01",
    code: "REF-01",
    name: "Alvalens",
    author: "Alvalen Shafel",
    role: "Full-Stack Software Engineer",
    location: "Indonesia",
    url: "https://www.alvalens.my.id/",
    category: "portfolio",
    featured: true,
    adoptedFor: {
      en: ["Hero Hierarchy", "Left Side-Rail Nav", "Education Accordion"],
      id: ["Hierarki Hero", "Navigasi Rail Kiri", "Akordion Pendidikan"],
    },
    description: {
      en: "Calm visual hierarchy and uncluttered hero spacing that communicates role and focus within two seconds, paired with a minimal side-rail navigation.",
      id: "Hierarki visual yang tenang dan ruang napas Hero yang lega sehingga peran utama langsung terbaca, dipadukan dengan navigasi rail samping yang minimalis.",
    },
  },
  {
    id: "insp-02",
    code: "REF-02",
    name: "Arsaludin Portfolio",
    author: "Arsaludin",
    role: "Software Engineer",
    location: "Indonesia",
    url: "https://arsaludin.com/",
    category: "portfolio",
    featured: true,
    adoptedFor: {
      en: ["Certificate Catalog", "MDX 2-Col Case Studies", "Inspirations Page"],
      id: ["Katalog Sertifikat", "Studi Kasus MDX 2-Kolom", "Halaman Inspirasi"],
    },
    description: {
      en: "Structured credential archive with verification links, sticky table-of-contents MDX case studies, and an open curation page crediting design references.",
      id: "Katalog kredensial terverifikasi yang rapi, studi kasus MDX dua kolom dengan daftar isi sticky, serta halaman kurasi terbuka untuk memberi kredit ke situs inspirasi.",
    },
  },
  {
    id: "insp-03",
    code: "REF-03",
    name: "Iqmal Portfolio",
    author: "Iqmal",
    role: "Creative Developer",
    location: "Indonesia",
    url: "https://iqmal.dev/",
    category: "portfolio",
    featured: true,
    adoptedFor: {
      en: ["Layered Mobile Drawer", "GitHub Telemetry", "Editorial Pacing"],
      id: ["Drawer Mobile Berlapis", "Telemetri GitHub", "Ritme Editorial"],
    },
    description: {
      en: "Expressive yet disciplined motion choreography, including the layered mobile menu drawer and live GitHub contribution heatmap.",
      id: "Koreografi motion yang ekspresif namun tetap terkendali, termasuk drawer menu mobile berlapis dan visualisasi aktivitas kontribusi GitHub live.",
    },
  },
  {
    id: "insp-04",
    code: "REF-04",
    name: "Oda Arkitekter",
    author: "Oda Arkitekter",
    role: "Architecture Studio",
    location: "Norway",
    url: "https://odaarkitekter.no/",
    category: "studio",
    featured: true,
    adoptedFor: {
      en: ["Warm Paper Palette", "Blueprint Hairlines", "12-Cell Colophon"],
      id: ["Palet Kertas Hangat", "Garis Cetak Biru", "Kolofon 12-Kotak"],
    },
    description: {
      en: "Architectural drawing-sheet aesthetic built around warm alabaster paper (#F5F4F0), fine technical grid lines, and a structured footer colophon.",
      id: "Estetika lembar gambar arsitektur berbasis kertas hangat (#F5F4F0), garis grid teknik yang halus, dan footer kolofon bergaya tabel arsitektural.",
    },
  },
  {
    id: "insp-05",
    code: "REF-05",
    name: "devvnull",
    author: "Arman Dwi Pangestu",
    role: "Full-Stack Developer",
    location: "Indonesia",
    url: "https://devvnull.vercel.app/en",
    category: "portfolio",
    adoptedFor: {
      en: ["Bilingual EN/ID Flow", "Clean TypeScript Structure"],
      id: ["Alur Bilingual EN/ID", "Struktur TypeScript Bersih"],
    },
    description: {
      en: "Clean bilingual developer portfolio showcasing disciplined TypeScript architecture, straightforward copy, and crisp typography.",
      id: "Portofolio developer dwibahasa yang rapi dengan arsitektur TypeScript terstruktur, penulisan langsung pada inti, dan tipografi yang bersih.",
    },
  },
  {
    id: "insp-06",
    code: "REF-06",
    name: "Paco Coursey",
    author: "Paco Coursey",
    role: "Design Engineer",
    location: "Global",
    url: "https://paco.me/",
    category: "portfolio",
    adoptedFor: {
      en: ["⌘K Command Palette", "Keyboard-First Craft"],
      id: ["Palet Perintah ⌘K", "Interaksi Keyboard"],
    },
    description: {
      en: "Benchmark for restraint and keyboard-first web craft — inspiring the instant ⌘K quick-jump palette across pages, projects, and actions.",
      id: "Tolok ukur kesederhanaan dan interaksi berbasis keyboard — menginspirasi palet perintah ⌘K untuk lompat cepat antar halaman, proyek, dan aksi.",
    },
  },
  {
    id: "insp-07",
    code: "REF-07",
    name: "Linear",
    author: "Linear",
    role: "Product & Design System",
    location: "Global",
    url: "https://linear.app/",
    category: "studio",
    adoptedFor: {
      en: ["Subtle Micro-Interactions", "Monospace Metadata"],
      id: ["Mikro-Interaksi Halus", "Metadata Monospace"],
    },
    description: {
      en: "Precision spacing, high-contrast typographic hierarchy, and purposeful motion curves that prioritize clarity over decoration.",
      id: "Presisi jarak, hierarki tipografi kontras tinggi, serta kurva animasi yang mengutamakan kejelasan informasi dibandingkan hiasan berlebih.",
    },
  },
]
