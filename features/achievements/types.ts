export type AchievementType = "award" | "course"
export type AchievementLevel =
  | "expert"
  | "intermediate"
  | "beginner"
  | "winner"
  | "finalist"
  | "participant"

export interface Achievement {
  id: string
  sheet_code: string
  name: string
  type: AchievementType
  level: AchievementLevel
  issuing_organization: string
  organization_logo?: string
  image?: string
  credential_url?: string
  verified: boolean
  credential_id: string
  issue_date: string
  expiration_date: string | null
  duration_hours?: number
  categories: string[]
  description: string
  recipient_name: string
  signatory_name: string
  signatory_title: string
  badge_label?: string
}
