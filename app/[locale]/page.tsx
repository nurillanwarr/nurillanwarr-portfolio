import { HeroSection, AboutSection, ContactSection } from "@/features/home"
import { SelectedProjectsSection } from "@/features/projects"
import { AchievementsPreviewSection } from "@/features/achievements"

/**
 * Komponen HomePage (Halaman Beranda Utama — Soft Engineering Lab)
 * Alur 5 seksi yang bersih, seimbang, dan tanpa duplikasi:
 * 1. HeroSection (#home): Identitas, Three.js 3D Kinetic System Core, CTA & Portrait
 * 2. AboutSection (#about): Ringkasan eksekutif, 4 metrik utama, & tech stack marquee
 * 3. SelectedProjectsSection (#projects): Showcase interaktif 10 sistem + System Register 5×2
 * 4. AchievementsPreviewSection (#achievements): Spill 3 sertifikat terverifikasi + modal zoom
 * 5. ContactSection (#contact): Telemetri GitHub live & ajakan kolaborasi
 */
export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent text-[#18181B]">
      <HeroSection />
      <AboutSection />
      <SelectedProjectsSection />
      <AchievementsPreviewSection />
      <ContactSection />
    </main>
  )
}
