import React from "react"
import type { Metadata } from "next"
import {
  AboutHero,
  AboutDetails,
  AboutSkills,
  AboutExperience,
  AboutEducation,
  AboutQuote,
} from "@/features/about"

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params
  const isId = locale === "id"
  const safeLocale = isId ? "id" : "en"

  return {
    title: isId ? "Tentang Saya" : "About",
    description: isId
      ? "Profil lengkap Nuril Anwar — Software Engineer Full-Stack & Applied AI, mahasiswa S1 Informatika Universitas Muhammadiyah Surakarta (UMS)."
      : "Full profile of Nuril Anwar — Software Engineer specializing in full-stack development and applied AI, Bachelor of Informatics student at Muhammadiyah University of Surakarta.",
    alternates: {
      canonical: `/${safeLocale}/about`,
      languages: {
        en: "/en/about",
        id: "/id/about",
        "x-default": "/id/about",
      },
    },
  }
}

interface AboutPageProps {
  params: Promise<{ locale: string }>
}

/**
 * Komponen Halaman Tentang Saya (About Page - /about)
 * Mengadaptasi struktur halaman About lengkap milik Alvalens ke dalam tema
 * lembar kerja arsitektur (Architectural Blueprint & Paper Theme):
 * - 01. AboutHero: Pengenalan awal, judul besar, potret interaktif, dan tombol Scroll Down
 * - 02. AboutDetails ("Who Am I?"): Kolase 3 bingkai foto bertumpuk, biografi lengkap, dan kartu fokus R&D aktif
 * - 03. AboutSkills ("Skills & Expertise"): Matriks seleksi 4 kategori keahlian interaktif beserta Technology Stack & Tools
 * - 04. AboutExperience ("Professional Experience"): Timeline vertikal zig-zag riwayat proyek dan Dicoding Bootcamp
 * - 05. AboutEducation ("Education & Credentials"): Profil akademik S1 Teknik Informatika UMS (galeri 3-panel akordion) & daftar sertifikasi
 * - 06. AboutQuote ("Epilogue"): Kutipan penutup dengan animasi kata blur-to-sharp
 *
 * @returns {Promise<JSX.Element>} Halaman lengkap About Me dwibahasa
 */
export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params

  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-[#18181B]">
      {/* 01. Hero Section */}
      <AboutHero locale={locale} />

      {/* 02. Who Am I? (3-Photo Collage + Full Narrative + Active Focus Card) */}
      <AboutDetails locale={locale} />

      {/* 03. Interactive Skills & Expertise Matrix */}
      <AboutSkills locale={locale} />

      {/* 04. Alternating Experience Timeline */}
      <AboutExperience locale={locale} />

      {/* 05. Education & Certifications */}
      <AboutEducation locale={locale} />

      {/* 06. Closing Blur-to-Sharp Quote */}
      <AboutQuote locale={locale} />
    </main>
  )
}
