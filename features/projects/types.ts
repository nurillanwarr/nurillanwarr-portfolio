export type ProjectStatusType =
  | "internship"
  | "competition"
  | "thesis"
  | "coursework"
  | "completed"
  | "onsite"
  | "indesign"

export interface SubSheetData {
  code: string
  label: string
  dimTop: string
  dimSide: string
  moduleType:
    | "ui-dashboard"
    | "qr-signature"
    | "rag-pipeline"
    | "sentiment-bert"
    | "federated-nodes"
    | "smart-contract"
    | "mobile-rehab"
    | "nestjs-telemetry"
    | "camera-pose"
    | "gamification-engine"
    | "gemini-agri"
    | "supabase-sync"
    | "manipulation-detector"
    | "legal-rag"
  highlights: string[]
  caption: string
}

export interface ProjectSpecCell {
  label: string
  value: string
}

export interface ImpactStat {
  value: string
  label: string
}

export interface ProjectData {
  slug: string
  number: string
  sheetCode: string
  category: "fullstack" | "applied-ai" | "blockchain-ai" | "mobile" | "mobile-ai" | "fullstack-ai"
  categoryLabel: string
  discipline: string
  perspectiveLabel: string
  scaleBadge: string
  dimWidth: string
  dimHeight: string
  title: string
  subtitle: string
  techStack: string[]
  year: string
  role: string
  status: string
  statusType: ProjectStatusType
  reticleCorner: "bottom-left" | "top-right" | "top-left" | "bottom-right"
  previewTheme:
    | "sipasi-pdam"
    | "nusa-terminal"
    | "fed-healthcare"
    | "synexa-stroke"
    | "seger-exergame"
    | "girantra-ai"
    | "physio-iot"
    | "silancer-web3"
    | "kotakfoto"
    | "smartwealth-ai"
    | "mindguard-ai"
    | "apila-law"
  coverImage?: string
  summary: string
  description: string
  storyParagraphs: [string, string]
  experienceLabel: string
  experienceId?: string
  contributions: string[]
  impactSummary: string
  impactStats: ImpactStat[]
  impacts: string[]
  highlights: string[]
  specs: [
    ProjectSpecCell,
    ProjectSpecCell,
    ProjectSpecCell,
    ProjectSpecCell,
    ProjectSpecCell,
    ProjectSpecCell,
  ]
  subSheetLeft: SubSheetData
  subSheetRight: SubSheetData
  repoUrl?: string
  liveUrl?: string
}
