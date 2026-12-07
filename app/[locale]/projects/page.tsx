import type { Metadata } from "next"
import { ProjectsArchivePage } from "@/features/projects"

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Curated archive of full-stack web platforms, mobile applications, and applied AI systems engineered by Nuril Anwar.",
}

export default function ProjectsPage() {
  return <ProjectsArchivePage />
}
