import type { ProjectData, ProjectStatusType, SubSheetData, ProjectSpecCell, ImpactStat } from "./types"
export type { ProjectData, ProjectStatusType, SubSheetData, ProjectSpecCell, ImpactStat }

export const PROJECT_STATUS_LEGEND: {
  type: ProjectStatusType
  label: string
}[] = [
  { type: "internship", label: "INTERNSHIP // PROSES" },
  { type: "competition", label: "LOMBA // PROSES" },
  { type: "thesis", label: "SKRIPSI // PROSES" },
  { type: "coursework", label: "PROYEK // AKTIF" },
]

export const PROJECTS: ProjectData[] = [
  {
    slug: "sipasi-pdam-surakarta",
    number: "01",
    sheetCode: "PRJ-01",
    category: "fullstack",
    categoryLabel: "INTERNSHIP · FULL-STACK",
    discipline: "Full-Stack Enterprise Development",
    perspectiveLabel: "PDAM TIRTA MAKMUR SKH · INTERNSHIP (6 APR – 16 MAY 2026)",
    scaleBadge: "NEXT.JS 16",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "SIPASI PDAM",
    subtitle: "Paperless Document & Correspondence Management System",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
      "QR PDF Signing",
      "GitHub",
    ],
    year: "2026",
    role: "Full-Stack Developer",
    status: "Internship · PDAM SKH",
    statusType: "internship",
    reticleCorner: "bottom-left",
    previewTheme: "sipasi-pdam",
    experienceLabel: "PDAM Tirta Makmur SKH",
    experienceId: "exp-01",
    summary:
      "A web-based document management system built for PDAM Tirta Makmur SKH to digitalize internal correspondence workflows, streamline document processing, and improve administrative efficiency through RBAC, QR-verified PDF signatures, and audit logging.",
    description:
      "A paperless web-based document management system designed to digitalize internal correspondence workflows, multi-role dispositions, and QR-verified PDF digital signatures for PDAM Tirta Makmur SKH.",
    storyParagraphs: [
      "Developed during my Full-Stack Web Developer Internship at PDAM Tirta Makmur SKH (6 April – 16 May 2026), SIPASI replaces manual paper-based employee correspondence with a structured, paperless web platform built on Next.js 16 and React 19.",
      "The system provides role-based dashboards for administrators, dispatchers, and staff, backed by a PostgreSQL database with Prisma ORM for disposition workflows and status tracking, QR code-based digital signatures embedded into PDF documents for verification, and role-based authentication with comprehensive audit logging.",
    ],
    contributions: [
      "Developed a responsive web application using Next.js 16 and React 19 featuring role-based dashboards for administrators, dispatchers, and staff",
      "Designed a PostgreSQL database schema with Prisma ORM to support document management, disposition workflows, and real-time status tracking",
      "Implemented QR code-based digital signatures integrated directly into PDF documents to support document authenticity verification",
      "Built role-based access control (RBAC) and security audit logging to manage permissions and trace all document activities",
      "Collaborated with administrative and IT stakeholders through weekly progress reviews to align system functionality with operational requirements",
    ],
    impactSummary:
      "Streamlined internal employee correspondence and disposition workflows at PDAM Tirta Makmur SKH into a transparent, auditable, paperless web system.",
    impactStats: [
      {
        value: "100%",
        label: "Paperless Correspondence",
      },
      {
        value: "3 Roles",
        label: "Admin · Dispatcher · Staff",
      },
      {
        value: "QR PDF",
        label: "Embedded Verification",
      },
    ],
    impacts: [
      "Digitalized internal employee correspondence and disposition routing across operational units",
      "Enabled instant document verification via QR code-based digital signatures embedded in exported PDFs",
      "Improved accountability and governance through role-based access control and timestamped audit logs",
      "Aligned system workflows directly with administrative and IT stakeholder needs via weekly progress reviews",
    ],
    highlights: [
      "Role-based dashboards for administrators, dispatchers, and staff (RBAC)",
      "PostgreSQL and Prisma ORM schema for disposition workflows and status tracking",
      "QR code-based digital signatures embedded into PDF documents for verification",
      "Role-based authentication and audit logging for complete activity traceability",
    ],
    specs: [
      {
        label: "ORGANIZATION",
        value: "PDAM Tirta Makmur SKH",
      },
      {
        label: "ROLE & TIMELINE",
        value: "Full-Stack Developer · 6 Apr – 16 May 2026",
      },
      {
        label: "FRONTEND STACK",
        value: "Next.js 16 · React 19 · TypeScript · Tailwind CSS",
      },
      {
        label: "DATABASE & ORM",
        value: "PostgreSQL · Prisma ORM",
      },
      {
        label: "SECURITY & PDF",
        value: "RBAC · QR Code PDF Signatures · Audit Logging",
      },
      {
        label: "IMPACT",
        value: "Paperless Internal Correspondence Workflow",
      },
    ],
    subSheetLeft: {
      code: "PRJ-01.A",
      label: "MULTI-ROLE DISPOSITION WORKFLOW",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "ui-dashboard",
      highlights: [
        "Role-Isolated Views (Admin, Dispatcher, Staff)",
        "Document Disposition Routing & Status Tracking",
        "Centralized Correspondence Archive & Search",
      ],
      caption:
        "Responsive multi-role dashboard orchestrating incoming correspondence, disposition workflows, and real-time status tracking.",
    },
    subSheetRight: {
      code: "PRJ-01.B",
      label: "QR DIGITAL SIGNATURE & AUDIT ENGINE",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "qr-signature",
      highlights: [
        "QR Code Digital Signatures Integrated into PDFs",
        "Role-Based Access Control (RBAC) Permissions",
        "Comprehensive Document Activity Audit Logging",
      ],
      caption:
        "Automated PDF verification pipeline embedding QR code signatures and logging every document interaction in PostgreSQL.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
  {
    slug: "nusaterminal-ai-investor",
    number: "02",
    sheetCode: "PRJ-02",
    category: "applied-ai",
    categoryLabel: "COMPETITION · APPLIED AI",
    discipline: "Full-Stack & Applied AI Engineering",
    perspectiveLabel: "HACKATHON X DIGDAYA · 23 FEB – 26 SEP 2026",
    scaleBadge: "FASTAPI + RAG",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "NusaTerminal",
    subtitle: "AI-Powered Investment Analysis Platform",
    techStack: [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Gemini 1.5 Flash",
      "IndoBERT",
      "yfinance",
      "Uvicorn",
      "GitHub",
    ],
    year: "2026",
    role: "Full-Stack & AI Engineer",
    status: "Hackathon X Digdaya",
    statusType: "competition",
    reticleCorner: "top-right",
    previewTheme: "nusa-terminal",
    experienceLabel: "Hackathon X Digdaya",
    experienceId: "exp-02",
    summary:
      "An AI-powered investment analysis platform for Indonesian retail investors integrating market data, IndoBERT financial news sentiment classification, and a Retrieval-Augmented Generation (RAG) chatbot to support data-driven investment insights.",
    description:
      "An AI-powered investment analysis platform for Indonesian retail investors combining FastAPI market data services, IndoBERT news sentiment analysis, and a ChromaDB + Gemini 1.5 Flash RAG chatbot.",
    storyParagraphs: [
      "Built for Hackathon X Digdaya (23 February – 26 September 2026), NusaTerminal is an AI-powered investment analysis platform designed to help Indonesian retail investors make data-driven decisions using structured market data and NLP insights.",
      "The backend delivers RESTful APIs built with FastAPI and Uvicorn, combining automated yfinance data retrieval pipelines with caching, an IndoBERT model for Indonesian financial news sentiment classification, and a Retrieval-Augmented Generation (RAG) pipeline powered by ChromaDB and Gemini 1.5 Flash for context-aware responses.",
    ],
    contributions: [
      "Developed RESTful APIs using FastAPI and Uvicorn to deliver market data, analytical insights, and sentiment scores to the client application",
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline using ChromaDB and Gemini 1.5 Flash to retrieve relevant financial context and generate grounded responses",
      "Integrated IndoBERT for Indonesian financial news sentiment classification beyond conventional keyword-based approaches",
      "Built automated market data retrieval pipelines using yfinance and implemented data caching to improve availability and retrieval efficiency",
    ],
    impactSummary:
      "Unified Indonesian market data, IndoBERT financial news sentiment analysis, and a context-aware RAG chatbot into a single investment research platform for retail investors.",
    impactStats: [
      {
        value: "RAG",
        label: "ChromaDB + Gemini 1.5 Flash",
      },
      {
        value: "IndoBERT",
        label: "Financial News Sentiment",
      },
      {
        value: "FastAPI",
        label: "Cached yfinance Pipelines",
      },
    ],
    impacts: [
      "Analyzed Indonesian financial news sentiment semantically using IndoBERT instead of rigid keyword matching",
      "Grounded investment Q&A responses against retrieved market context via ChromaDB vector search and Gemini 1.5 Flash",
      "Improved market data availability and response speed through automated yfinance pipelines with caching",
      "Delivered a cohesive backend architecture serving analytical and sentiment endpoints cleanly over FastAPI",
    ],
    highlights: [
      "RESTful APIs built with FastAPI and Uvicorn for market and sentiment telemetry",
      "RAG pipeline using ChromaDB and Gemini 1.5 Flash for context-aware responses",
      "IndoBERT integration for Indonesian financial news sentiment classification",
      "Automated yfinance data retrieval pipelines with caching for retrieval efficiency",
    ],
    specs: [
      {
        label: "COMPETITION",
        value: "Hackathon X Digdaya (23 Feb – 26 Sep 2026)",
      },
      {
        label: "ROLE",
        value: "Full-Stack & AI Engineer",
      },
      {
        label: "BACKEND & DATA",
        value: "Python · FastAPI · Uvicorn · yfinance",
      },
      {
        label: "RAG ARCHITECTURE",
        value: "ChromaDB Vector Store · Gemini 1.5 Flash",
      },
      {
        label: "NLP SENTIMENT",
        value: "IndoBERT Financial News Classifier",
      },
      {
        label: "TARGET AUDIENCE",
        value: "Indonesian Retail Investors",
      },
    ],
    subSheetLeft: {
      code: "PRJ-02.A",
      label: "CHROMADB + GEMINI 1.5 RAG PIPELINE",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "rag-pipeline",
      highlights: [
        "Financial News & Market Context Vector Indexing",
        "Semantic Retrieval via ChromaDB",
        "Context-Aware Synthesis with Gemini 1.5 Flash",
      ],
      caption:
        "Retrieval-Augmented Generation pipeline grounding chatbot answers in retrieved financial documents and market data.",
    },
    subSheetRight: {
      code: "PRJ-02.B",
      label: "INDOBERT NEWS SENTIMENT CLASSIFIER",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "sentiment-bert",
      highlights: [
        "Indonesian Financial News NLP Classification",
        "Context-Aware Sentiment Beyond Keyword Matching",
        "Cached yfinance Market Data Aggregation",
      ],
      caption:
        "IndoBERT sentiment classification pipeline paired with automated yfinance data retrieval and caching.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
  {
    slug: "decentralized-healthcare-skripsi",
    number: "03",
    sheetCode: "PRJ-03",
    category: "blockchain-ai",
    categoryLabel: "THESIS · FEDERATED AI & WEB3",
    discipline: "Federated AI & Web3 Architecture",
    perspectiveLabel: "MUHAMMADIYAH UNIVERSITY OF SURAKARTA · UNDERGRADUATE THESIS",
    scaleBadge: "PYTORCH + WEB3",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "FedCaretex",
    subtitle: "Decentralized Healthcare Platform for Diabetes Detection",
    techStack: [
      "Python",
      "FastAPI",
      "PyTorch",
      "Opacus DP",
      "Solidity",
      "Web3.py",
      "Next.js",
      "SHAP",
      "Captum",
      "Ethereum Testnet",
    ],
    year: "2026",
    role: "AI & Web3 Engineer",
    status: "Undergraduate Thesis · UMS",
    statusType: "thesis",
    reticleCorner: "bottom-left",
    previewTheme: "fed-healthcare",
    experienceLabel: "Undergraduate Thesis — UMS",
    experienceId: "exp-05",
    summary:
      "A privacy-preserving collaborative healthcare platform utilizing Federated Learning (PyTorch, FedAvg, Opacus Differential Privacy) to train diabetes detection models across hospital nodes without centralizing raw records, verified via Ethereum Smart Contracts.",
    description:
      "Privacy-preserving healthcare platform combining Federated Learning (PyTorch, FedAvg, Opacus DP), Ethereum Smart Contracts (Solidity), and Explainable AI (SHAP & Captum) across distributed hospitals.",
    storyParagraphs: [
      "Developed as my Undergraduate Thesis in Informatics at Muhammadiyah University of Surakarta, FedCaretex addresses a critical clinical challenge: training accurate diabetes detection models across multiple hospitals without centralizing or exposing confidential patient medical records.",
      "A Python/FastAPI coordinator orchestrates localized PyTorch training rounds using Federated Averaging (FedAvg) and Opacus Differential Privacy. Patient identity hashes are anchored on Ethereum Testnet via Solidity Smart Contracts and Web3.py, while clinicians review model predictions through Explainable AI (SHAP & Captum) dashboards built in Next.js.",
    ],
    contributions: [
      "Researched and architected a privacy-preserving collaborative machine learning system for early diabetes detection",
      "Engineered a Python/FastAPI coordinator managing Federated Averaging (FedAvg) rounds across distributed hospital nodes",
      "Integrated Opacus Differential Privacy (DP) with calibrated (ε, δ) noise injection to protect against patient data leakage",
      "Developed Ethereum Smart Contracts in Solidity with Web3.py for cryptographic identity hashing and round verification",
      "Built a Next.js web interface featuring a Patient Identity Portal and a Hospital Administrator Monitoring Dashboard",
      "Implemented Explainable AI (SHAP & Captum) visual attributions so clinicians can audit model risk predictions",
    ],
    impactSummary:
      "Enabled multi-hospital collaborative diabetes model training with formal differential privacy, on-chain auditability, and clinically interpretable Explainable AI outputs.",
    impactStats: [
      {
        value: "0%",
        label: "Raw Record Centralization",
      },
      {
        value: "FedAvg",
        label: "Distributed PyTorch Rounds",
      },
      {
        value: "SHAP",
        label: "Explainable Clinical Audit",
      },
    ],
    impacts: [
      "Preserved patient confidentiality by keeping raw medical records strictly within each local hospital node",
      "Anchored identity verification and aggregation integrity on Ethereum Testnet using Solidity Smart Contracts",
      "Provided clinicians with transparent SHAP and Captum feature attributions for every risk prediction",
      "Demonstrated end-to-end integration of Federated Learning, Differential Privacy, Web3, and Next.js",
    ],
    highlights: [
      "PyTorch Federated Learning coordinator with FedAvg parameter aggregation",
      "Opacus Differential Privacy bounding potential patient data leakage",
      "Solidity smart contracts on Ethereum Testnet via Web3.py",
      "Explainable AI dashboards in Next.js using SHAP and Captum",
    ],
    specs: [
      {
        label: "RESEARCH SCOPE",
        value: "Undergraduate Thesis (Skripsi) — UMS",
      },
      {
        label: "ROLE",
        value: "AI Engineer & Full-Stack Developer",
      },
      {
        label: "FEDERATED ENGINE",
        value: "PyTorch · FedAvg · Opacus Differential Privacy",
      },
      {
        label: "BLOCKCHAIN LAYER",
        value: "Solidity · Web3.py · Ethereum Testnet",
      },
      {
        label: "EXPLAINABLE AI",
        value: "SHAP & Captum Feature Attribution",
      },
      {
        label: "WEB INTERFACE",
        value: "Next.js Patient Portal & Hospital Dashboard",
      },
    ],
    subSheetLeft: {
      code: "PRJ-03.A",
      label: "FEDERATED LEARNING & OPACUS DP ENGINE",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "federated-nodes",
      highlights: [
        "Multi-Hospital Local Gradient Training",
        "Opacus (ε, δ) Differential Privacy Protection",
        "Global FedAvg Weight Aggregation Coordinator",
      ],
      caption:
        "Zero-raw-data collaborative training topology across hospital nodes with mathematical differential privacy guarantees.",
    },
    subSheetRight: {
      code: "PRJ-03.B",
      label: "SOLIDITY SMART CONTRACT & SHAP XAI",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "smart-contract",
      highlights: [
        "Keccak-256 Identity Hash Registry on Testnet",
        "Web3.py On-Chain Verification Pipeline",
        "SHAP & Captum Clinical Attribution Charts",
      ],
      caption:
        "Ethereum smart contract verification paired with Explainable AI charts for transparent medical diagnostics.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
  {
    slug: "synexa-stroke-management",
    number: "04",
    sheetCode: "PRJ-04",
    category: "mobile",
    categoryLabel: "COMPETITION · MOBILE & BACKEND",
    discipline: "Cross-Platform Mobile & Backend API",
    perspectiveLabel: "I2ASPO UGM (DEC 2025) & MTE MALAYSIA 2026",
    scaleBadge: "FLUTTER + NESTJS",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "Synexa Apps",
    subtitle: "Stroke Management & Health Monitoring System",
    techStack: [
      "Flutter",
      "Dart",
      "NestJS",
      "TypeScript",
      "Node.js",
      "RESTful API",
      "Supabase",
      "Firebase FCM",
    ],
    year: "2025",
    role: "Mobile & Backend Developer",
    status: "I2ASPO UGM & MTE Malaysia",
    statusType: "competition",
    reticleCorner: "top-left",
    previewTheme: "synexa-stroke",
    experienceLabel: "I2ASPO UGM & MTE Malaysia",
    experienceId: "exp-03",
    summary:
      "A mobile healthcare application designed to support stroke management through patient-focused health monitoring, oral medication tracking, guided rehabilitation routines, and integrated NestJS backend services.",
    description:
      "A cross-platform mobile stroke management system built with Flutter and Dart, synchronized with modular NestJS, TypeScript, and Node.js RESTful APIs for I2ASPO UGM and MTE Malaysia.",
    storyParagraphs: [
      "Developed for I2ASPO UGM (18–21 December 2025) and Malaysia Technology Expo (MTE 2026), Synexa Apps is a cross-platform mobile healthcare platform designed to support post-stroke management through health monitoring, structured exercise routines, and oral medication tracking.",
      "I built the cross-platform mobile client using Flutter and Dart alongside backend RESTful APIs in NestJS, TypeScript, and Node.js — applying modular software architecture and clean API synchronization to keep mobile and backend components maintainable.",
    ],
    contributions: [
      "Developed a cross-platform mobile application using Flutter and Dart supporting patient-focused healthcare monitoring and guided stroke exercises",
      "Built backend RESTful APIs using NestJS, TypeScript, and Node.js to handle application data, medication schedules, and business logic",
      "Integrated mobile application services with backend APIs to support reliable data exchange and state synchronization",
      "Applied modular software architecture and structured development practices to improve code maintainability across mobile and backend layers",
    ],
    impactSummary:
      "Delivered an integrated mobile and backend healthcare platform supporting post-stroke monitoring, exercise routines, and medication management for I2ASPO UGM and MTE Malaysia.",
    impactStats: [
      {
        value: "I2ASPO",
        label: "UGM Competition (Dec 2025)",
      },
      {
        value: "MTE",
        label: "Malaysia Technology Expo",
      },
      {
        value: "Flutter",
        label: "Cross-Platform + NestJS API",
      },
    ],
    impacts: [
      "Unified patient health monitoring, guided stroke rehabilitation exercises, and medication tracking in one mobile app",
      "Established clean, modular separation between the Flutter client and NestJS/TypeScript RESTful backend services",
      "Supported reliable data synchronization between patient mobile sessions and backend clinical records",
      "Represented Universitas Muhammadiyah Surakarta at I2ASPO UGM and MTE Malaysia",
    ],
    highlights: [
      "Cross-platform Flutter & Dart mobile app for patient-focused stroke monitoring",
      "Modular NestJS, TypeScript, and Node.js RESTful APIs for business logic",
      "Seamless mobile-to-backend API integration and data synchronization",
      "Structured, maintainable architecture across client and server codebases",
    ],
    specs: [
      {
        label: "COMPETITION",
        value: "I2ASPO UGM (18–21 Dec 2025) & MTE Malaysia",
      },
      {
        label: "ROLE",
        value: "Mobile & Backend Developer",
      },
      {
        label: "MOBILE CLIENT",
        value: "Flutter · Dart",
      },
      {
        label: "BACKEND SERVICE",
        value: "NestJS · TypeScript · Node.js RESTful API",
      },
      {
        label: "ARCHITECTURE",
        value: "Modular Client-Server Synchronization",
      },
      {
        label: "DOMAIN",
        value: "Stroke Management & Health Monitoring",
      },
    ],
    subSheetLeft: {
      code: "PRJ-04.A",
      label: "FLUTTER PATIENT MONITORING CLIENT",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "mobile-rehab",
      highlights: [
        "Patient-Focused Health & Medication Tracking",
        "Guided Post-Stroke Rehabilitation Routines",
        "Cross-Platform Flutter & Dart Implementation",
      ],
      caption:
        "Cross-platform Flutter interface built for post-stroke health monitoring and daily rehabilitation guidance.",
    },
    subSheetRight: {
      code: "PRJ-04.B",
      label: "NESTJS RESTFUL API & SYNC LAYER",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "nestjs-telemetry",
      highlights: [
        "Modular NestJS Controllers & TypeScript Services",
        "Structured RESTful API Data Exchange",
        "Maintainable Client-Backend Synchronization",
      ],
      caption:
        "NestJS, TypeScript, and Node.js backend architecture powering reliable synchronization with the Flutter app.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
  {
    slug: "seger-gamified-exergame",
    number: "05",
    sheetCode: "PRJ-05",
    category: "mobile-ai",
    categoryLabel: "COMPETITION · ON-DEVICE AI",
    discipline: "Adaptive Exergame & On-Device Vision",
    perspectiveLabel: "SAMSUNG INNOVATION CAMPUS · ADAPTIVE EXERGAME",
    scaleBadge: "ML KIT + LLAMA",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "SEGER Exergame",
    subtitle: "Adaptive Motion-Detection Exergame for Special Needs Children",
    techStack: [
      "Flutter",
      "Dart",
      "Google ML Kit Pose",
      "Google ML Kit Face",
      "llama.cpp (FFI)",
      "Riverpod",
      "Hive",
      "Rive",
      "Flutter TTS",
    ],
    year: "2025",
    role: "Mobile & AI Engineer",
    status: "Samsung Innovation Campus",
    statusType: "competition",
    reticleCorner: "bottom-right",
    previewTheme: "seger-exergame",
    experienceLabel: "Samsung Innovation Campus",
    experienceId: "exp-05",
    summary:
      "An adaptive mobile exergame built for children with special needs (ASD & Down Syndrome) using Flutter, Google ML Kit Pose & Face Detection, Rive animations, Text-to-Speech, Hive local storage, and on-device llama.cpp inference.",
    description:
      "Adaptive mobile exergame for children with ASD and Down Syndrome combining Flutter, Google ML Kit Pose & Face Detection, Rive interactive animations, and on-device LLM inference via llama.cpp.",
    storyParagraphs: [
      "Developed for Samsung Innovation Campus, SEGER is an adaptive exergame designed specifically to support motor skill development and physical activity for children with special needs, including Autism Spectrum Disorder (ASD) and Down Syndrome.",
      "Built in Flutter and Dart with Riverpod state management and Hive local persistence, SEGER runs fully on-device using Google ML Kit Pose & Face Detection for real-time movement tracking, Rive animations and Flutter TTS for engaging sensory feedback, and llama.cpp via FFI (`llama_cpp_dart`) for privacy-safe offline AI guidance.",
    ],
    contributions: [
      "Architected an adaptive Flutter exergame tailored to structured exercise modules for children with ASD and Down Syndrome",
      "Integrated on-device Google ML Kit Pose Detection and Face Detection with native camera streams and hardware permission handling",
      "Embedded an on-device LLM runtime using llama.cpp via FFI (llama_cpp_dart) alongside Flutter TTS for offline, privacy-preserving voice guidance",
      "Implemented reactive state management with Riverpod, local progress storage with Hive, and interactive Rive character animations",
    ],
    impactSummary:
      "Created a privacy-first, offline-capable adaptive exergame enabling children with ASD and Down Syndrome to practice guided motor exercises using only a smartphone camera.",
    impactStats: [
      {
        value: "100%",
        label: "On-Device Privacy (Offline)",
      },
      {
        value: "ML Kit",
        label: "Real-Time Pose & Face",
      },
      {
        value: "llama.cpp",
        label: "Local FFI LLM Engine",
      },
    ],
    impacts: [
      "Tailored physical exercise modules specifically for pediatric motor development in ASD and Down Syndrome",
      "Processed camera pose, face landmarks, and LLM inference 100% locally on-device with zero cloud video uploads",
      "Eliminated the need for external wearable sensors by leveraging standard smartphone cameras via Google ML Kit",
      "Enhanced engagement and accessibility using Rive interactive animations and Flutter Text-to-Speech prompts",
    ],
    highlights: [
      "Google ML Kit Pose & Face Detection running in real time on smartphone cameras",
      "On-device LLM integration via llama.cpp FFI (llama_cpp_dart) for offline guidance",
      "Interactive Rive animations and Flutter TTS audio feedback for sensory engagement",
      "Riverpod state management and Hive local database for offline progress tracking",
    ],
    specs: [
      {
        label: "PROGRAM",
        value: "Samsung Innovation Campus",
      },
      {
        label: "ROLE",
        value: "Mobile & AI Engineer",
      },
      {
        label: "MOBILE FRAMEWORK",
        value: "Flutter · Dart · Riverpod · Hive",
      },
      {
        label: "ON-DEVICE AI",
        value: "Google ML Kit (Pose & Face) · llama.cpp FFI",
      },
      {
        label: "EXPERIENCE & AUDIO",
        value: "Rive Animations · Flutter TTS",
      },
      {
        label: "TARGET AUDIENCE",
        value: "Children with Special Needs (ASD & Down Syndrome)",
      },
    ],
    subSheetLeft: {
      code: "PRJ-05.A",
      label: "ML KIT POSE & FACE DETECTION PIPELINE",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "camera-pose",
      highlights: [
        "Google ML Kit Pose & Face Landmark Tracking",
        "Real-Time Camera Stream & Permission Management",
        "100% On-Device Processing for Child Privacy",
      ],
      caption:
        "On-device vision pipeline tracking body pose and facial cues in real time without uploading video to the cloud.",
    },
    subSheetRight: {
      code: "PRJ-05.B",
      label: "ADAPTIVE RIVE, TTS & LOCAL LLM LOOP",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "gamification-engine",
      highlights: [
        "On-Device llama.cpp FFI Adaptive Prompts",
        "Rive Animations & Flutter Text-to-Speech Cues",
        "Offline Progress Persistence with Hive & Riverpod",
      ],
      caption:
        "Adaptive feedback engine combining Rive visuals, voice guidance, and local Hive storage for pediatric therapy.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
  {
    slug: "girantra-ai-agri-marketplace",
    number: "06",
    sheetCode: "PRJ-06",
    category: "mobile",
    categoryLabel: "COMPETITION · MOBILE MARKETPLACE",
    discipline: "Cross-Platform Mobile & Cloud Backend",
    perspectiveLabel: "GIRANTRA · FLUTTER + SUPABASE MARKETPLACE",
    scaleBadge: "FLUTTER + SUPABASE",
    dimWidth: "1920",
    dimHeight: "1080",
    title: "Girantra",
    subtitle: "Cross-Platform Buyer & Seller Mobile Marketplace",
    techStack: [
      "Flutter",
      "Dart",
      "Supabase Auth",
      "Supabase PostgreSQL",
      "Supabase Storage",
      "image_picker",
      "SharedPreferences",
      "flutter_dotenv",
    ],
    year: "2025",
    role: "Mobile & Backend Developer",
    status: "Mobile Marketplace App",
    statusType: "competition",
    reticleCorner: "top-right",
    previewTheme: "girantra-ai",
    experienceLabel: "Mobile Marketplace — Flutter & Supabase",
    experienceId: "exp-02",
    summary:
      "A comprehensive Flutter mobile marketplace bridging buyers and sellers with dedicated buyer and seller workflows — featuring dynamic product filtering, wishlist, shopping cart & checkout, seller dashboards, and Supabase Auth, PostgreSQL, and Storage.",
    description:
      "Cross-platform Flutter mobile marketplace backed by Supabase Auth, PostgreSQL, and Cloud Storage with dedicated buyer shopping flows and seller product management dashboards.",
    storyParagraphs: [
      "Girantra is a Flutter-based cross-platform mobile marketplace engineered to bridge buyers and registered sellers within a clean, component-based mobile experience. Buyers can browse listings with dynamic category, price, and rating filters, save items to wishlists, and complete orders through an integrated cart and checkout flow.",
      "Users can seamlessly upgrade their accounts to sellers to access dedicated product management dashboards and image uploads powered by `image_picker`, all backed by Supabase Auth, Supabase PostgreSQL, and Supabase Cloud Storage.",
    ],
    contributions: [
      "Developed dedicated buyer and seller mobile interfaces in Flutter and Dart using modular screen and atomic widget architecture",
      "Implemented secure authentication, user profiles, and seamless buyer-to-seller account upgrade flows via Supabase Auth",
      "Built dynamic product browsing with multi-criteria filtering (category, price, rating), wishlist management, and cart-to-checkout flows",
      "Integrated Supabase PostgreSQL for real-time product/order persistence and Supabase Storage with image_picker for seller product uploads",
    ],
    impactSummary:
      "Delivered a complete dual-role mobile marketplace combining smooth buyer checkout flows and seller catalog management on a unified Flutter and Supabase stack.",
    impactStats: [
      {
        value: "2 Roles",
        label: "Buyer & Seller Interfaces",
      },
      {
        value: "Supabase",
        label: "Auth · PostgreSQL · Storage",
      },
      {
        value: "Flutter",
        label: "Modular Component UI",
      },
    ],
    impacts: [
      "Enabled ordinary buyers to seamlessly register as sellers and manage product listings directly from mobile",
      "Simplified product discovery with dynamic category, price, and rating filtering alongside wishlist and notifications",
      "Secured user sessions, relational product/cart records, and media assets using Supabase Auth, PostgreSQL, and Storage",
      "Structured reusable atomic UI widgets (ProductCard, ProductListTile, FilterDialog) for fast feature iteration",
    ],
    highlights: [
      "Dedicated Buyer (browse, filter, wishlist, cart, checkout) & Seller dashboards",
      "Supabase Auth, PostgreSQL relational database, and Cloud Storage integration",
      "Product media upload workflow using image_picker and Supabase Storage",
      "Modular Flutter architecture with reusable atomic UI components",
    ],
    specs: [
      {
        label: "PLATFORM",
        value: "Cross-Platform Mobile Marketplace",
      },
      {
        label: "ROLE",
        value: "Mobile & Backend Developer",
      },
      {
        label: "MOBILE FRAMEWORK",
        value: "Flutter · Dart · Atomic UI Widgets",
      },
      {
        label: "CLOUD BACKEND",
        value: "Supabase Auth · PostgreSQL · Storage",
      },
      {
        label: "KEY CAPABILITIES",
        value: "Dynamic Filters · Wishlist · Cart · Seller Dashboard",
      },
      {
        label: "MEDIA & STATE",
        value: "image_picker · SharedPreferences · flutter_dotenv",
      },
    ],
    subSheetLeft: {
      code: "PRJ-06.A",
      label: "BUYER BROWSE, FILTER & CHECKOUT FLOW",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "gemini-agri",
      highlights: [
        "Dynamic Filtering by Category, Price & Rating",
        "Wishlist, Cart & Streamlined Checkout Flow",
        "Order Status & System Notifications",
      ],
      caption:
        "Clean buyer experience featuring dynamic catalog filtering, saved wishlists, and end-to-end cart checkout.",
    },
    subSheetRight: {
      code: "PRJ-06.B",
      label: "SELLER DASHBOARD & SUPABASE CLOUD",
      dimTop: "1440",
      dimSide: "900",
      moduleType: "supabase-sync",
      highlights: [
        "Quick Buyer-to-Seller Account Upgrade",
        "Product Listing & image_picker Cloud Uploads",
        "Supabase Auth, PostgreSQL & Storage Backend",
      ],
      caption:
        "Seller management module backed by Supabase Auth, PostgreSQL database, and Cloud Storage.",
    },
    repoUrl: "https://github.com/nurillanwarr",
  },
]
