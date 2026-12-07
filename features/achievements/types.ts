export type AchievementType = "award" | "course"
export type AchievementLevel = "expert" | "intermediate" | "beginner" | "winner"

export interface Achievement {
  id: string
  name: string
  type: AchievementType
  level: AchievementLevel
  issuing_organization: string
  organization_logo?: string
  credential_url?: string
  verified: boolean
  credential_id: string
  issue_date: string
  expiration_date: string | null
  categories: string[]
  description: string
  recipient_name: string
  signatory_name: string
  signatory_title: string
  badge_label?: string
}
