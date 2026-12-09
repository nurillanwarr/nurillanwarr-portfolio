import { MetadataRoute } from "next"

/**
 * Modul Manifest Web App (PWA)
 * Konfigurasi identitas aplikasi web N28/Labs — Nuril Anwar Portfolio.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nuril Anwar — N28/Labs Portfolio",
    short_name: "N28/Labs",
    description:
      "Software Engineer specializing in Full-Stack Web, Mobile Applications, and Applied AI.",
    start_url: "/en",
    display: "standalone",
    background_color: "#EBE3D7",
    theme_color: "#A3724B",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  }
}
