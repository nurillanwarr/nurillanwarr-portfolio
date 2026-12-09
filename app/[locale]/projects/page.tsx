import type { Metadata } from "next"
import { ProjectsArchivePage } from "@/features/projects"

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Curated archive of full-stack web platforms, mobile applications, and applied AI systems engineered by Nuril Anwar.",
  alternates: {
    languages: {
      en: "/en/projects",
      id: "/id/projects",
    },
  },
}

export default function ProjectsPage() {
  return <ProjectsArchivePage />
}
