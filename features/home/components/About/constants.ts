export type StudioStampShape = "arch-compass" | "isometric-cube" | "astrolabe" | "custom"

/**
 * Konfigurasi Ikon & Stempel Studio di sisi kiri (AboutStudioStamp)
 * Diselaraskan dengan data pendidikan & lokasi pada /public/resume.pdf.
 */
export const STUDIO_STAMP_CONFIG: {
  shape: StudioStampShape
  size: number
  strokeWidth: number
  animateOnScroll: boolean
  line1: string
  line2: string
  code: string
  customSvgPath?: string
} = {
  shape: "arch-compass",
  size: 44,
  strokeWidth: 1.5,
  animateOnScroll: true,
  line1: "EST. 2023",
  line2: "SURAKARTA, ID",
  code: "STAMP // N28",
  customSvgPath: "M4 28 C 4 12, 44 12, 44 28 M12 28 L36 28",
}

/**
 * Kata kunci teknis yang disorot secara halus pada paragraf manifesto Home About (EN & ID)
 */
export const HIGHLIGHT_KEYWORDS = [
  "end-to-end",
  "API",
  "database",
  "AI-driven",
  "PDAM",
  "RAG-powered",
  "RAG",
  "berbasis",
  "AI",
  "integrasi",
  "arsitektur",
  "skalabel",
]

/**
 * Daftar keahlian & teknologi utama pada pita berjalan (AboutMarquee)
 * Diselaraskan langsung dengan bagian SKILLS pada /public/resume.pdf.
 */
export const SKILL_ITEMS: string[] = [
  "Next.js & React",
  "TypeScript",
  "Node.js & NestJS",
  "Python & FastAPI",
  "RESTful APIs",
  "Flutter & Dart",
  "PostgreSQL & Prisma ORM",
  "Supabase & Firebase",
  "Docker & GitHub Actions",
  "Applied AI & LLMs",
  "RAG & ChromaDB",
  "IndoBERT",
]
