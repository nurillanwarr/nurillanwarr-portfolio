import { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { PROJECTS } from "@/features/projects"
import { SITE_URL } from "@/configs/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  const staticPaths = ["", "/about", "/projects", "/achievements"]

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : 0.8,
      })
    }

    for (const project of PROJECTS) {
      entries.push({
        url: `${SITE_URL}/${locale}/projects/${project.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      })
    }
  }

  return entries
}
