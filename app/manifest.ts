import { MetadataRoute } from "next"

/**
 * Modul Manifest Web App (PWA)
 * Konfigurasi identitas aplikasi web Anwar.dev — Nuril Anwar Portfolio.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nuril Anwar — Anwar.dev",
    short_name: "Anwar.dev",
    description:
      "Software Engineer specializing in Full-Stack Web, Mobile Applications, and Applied AI.",
    start_url: "/en",
    display: "standalone",
    background_color: "#F5F4F0",
    theme_color: "#3B5B78",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
