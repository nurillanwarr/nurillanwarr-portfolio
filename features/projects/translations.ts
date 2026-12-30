import type { ProjectData } from "./types"

export interface LocalizedProjectOverride {
  categoryLabel: string
  subtitle: string
  summary: string
  description: string
  status: string
  highlights: string[]
}

/**
 * Indonesian translations for all 12 projects.
 * Default fields in data.ts remain crisp English for `/en`.
 */
export const PROJECT_TRANSLATIONS_ID: Record<string, LocalizedProjectOverride> = {
  "sipasi-pdam-surakarta": {
    categoryLabel: "MAGANG · FULL-STACK",
    subtitle: "Sistem Manajemen Dokumen & Persuratan Paperless",
    summary:
      "Sistem manajemen dokumen berbasis web untuk PDAM Tirta Makmur SKH guna mendigitalisasi alur persuratan internal, mempercepat disposisi, serta meningkatkan efisiensi administrasi melalui RBAC, tanda tangan digital QR pada PDF, dan audit log.",
    description:
      "Platform persuratan internal paperless dengan disposisi multi-peran dan verifikasi tanda tangan digital QR pada PDF untuk PDAM Tirta Makmur SKH.",
    status: "Magang · PDAM SKH",
    highlights: [
      "Dashboard multi-peran untuk admin, dispatcher, dan staf (RBAC)",
      "Skema PostgreSQL & Prisma ORM untuk disposisi dan pelacakan status",
      "Tanda tangan digital kode QR langsung tersemat di dokumen PDF",
      "Autentikasi RBAC dan audit log lengkap untuk jejak aktivitas",
    ],
  },
  "nusaterminal-ai-investor": {
    categoryLabel: "KOMPETISI · AI TERAPAN",
    subtitle: "Platform Analisis Investasi Berbasis AI",
    summary:
      "Platform analisis investasi AI untuk investor ritel Indonesia yang memadukan data pasar, klasifikasi sentimen berita keuangan IndoBERT, dan chatbot RAG (ChromaDB + Gemini 1.5 Flash).",
    description:
      "Platform riset investasi untuk investor ritel Indonesia dengan API FastAPI, sentimen berita IndoBERT, dan chatbot RAG berbasis ChromaDB + Gemini 1.5 Flash.",
    status: "Hackathon X Digdaya",
    highlights: [
      "RESTful API FastAPI & Uvicorn untuk data pasar dan telemetri sentimen",
      "Pipeline RAG ChromaDB + Gemini 1.5 Flash untuk jawaban berbasis konteks",
      "Integrasi IndoBERT untuk klasifikasi sentimen berita finansial Indonesia",
      "Pipeline yfinance otomatis dengan caching untuk efisiensi akses data",
    ],
  },
  "decentralized-healthcare-skripsi": {
    categoryLabel: "SKRIPSI · FEDERATED AI & WEB3",
    subtitle: "Platform Kesehatan Terdesentralisasi untuk Deteksi Diabetes",
    summary:
      "Platform kolaborasi rumah sakit berbasis privasi menggunakan Federated Learning (PyTorch, FedAvg, Opacus Differential Privacy) untuk deteksi diabetes tanpa memusatkan rekam medis mentah, diverifikasi Ethereum Smart Contracts.",
    description:
      "Platform kesehatan menjaga privasi dengan Federated Learning, Ethereum Smart Contracts (Solidity), dan Explainable AI (SHAP & Captum).",
    status: "Skripsi · UMS",
    highlights: [
      "Koordinator Federated Learning PyTorch dengan agregasi FedAvg",
      "Opacus Differential Privacy untuk membatasi kebocoran data pasien",
      "Smart contract Solidity di Ethereum Testnet melalui Web3.py",
      "Dashboard Explainable AI di Next.js dengan visualisasi SHAP & Captum",
    ],
  },
  "synexa-stroke-management": {
    categoryLabel: "KOMPETISI · MOBILE & BACKEND",
    subtitle: "Sistem Manajemen Stroke & Pemantauan Kesehatan",
    summary:
      "Aplikasi mobile kesehatan lintas platform (Flutter & Dart) untuk membantu pasien stroke melalui pemantauan kesehatan, jadwal obat oral, panduan rehabilitasi, dan API NestJS modular.",
    description:
      "Aplikasi mobile manajemen stroke Flutter yang tersinkronisasi dengan RESTful API NestJS, TypeScript, dan Node.js untuk I2ASPO UGM & MTE Malaysia.",
    status: "Silver Medal · I2ASPO UGM",
    highlights: [
      "Aplikasi mobile Flutter & Dart untuk pemantauan pasien stroke",
      "RESTful API modular dengan NestJS, TypeScript, dan Node.js",
      "Sinkronisasi data mobile ke backend yang stabil dan terstruktur",
      "Arsitektur bersih dan mudah dirawat di sisi klien maupun server",
    ],
  },
  "seger-gamified-exergame": {
    categoryLabel: "KOMPETISI · AI ON-DEVICE",
    subtitle: "Exergame Deteksi Gerak Adaptif untuk Anak Berkebutuhan Khusus",
    summary:
      "Exergame mobile adaptif untuk anak dengan ASD dan Down Syndrome menggunakan Flutter, Google ML Kit Pose & Face Detection, animasi Rive, Text-to-Speech, Hive, dan inferensi llama.cpp lokal di perangkat.",
    description:
      "Exergame adaptif offline berbasis Flutter, ML Kit Pose & Face Detection, animasi Rive, dan LLM lokal llama.cpp.",
    status: "Samsung Innovation Campus",
    highlights: [
      "Deteksi Pose & Wajah real-time di kamera HP via Google ML Kit",
      "LLM lokal offline melalui llama.cpp FFI (`llama_cpp_dart`)",
      "Animasi interaktif Rive dan umpan balik suara Flutter TTS",
      "Manajemen state Riverpod dan penyimpanan progres offline Hive",
    ],
  },
  "girantra-ai-agri-marketplace": {
    categoryLabel: "KOMPETISI · MARKETPLACE MOBILE",
    subtitle: "Marketplace Mobile Lintas Platform untuk Pembeli & Penjual",
    summary:
      "Marketplace mobile Flutter yang menghubungkan pembeli dan penjual dengan filter produk dinamis, wishlist, keranjang & checkout, dashboard penjual, serta backend Supabase Auth, PostgreSQL, dan Storage.",
    description:
      "Aplikasi marketplace Flutter dengan Supabase Auth, PostgreSQL, dan Storage untuk alur belanja pembeli serta manajemen produk penjual.",
    status: "Aplikasi Marketplace Mobile",
    highlights: [
      "Antarmuka khusus pembeli dan dashboard manajemen produk penjual",
      "Integrasi Supabase Auth, PostgreSQL, dan Cloud Storage",
      "Alur unggah foto produk menggunakan `image_picker`",
      "Arsitektur widget atomik Flutter yang modular dan reusable",
    ],
  },
  "physiopulse-iot-telemetry": {
    categoryLabel: "IOT KLINIS · FULL-STACK",
    subtitle: "Sistem Telemetri Vital Fisioterapi & Stroke Real-Time",
    summary:
      "Platform telemetri fisioterapi end-to-end yang mengalirkan data Detak Jantung, SpO2, dan Suhu Tubuh dari ESP32 Wi-Fi melalui API Express.js dan Supabase ke dashboard Recharts Next.js 16.",
    description:
      "Sistem telemetri IoT ESP32 Wi-Fi dan dashboard klinis Next.js 16 untuk pemantauan vital fisioterapi & stroke secara real-time.",
    status: "Sistem IoT Klinis",
    highlights: [
      "Firmware ESP32 Wi-Fi HTTP untuk streaming Detak Jantung, SpO2, & Suhu",
      "API Express.js dengan heartbeat perangkat & batas 20 bacaan per sesi",
      "Dashboard klinis Next.js 16 + React 19 dengan Recharts & Supabase",
      "Alur data hardware-ke-cloud dengan kontrak JSON yang bersih",
    ],
  },
  "silancer-web3-ai-escrow": {
    categoryLabel: "KOMPETISI · WEB3 & AI AGENT",
    subtitle: "Platform Micro-Gig AI dengan Escrow Smart Contract",
    summary:
      "Platform micro-gig Web2.5 untuk mahasiswa dan freelancer yang memadukan AI Agent Gemini untuk menilai hasil kerja secara otomatis dan mencairkan dana Escrow Solidity (`releaseFunds()`) tanpa risiko ghosting.",
    description:
      "Platform micro-gig multi-repo yang menggabungkan Flutter, ElysiaJS (Bun), AI Auditor FastAPI Gemini, dan Escrow Solidity Foundry.",
    status: "Kompetisi Web3 & AI",
    highlights: [
      "Arsitektur 4 repo: Flutter, ElysiaJS (Bun), FastAPI + Gemini, Solidity/Foundry",
      "Endpoint AI Quality Controller (`POST /api/audit-task`)",
      "Smart Contract Escrow otomatis dengan `releaseFunds()` dan event log",
      "Dirancang untuk alur kerja cepat bagi freelancer mahasiswa",
    ],
  },
  "kotakfoto-photobox-studio": {
    categoryLabel: "FULL-STACK · WEB REAL-TIME",
    subtitle: "Studio Photobox Online dengan Multiplayer Booth Bareng",
    summary:
      "Studio photobox online gratis tanpa watermark berbasis React 19, Express, Socket.io, dan WebRTC — lengkap dengan 6 layout, 19 bingkai, efek printer 3D & audio, Booth Bareng jarak jauh, serta ekspor PNG/GIF/QR HD.",
    description:
      "Studio photobox web real-time untuk sesi solo & multiplayer WebRTC jarak jauh, encoding GIF di browser, dan builder frame kustom.",
    status: "Aplikasi Web Produksi",
    highlights: [
      "Mode multiplayer jarak jauh via Socket.io + WebRTC (room 6 karakter)",
      "6 layout strip, 8 filter kamera live, 19 bingkai, & efek printer taktil",
      "Ekspor PNG 2x HD, GIF animasi (`gifenc`), dan tautan QR `/strip/:id`",
      "Panel admin tersembunyi untuk unggah bingkai PNG transparan kustom",
    ],
  },
  "smartwealth-ai-ann-insight": {
    categoryLabel: "AI TERAPAN · ARSITEKTUR",
    subtitle: "Keuangan Pribadi AI & Arsitektur Intelijen Laravel + Rust",
    summary:
      "Dua blueprint produk AI terapan yang saling melengkapi: SmartWealth AI (sinkronisasi e-receipt Gmail, batching LLM hemat biaya 70%, enkripsi AES-256) dan ANN Insight (arsitektur hibrida Laravel + Rust Axum).",
    description:
      "Cetak biru produk AI mencakup keuangan pribadi otomatis (Gmail + LLM batching + E2EE) dan worker pemrosesan hibrida Laravel + Rust.",
    status: "Produk & Arsitektur",
    highlights: [
      "Sinkronisasi struk Gmail + kategorisasi JSON LLM batch (-70% biaya)",
      "Enkripsi data finansial AES-256 & kebijakan zero-data-retention",
      "Arsitektur hibrida Next.js + Laravel + Rust (Axum/Tokio) + Redis",
      "Penilaian AI berbasis bukti dengan batasan anti-halusinasi ketat",
    ],
  },
  "mindguard-ai-manipulation-detector": {
    categoryLabel: "KOMPETISI · EKSTENSI CHROME & AI",
    subtitle: "Detektor Manipulasi Emosional AI (Ekstensi Chrome)",
    summary:
      "Ekstensi Chrome Manifest V3 dengan backend FastAPI dan skema JSON terstruktur Google Gemini untuk mendeteksi teknik manipulasi emosional (fear appeal, rage-bait, dikotomi palsu) langsung di halaman web.",
    description:
      "Detektor manipulasi emosional AI langsung di browser yang memadukan ekstensi React 19 + Vite (Side Panel, Popup, Content Script) dan FastAPI + Gemini.",
    status: "UNESCO Youth Hackathon",
    highlights: [
      "Ekstensi Chrome Manifest V3 (React 19, Vite, CRXJS, Side Panel & Popup)",
      "FastAPI asinkron + `google-genai` skema Pydantic ketat (`MindGuardReport`)",
      "Caching SHA-256 dengan batas memori & analisis multibahasa",
      "Highlight kalimat manipulatif beserta penjelasan niat psikologis",
    ],
  },
  "apila-ai-indonesian-law-assistant": {
    categoryLabel: "PENGHARGAAN · RAG HUKUM & LARAVEL",
    subtitle: "Asisten Literasi Hukum Indonesia Berbasis AI (Hybrid RAG)",
    summary:
      "Meraih Certificate of Merit di AI Ready ASEAN Youth Challenge 2026 (AI Singapore × ASEAN Foundation × Google.org). Memadukan Laravel 12 + Inertia React dengan pipeline Hybrid RAG atas 10 UU inti dan API pasal.id.",
    description:
      "Chatbot literasi hukum Indonesia berbasis kutipan pasal dengan Laravel 12, pencarian hibrida BM25 + vektor atas 10 UU inti, API pasal.id, dan DeepSeek V3.2.",
    status: "Certificate of Merit · ASEAN",
    highlights: [
      "Certificate of Merit — AI Ready ASEAN Youth Challenge 2026 (22 Mei 2026)",
      "Retrieval paralel: 10 dokumen UU lokal + API real-time `pasal.id`",
      "Aplikasi web Laravel 12 + Inertia React + TypeScript dengan Fortify auth",
      "Ekstraksi PDF (`pdf_parser.py`) & eskalasi keamanan ke LBH",
    ],
  },
}

export function getLocalizedProject(project: ProjectData, isId: boolean): ProjectData {
  if (!isId) return project
  const tr = PROJECT_TRANSLATIONS_ID[project.slug]
  if (!tr) return project
  return {
    ...project,
    categoryLabel: tr.categoryLabel,
    subtitle: tr.subtitle,
    summary: tr.summary,
    description: tr.description,
    status: tr.status,
    highlights: tr.highlights,
  }
}
