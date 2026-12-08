import React from "react"
import {
  WebIllustration,
  BackendIllustration,
  AiIllustration,
  MobileIllustration,
} from "./components/AboutSkillIllustrations"

export interface SkillTagItem {
  name: string
  category?: "lang" | "tool"
  featured?: boolean
}

export interface SkillDomainCardData {
  id: string
  code: string
  title: string
  level: string
  levelVariant: "expert" | "core"
  description: string
  illustration: React.FC
  initialVisibleCount: number
  tags: SkillTagItem[]
}

/**
 * Matriks Keahlian Teknis — Diselaraskan 100% dengan bagian SKILLS pada /public/resume.pdf.
 */
export const SKILL_DOMAIN_CARDS: SkillDomainCardData[] = [
  {
    id: "web",
    code: "SPEC // 01",
    title: "Frontend Engineering",
    level: "Core Stack",
    levelVariant: "expert",
    description:
      "Building responsive, accessible, and maintainable web applications with modern React, Next.js, and strongly typed TypeScript.",
    illustration: WebIllustration,
    initialVisibleCount: 6,
    tags: [
      { name: "Next.js", featured: true },
      { name: "React.js", featured: true },
      { name: "TypeScript", featured: true },
      { name: "Tailwind CSS", featured: true },
      { name: "Bootstrap", featured: false },
      { name: "Figma", category: "tool" },
      { name: "Vercel", category: "tool" },
      { name: "Git & GitHub", category: "tool" },
    ],
  },
  {
    id: "api",
    code: "SPEC // 02",
    title: "Backend & Database Architecture",
    level: "Core Stack",
    levelVariant: "expert",
    description:
      "Designing RESTful APIs, role-based access control (RBAC), relational database schemas, and reliable server-side business logic.",
    illustration: BackendIllustration,
    initialVisibleCount: 6,
    tags: [
      { name: "Node.js", featured: true },
      { name: "NestJS", featured: true },
      { name: "Express.js", featured: true },
      { name: "Python & FastAPI", featured: true },
      { name: "PostgreSQL", featured: true },
      { name: "Prisma ORM", featured: true },
      { name: "RESTful API", featured: false },
      { name: "MySQL", featured: false },
      { name: "Supabase", featured: false },
      { name: "Firebase", featured: false },
      { name: "Docker", category: "tool" },
      { name: "Postman", category: "tool" },
    ],
  },
  {
    id: "mobile",
    code: "SPEC // 03",
    title: "Mobile & DevOps / QA",
    level: "Production",
    levelVariant: "expert",
    description:
      "Developing cross-platform mobile applications synchronized with backend APIs, supported by CI/CD workflows and structured testing.",
    illustration: MobileIllustration,
    initialVisibleCount: 6,
    tags: [
      { name: "Flutter", featured: true },
      { name: "Dart", featured: true },
      { name: "GitHub Actions", featured: true },
      { name: "Docker", category: "tool" },
      { name: "Unit Testing", featured: false },
      { name: "UAT & User Testing", featured: false },
      { name: "API Integration", featured: false },
      { name: "Vercel CI/CD", category: "tool" },
    ],
  },
  {
    id: "ai",
    code: "SPEC // 04",
    title: "Applied AI & Machine Learning",
    level: "Applied Focus",
    levelVariant: "core",
    description:
      "Integrating Large Language Models, Retrieval-Augmented Generation (RAG) pipelines, and NLP models into practical software products.",
    illustration: AiIllustration,
    initialVisibleCount: 5,
    tags: [
      { name: "Applied AI", featured: true },
      { name: "LLMs Integration", featured: true },
      { name: "RAG (ChromaDB)", featured: true },
      { name: "Gemini 1.5 Flash", featured: true },
      { name: "IndoBERT", featured: true },
      { name: "Machine Learning", featured: false },
      { name: "Python", featured: false },
      { name: "Data Caching", category: "tool" },
    ],
  },
]
