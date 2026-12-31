import type { Achievement } from "./types"

/**
 * English titles for all 17 Dicoding courses (and Indonesian override for ach-01).
 */
export const ACHIEVEMENT_NAME_EN: Record<string, string> = {
  "ach-04": "Project Management Fundamentals",
  "ach-05": "Applied AI in Web Applications",
  "ach-06": "Applied Machine Learning with Google Cloud",
  "ach-07": "Building Machine Learning Systems (MLOps)",
  "ach-08": "Generative AI & LLM Engineering",
  "ach-09": "Applied Machine Learning for Flutter",
  "ach-10": "Deep Learning Fundamentals",
  "ach-11": "Data Science Fundamentals",
  "ach-12": "UX Design Fundamentals",
  "ach-13": "Artificial Intelligence Fundamentals",
  "ach-14": "Machine Learning for Beginners",
  "ach-15": "Back-End Development with Python",
  "ach-16": "Web Programming Fundamentals",
  "ach-17": "Front-End Web Development for Beginners",
  "ach-18": "Back-End Development with JavaScript",
  "ach-19": "Cloud & Generative AI Fundamentals on AWS",
  "ach-20": "JavaScript Programming Fundamentals",
}

export const ACHIEVEMENT_NAME_ID: Record<string, string> = {
  "ach-01": "I2ASPO UGM 2025 — Medali Perak (IoT dan Aplikasinya)",
}

export function getAchievementName(achievement: Achievement, isId: boolean): string {
  if (isId) return ACHIEVEMENT_NAME_ID[achievement.id] ?? achievement.name
  return ACHIEVEMENT_NAME_EN[achievement.id] ?? achievement.name
}

/**
 * English descriptions for all 20 verified credentials.
 * Default `achievement.description` in data.ts is Indonesian.
 */
export const ACHIEVEMENT_DESC_EN: Record<string, string> = {
  "ach-01":
    "Silver Medal in the IoT and Its Applications category at the Indonesia International Applied Science Project Olympiad (I2ASPO) 2025 for Smart Stroke: a smartwatch innovation for medication monitoring and sensorimotor exercises for stroke patients.",
  "ach-02":
    "Certificate of Merit for participating and contributing to AI solutions for social good at the regional ASEAN level through the AI Ready ASEAN Youth Challenge.",
  "ach-03":
    "Certificate of appreciation as a participant in UI/UX Competition Vol 1: 'Campus of The Future: Smart Design for Digital Innovation and Collaboration'.",
  "ach-04":
    "Verified Dicoding certification (11 hours) covering the project management lifecycle, Waterfall, Agile, Lean, Six Sigma methodologies, organizational structures, and the PMO role.",
  "ach-05":
    "Verified Dicoding certification (50 hours) on integrating pre-trained Computer Vision (CNN) and Generative AI models directly in the browser with offline PWA and Service Worker support.",
  "ach-06":
    "Verified Dicoding certification (40 hours) on managing TensorFlow models in production and deploying cloud-based Machine Learning applications on Google Cloud Platform.",
  "ach-07":
    "Verified Dicoding certification (90 hours) on building reliable end-to-end Machine Learning systems with data pipelines, model serving, monitoring, and automated retraining.",
  "ach-08":
    "Verified Dicoding certification (90 hours) covering end-to-end Large Language Model (LLM) engineering, from architecture customization and compute optimization to production deployment.",
  "ach-09":
    "Verified Dicoding certification (60 hours) on integrating on-device Machine Learning models into Flutter apps for real-time camera and gallery image classification.",
  "ach-10":
    "Verified Dicoding certification (110 hours) spanning computer vision, natural language processing (NLP), neural network architecture design, and deep learning model deployment.",
  "ach-11":
    "Verified Dicoding certification (11 hours) introducing core Data Science concepts, data workflows, and evidence-based decision making.",
  "ach-12":
    "Verified Dicoding certification (23 hours) following the Design Thinking framework: user research, ideation, prototyping, and usability testing documented in a UX case study.",
  "ach-13":
    "Verified Dicoding certification (10 hours) introducing Artificial Intelligence fundamentals, data readiness for AI, Machine Learning, and Deep Learning.",
  "ach-14":
    "Verified Dicoding certification (90 hours) on building classification, regression, clustering, evaluation metrics, and Machine Learning pipelines using Python and Scikit-Learn.",
  "ach-15":
    "Verified Dicoding certification (40 hours) on engineering structured, secure, and tested server-side services and RESTful APIs with Python.",
  "ach-16":
    "Verified Dicoding certification (41 hours) covering semantic HTML5 markup, responsive Flexbox/Grid CSS3 layouts, and modern web standards.",
  "ach-17":
    "Verified Dicoding certification (45 hours) on building interactive web applications using DOM manipulation, event handling, and browser Web Storage.",
  "ach-18":
    "Verified Dicoding certification (45 hours) on designing RESTful APIs using Node.js with modular routing, proper HTTP status handling, and automated testing.",
  "ach-19":
    "Verified Dicoding × AWS certification (13 hours) covering cloud computing architecture, networking, storage, IAM security, and Generative AI services on Amazon Web Services.",
  "ach-20":
    "Verified Dicoding certification (46 hours) covering modern JavaScript (ES6+), functional programming, OOP, asynchronous Promises/Async-Await, and modularization.",
}

const MONTH_ID_MAP: Record<string, string> = {
  January: "Januari",
  February: "Februari",
  March: "Maret",
  April: "April",
  May: "Mei",
  June: "Juni",
  July: "Juli",
  August: "Agustus",
  September: "September",
  October: "Oktober",
  November: "November",
  December: "Desember",
}

export function formatAchievementDate(dateStr: string | null, isId: boolean): string {
  if (!dateStr) return isId ? "Seumur Hidup" : "No Expiration"
  if (!isId) return dateStr
  return dateStr.replace(
    /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g,
    (m) => MONTH_ID_MAP[m] ?? m
  )
}

export function getAchievementDescription(achievement: Achievement, isId: boolean): string {
  if (isId) return achievement.description
  return ACHIEVEMENT_DESC_EN[achievement.id] ?? achievement.description
}
