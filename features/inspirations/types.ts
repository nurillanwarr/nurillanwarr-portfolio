export type InspirationCategory = "portfolio" | "studio"

export interface InspirationItem {
  id: string
  code: string
  name: string
  author: string
  role: string
  location: string
  url: string
  category: InspirationCategory
  featured?: boolean
  adoptedFor: {
    en: string[]
    id: string[]
  }
  description: {
    en: string
    id: string
  }
}
