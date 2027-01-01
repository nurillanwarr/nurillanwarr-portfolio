import { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { PROJECTS } from "@/features/projects"
import { SITE_URL } from "@/configs/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  const staticPaths = ["", "/about", "/projects", "/achievements", "/inspirations"]

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : 0.85,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${path}`,
            id: `${SITE_URL}/id${path}`,
          },
        },
      })
    }

    for (const project of PROJECTS) {
      const projectPath = `/projects/${project.slug}`
      entries.push({
        url: `${SITE_URL}/${locale}${projectPath}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${projectPath}`,
            id: `${SITE_URL}/id${projectPath}`,
          },
        },
      })
    }
  }

  return entries
}
