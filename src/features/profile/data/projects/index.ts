import type { Project } from "../../types/projects";

export const PROJECTS: Project[] = [
  // ── Featured 1: Sticky-Net ───────────────────────────────────────────────────
  {
    id: "sticky-net",
    slug: "sticky-net",
    category: "AI & Agents",
    image: "/images/projects/honey-pot.webp",
    title: "Sticky-Net - Autonomous AI Scam Honeypot",
    period: {
      start: "01.2026",
      end: "02.2026",
    },
    link: "https://github.com/heyitsgautham/sticky-net",
    liveLink: "https://stickynet-ai.web.app",
    skills: ["Python", "FastAPI", "React", "Google Cloud", "Docker", "pytest"],
    summary:
      "Multi-turn AI honeypot that detects scams, engages attackers, and extracts actionable intel",
    description: `Autonomous AI honeypot system that detects scam messages, engages scammers across multi-turn conversations, and extracts actionable intelligence (bank accounts, UPI IDs, phone numbers, phishing URLs) on Google Cloud Run.

**Key Highlights:**
- 4-stage pipeline: ~10ms regex pre-filter -> ~150ms Gemini Flash classifier -> adaptive engagement policy -> structured intelligence extraction
- Cautious (10-turn) and Aggressive (25-turn) persona modes with monotonic confidence scoring and stale-conversation exit guards
- Extracts 10+ fraud indicators including UPI IDs, bank accounts, IFSC codes, phone numbers, and phishing URLs
- Backed by ~450 offline pytest tests replacing live LLM calls with strict failure fakes`,
    intro:
      "An autonomous conversational AI honeypot that detects scam messages, engages scammers across multi-turn conversations, and extracts actionable intelligence for fraud prevention. Deployed live on Google Cloud Run with a hybrid ~10ms regex pre-filter and ~150ms Gemini Flash classifier.",
    metrics: [
      { label: "Regex Pre-Filter", value: "~10ms" },
      { label: "AI Classifier", value: "~150ms" },
      { label: "Offline Tests", value: "~450 pytest" },
      { label: "Intel Types", value: "10+ indicators" },
    ],
    uniqueFeatures: [
      "4-stage pipeline: ~10ms regex pre-filter -> ~150ms Gemini Flash classifier -> Engagement Policy -> Structured Intelligence Extraction",
      "Adaptive multi-turn engagement modes (10-turn cautious vs 25-turn aggressive) with persona consistency and monotonic confidence scoring",
      "Extracts 10+ intelligence types: UPI IDs, bank accounts, IFSC codes, phone numbers, beneficiary names, phishing URLs, and crypto wallets",
      "Validates 50+ Indian UPI providers and 50+ bank name patterns with structured Cloud Run logging and Firestore persistence",
      "Verified by ~450 offline pytest tests using strict LLM fakes to guarantee deterministic pipeline behavior",
    ],
    techStackDetail: [
      {
        label: "Frontend",
        items: "React 19, Tailwind CSS, shadcn/ui, Framer Motion",
      },
      { label: "Backend", items: "FastAPI, Python 3.11+, Pydantic" },
      {
        label: "AI/ML",
        items: "Gemini Flash, Regex Pre-filter, Multi-turn Agent Policy",
      },
      {
        label: "Infrastructure",
        items: "Google Cloud Run, Docker, Firestore, pytest",
      },
    ],
  },

  // ── Featured 2: Apify Store Scrapers & Video Transcripts MCP Server ──────────
  {
    id: "apify-store",
    slug: "apify-store",
    category: "Systems & Data",
    image: "/images/projects/apify-store.webp",
    title: "Apify Store Scrapers & Video Transcripts MCP",
    period: {
      start: "10.2026",
      end: "Present",
    },
    link: "https://apify.com/heyitsgautham",
    liveLink: "https://apify.com/heyitsgautham",
    skills: ["Python", "MCP", "Docker", "GitHub Actions", "pytest"],
    summary:
      "17 live paid data-extraction actors on Apify Store plus an MCP server for AI agents",
    description: `Suite of 17 live paid data-extraction actors published on the Apify Store (Workday jobs, Trustpilot, Capterra, YouTube bulk transcripts, Booking, Etsy, Google Trends, TripAdvisor, and more) plus a hosted Video Transcripts MCP server for AI agents.

**Key Highlights:**
- Pay-per-result actors with state-backed change detection (e.g., daily Workday job feeds emitting only newly posted roles to CSV/Slack via key-value state)
- Hosted MCP server exposing structured video transcripts and Vertex Gemini audio transcription fallback directly to AI agents
- Offline CI test suite (69+ test files patching httpx) with mypy type-checking and Docker image smoke checks`,
    intro:
      "A solo-shipped catalog of 17 live paid data-extraction actors on the Apify Store paired with a Video Transcripts MCP server for AI agents. Built for reliability with stateful incremental feeds, Vertex Gemini audio fallback, and offline network-mocked CI.",
    metrics: [
      { label: "Live Actors", value: "17 on Store" },
      { label: "AI Interface", value: "MCP Server" },
      { label: "Test Suite", value: "69+ test files" },
      { label: "Companion Repos", value: "8 public CLI/SDKs" },
    ],
    uniqueFeatures: [
      "17 live paid actors on Apify Store covering Workday jobs, Trustpilot, Capterra, TripAdvisor, Booking, Etsy, Google Trends, and bulk YouTube transcripts",
      "Video Transcripts MCP server exposing clean, timestamped transcript tools directly to Claude, Cursor, and custom AI agents",
      "Stateful change-detection feeds using Apify Key-Value Stores so scheduled runs surface only brand-new postings or reviews",
      "Automated Vertex Gemini speech-to-text fallback when native captions are unavailable",
      "69+ offline test files patching httpx responses alongside mypy strict type checks and Docker build verification in GitHub Actions",
    ],
    techStackDetail: [
      { label: "Core", items: "Python 3.12, httpx, Pydantic, Apify SDK" },
      {
        label: "AI & Protocols",
        items: "Model Context Protocol (MCP), Vertex Gemini Audio STT",
      },
      {
        label: "Testing & CI",
        items: "pytest, offline HTTP mocking, mypy, Docker, GitHub Actions",
      },
      {
        label: "Distribution",
        items:
          "Apify Store (17 live actors), 8 public Python/curl companion repos",
      },
    ],
  },

  // ── Featured 3: SkillSync ────────────────────────────────────────────────────
  {
    id: "skillsync",
    slug: "skill-sync",
    category: "Full-Stack & Cloud",
    image: "/images/projects/skil-sync.webp",
    title: "SkillSync - Enterprise RAG Resume Screening",
    period: {
      start: "09.2025",
      end: "11.2025",
    },
    link: "https://github.com/heyitsgautham/skil-sync-fullstack",
    skills: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "ChromaDB",
      "AWS",
      "Docker",
    ],
    summary:
      "Full-stack RAG hiring platform with Gemini 2.5 scoring, PII redaction, and Excel export",
    description: `Full-stack RAG resume-screening platform built during my Presidio internship, reducing manual screening time by 98% with automated document parsing, weighted semantic ranking, and structured recruiter exports.

**Key Highlights:**
- Weighted 5-factor semantic candidate scoring with Google Gemini 2.5, ChromaDB, and sentence-transformers
- Anonymized candidate review mode with PDF/DOCX PII redaction (names, emails, phones, profile links)
- 10-key API failover rotation for resilient batch processing across large applicant pools
- Automated recruiter notifications and one-click Excel exports with evidence-backed score breakdowns`,
    intro:
      "A full-stack RAG resume-screening platform built during my Presidio internship that cuts manual screening time by 98%. Combines PDF/DOCX parsing, ChromaDB semantic search, weighted Gemini 2.5 scoring, anonymized review views, and one-click Excel reporting.",
    metrics: [
      { label: "Time Reduction", value: "98% faster" },
      { label: "Scoring Model", value: "5-factor RAG" },
      { label: "LLM Resilience", value: "10-key failover" },
      { label: "Storage", value: "Postgres + S3" },
    ],
    uniqueFeatures: [
      "Automated PDF/DOCX resume ingestion via PyMuPDF with structured skill, education, and experience extraction",
      "Weighted 5-factor semantic ranking combining Google Gemini 2.5 with ChromaDB vector similarity",
      "Anonymized review mode with automated PII redaction (names, contact info, profile links) for unbiased shortlisting",
      "10-key multi-provider API rotation with automatic failover to keep large batch screenings uninterrupted",
      "Automated recruiter email workflows (daily digests, interview invites) and one-click Excel exports with scoring rationale",
    ],
    techStackDetail: [
      { label: "Frontend", items: "React 19, TypeScript, Material UI, Vite" },
      {
        label: "Backend",
        items: "FastAPI, Python 3.11+, SQLAlchemy, Pydantic",
      },
      {
        label: "AI/ML",
        items: "Google Gemini 2.5, ChromaDB, sentence-transformers, PyMuPDF",
      },
      {
        label: "Database & Cloud",
        items: "PostgreSQL, AWS S3, Docker Compose",
      },
    ],
  },

  // ── Featured 4: Meru Coders (Chandas-AI) ────────────────────────────────────
  {
    id: "meru-coders",
    slug: "meru-coders",
    category: "AI & Agents",
    image: "/images/projects/meru-coders.webp",
    title: "Meru Coders - Chandas-AI Prosody Engine",
    period: {
      start: "11.2025",
      end: "12.2025",
    },
    link: "https://github.com/heyitsgautham/meru-coders",
    skills: ["Python", "Flask", "FastAPI", "React", "ChromaDB", "Docker"],
    summary:
      "SIH '25 Grand Finale (2nd place) multimodal Sanskrit meter analyzer with OCR, speech & RAG",
    description: `Multimodal Sanskrit prosody (Chandas) identification and learning platform built for the Smart India Hackathon 2025 Grand Finale (2nd Place).

**Key Highlights:**
- Verified 94.6% whole-verse accuracy and 99.3% first-line accuracy across a 147-verse golden benchmark, pinned by 109 test files and CI accuracy floors
- Catalogues 1,920+ Vedic and Classical meters backed by a 2,844-document ChromaDB RAG knowledge base
- Multimodal input pipeline supporting 9 Indian scripts via OCR, speech-to-text, text-to-speech, and PDF/DOCX uploads`,
    intro:
      "Built for the Smart India Hackathon 2025 Grand Finale (2nd Place), Chandas-AI is a multimodal Sanskrit prosody engine combining deterministic syllable-pattern matching with a 2,844-document ChromaDB RAG pipeline, 9-script OCR, and voice input.",
    metrics: [
      { label: "SIH '25 Finale", value: "2nd Place" },
      { label: "Benchmark (147v)", value: "94.6% / 99.3%" },
      { label: "Meter Corpus", value: "1,920+ meters" },
      { label: "Regression Suite", value: "109 test files" },
    ],
    uniqueFeatures: [
      "Verified 94.6% whole-verse and 99.3% first-line meter identification across 147 authentic Vedic and Classical reference verses",
      "109 automated test files with golden-dataset regression tests and CI accuracy floors preventing silent rule regressions",
      "Catalogues 1,920+ Sanskrit meters with a 2,844-document ChromaDB RAG knowledge base and Gemini-backed explanations",
      "Multimodal ingestion across 9 Indian scripts (Devanagari, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, etc.), audio STT/TTS, and document uploads",
      "Interactive Laghu-Guru (LG) learning lab and real-time WebSocket community feed",
    ],
    techStackDetail: [
      { label: "Frontend", items: "React, Vite, WebSockets" },
      { label: "Backend", items: "Python, Flask, FastAPI" },
      {
        label: "AI/ML & OCR",
        items:
          "ChromaDB RAG, Google Gemini, Tesseract OCR, Google Vision, STT/TTS",
      },
      {
        label: "Database & CI",
        items: "Supabase (PostgreSQL + Auth), 109 test files, GitHub Actions",
      },
    ],
  },

  // ── Featured 5: SecureWipe (Erase-Sure) ─────────────────────────────────────
  {
    id: "secure-wipe",
    slug: "secure-wipe",
    category: "Systems & Data",
    image: "/images/projects/secure-wipe.webp",
    title: "SecureWipe - NIST 800-88 Disk Sanitization",
    period: {
      start: "09.2025",
      end: "12.2025",
    },
    link: "https://github.com/heyitsgautham/erase-sure",
    skills: ["Rust", "Tauri", "Python", "FastAPI", "React", "Docker"],
    summary:
      "Rust CLI & Tauri desktop tool for NIST 800-88 disk wiping with Ed25519 verification certs",
    description: `Cross-platform NIST SP 800-88 compliant disk sanitization engine written in Rust with a Tauri desktop app, FastAPI verification portal, and Ed25519 cryptographically signed wipe certificates.

**Key Highlights:**
- Implements NIST 800-88 CLEAR, PURGE, and DESTROY workflows over nvme-cli and hdparm
- Generates tamper-evident Ed25519-signed JSON/PDF wipe certificates verifiable offline or via QR code
- Safe hardware-mocked CI: wipe tests run against temp files through a fake CommandRunner while CI refuses root execution`,
    intro:
      "A Rust CLI and Tauri desktop application for NIST SP 800-88 compliant disk sanitization, complete with Ed25519-signed tamper-proof verification certificates and a FastAPI verification portal. Engineered with strict safety boundaries so automated tests never touch real hardware.",
    metrics: [
      { label: "Standard", value: "NIST SP 800-88" },
      { label: "Attestation", value: "Ed25519 Signed" },
      { label: "Test Suite", value: "81 test files" },
      { label: "CI Safety", value: "Non-root + Fakes" },
    ],
    uniqueFeatures: [
      "NIST SP 800-88 CLEAR, PURGE, and DESTROY sanitization paths driving nvme-cli and hdparm for SSDs and HDDs",
      "Cryptographically signed Ed25519 wipe certificates with QR code verification through a FastAPI portal",
      "Hardware-safe testing architecture using a fake CommandRunner against temp files, with CI enforcing non-root execution and unprivileged Docker",
      "Native Tauri desktop GUI wrapping the Rust core engine for guided, mistake-proof operator workflows",
      "81 test files across Rust and Python enforcing a 70% coverage floor in GitHub Actions",
    ],
    techStackDetail: [
      {
        label: "Core Engine",
        items: "Rust, nvme-cli, hdparm, Ed25519 cryptography",
      },
      { label: "Desktop App", items: "Tauri, React, TypeScript" },
      {
        label: "Verification API",
        items: "FastAPI, Python, PDF/QR certificate generation",
      },
      {
        label: "Testing & CI",
        items:
          "Cargo test, pytest, fake CommandRunner, unprivileged Docker, GitHub Actions",
      },
    ],
  },

  // ── Featured 6: Rigcast ─────────────────────────────────────────────────────
  {
    id: "rigcast",
    slug: "rigcast",
    category: "Full-Stack & Cloud",
    image: "/images/projects/rigcast.webp",
    title: "Rigcast - Weather-Aware Truck Routing",
    period: {
      start: "12.2026",
    },
    link: "https://github.com/heyitsgautham/truck-weather-routing",
    liveLink: "https://rigcast.vercel.app",
    skills: [
      "React",
      "TypeScript",
      "Django",
      "Python",
      "Playwright",
      "GitHub Actions",
    ],
    summary:
      "Live full-stack routing app comparing up to 3 truck routes against checkpoint-ETA weather",
    description: `Live weather-aware commercial truck routing application comparing up to 3 candidate routes using real-time weather forecasts aligned to each checkpoint's exact ETA, powered by Valhalla, Open-Meteo, and Photon with zero paid API keys.

**Key Highlights:**
- Interactive MapLibre GL map with 48-hour departure timeline scrubbing and color-coded weather risk segments
- Pure-function domain layer modeling HOS rest-stop ETAs and multi-factor weather risk scoring
- OpenAPI-generated TypeScript client contracts plus 25 test files spanning pytest, Vitest, and Playwright E2E`,
    intro:
      "A live full-stack truck routing application that compares up to three candidate highway routes by aligning real-time Open-Meteo weather forecasts to each waypoint's exact driving and rest-stop ETA. Runs on Valhalla, Open-Meteo, and Photon with zero API keys required.",
    metrics: [
      { label: "Live Deployment", value: "Vercel + API" },
      { label: "Live Integrations", value: "3 zero-key APIs" },
      { label: "Forecast Window", value: "48h ETA scrub" },
      { label: "Test Coverage", value: "25 test files" },
    ],
    uniqueFeatures: [
      "Compares up to 3 alternative truck routes side by side using real Valhalla routing, Photon geocoding, and Open-Meteo hourly forecasts",
      "48-hour interactive departure timeline scrubber recalculating checkpoint ETAs and storm-exposure risk bands in real time",
      "Pure-function backend domain engine for rest-stop ETA scheduling and risk classification, cleanly separated from Django REST views",
      "OpenAPI schema-driven TypeScript API client keeping frontend and backend contracts strictly synchronized",
      "25 test files across pytest, Vitest, and Playwright E2E validating risk-band boundary conditions in GitHub Actions",
    ],
    techStackDetail: [
      {
        label: "Frontend",
        items: "React, TypeScript, MapLibre GL, Material UI, Vitest",
      },
      {
        label: "Backend",
        items: "Python, Django REST Framework, OpenAPI codegen",
      },
      {
        label: "Geo & Weather",
        items: "Valhalla Routing, Open-Meteo Forecasts, Photon Geocoding",
      },
      {
        label: "Testing & Deploy",
        items: "pytest, Vitest, Playwright E2E, GitHub Actions, Vercel",
      },
    ],
  },

  // ── Tier 2: AcademiaSync ────────────────────────────────────────────────────
  {
    id: "academiasync",
    slug: "academia-sync",
    category: "Full-Stack & Cloud",
    image: "/images/projects/academia-sync.webp",
    title: "AcademiaSync - Cloud LMS on AWS ECS",
    period: {
      start: "09.2025",
      end: "11.2025",
    },
    link: "https://github.com/heyitsgautham/AcademiaSync",
    skills: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "AWS",
      "Terraform",
      "Docker",
    ],
    summary:
      "3-service TypeScript LMS deployed to AWS ECS Fargate with Terraform IaC & real-Postgres tests",
    description: `Solo-built microservices Learning Management System with Next.js 14, two Node.js/Express backend services, PostgreSQL, Google OAuth 2.0, and production Terraform IaC targeting AWS ECS Fargate.

**Key Highlights:**
- 3 independent containerized services (Frontend, User Service, Course Service) with ALB routing and CloudWatch alerts
- Terraform infrastructure scanned with Checkov and Trivy in CI
- 117 + 149 backend Jest tests running against real PostgreSQL alongside 191 frontend tests`,
    intro:
      "A 3-service Learning Management System built with Next.js 14, Node.js/Express, and PostgreSQL, deployed to AWS ECS Fargate with Terraform Infrastructure-as-Code. Features Google OAuth 2.0, role-based dashboards for students, teachers, and admins, and full Checkov/Trivy IaC security scanning.",
    metrics: [
      { label: "Architecture", value: "3 microservices" },
      { label: "Cloud IaC", value: "AWS ECS + TF" },
      { label: "Backend Tests", value: "266 Jest (PG)" },
      { label: "Frontend Tests", value: "191 tests" },
    ],
    uniqueFeatures: [
      "3-service containerized architecture (Next.js frontend, User service, Course service) orchestrated with Docker health checks",
      "Full Terraform IaC provisioning AWS ECS Fargate, Application Load Balancer, and CloudWatch alarms, scanned by Checkov and Trivy",
      "Google OAuth 2.0 via NextAuth.js with httpOnly cookie sessions, JWT rotation, and 3-role RBAC (Student, Teacher, Admin)",
      "266 backend Jest integration tests running against live PostgreSQL plus 191 frontend unit/component tests in GitHub Actions",
    ],
    techStackDetail: [
      { label: "Frontend", items: "Next.js 14, React, TypeScript, Recharts" },
      { label: "Backend", items: "Node.js 20, Express, TypeScript, Swagger" },
      { label: "Database", items: "PostgreSQL 16" },
      {
        label: "Cloud & CI",
        items:
          "AWS ECS Fargate, Terraform, Checkov, Trivy, Docker, GitHub Actions",
      },
    ],
  },

  // ── Tier 2: Delivery Risk for Jira ──────────────────────────────────────────
  {
    id: "delivery-risk",
    slug: "delivery-risk",
    category: "Full-Stack & Cloud",
    image: "/images/projects/delivery-risk.webp",
    title: "Delivery Risk for Jira - Atlassian Forge App",
    period: {
      start: "09.2026",
      end: "10.2026",
    },
    link: "https://gauthamkrishna.dev/delivery-risk/docs.html",
    liveLink: "https://gauthamkrishna.dev/delivery-risk/docs.html",
    skills: ["JavaScript", "TypeScript", "Node.js"],
    summary:
      "Atlassian Forge Jira app detecting impossible cross-project dependencies & ranking blast radius",
    description: `Published Atlassian Forge app for Jira that detects cross-project blocking dependencies that are already impossible, ranks them by blast radius, and lets delivery leads stage and publish conflict-free date fixes.

**Key Highlights:**
- Runs on Atlassian with zero external egress (bundled IBM Plex fonts, no external calls)
- Risk engine evaluates 1,000 issues in 15ms and redraws 432 timeline bars in 15-47ms
- 18 test suites including 40 randomized fix-safety trials and 300 arrow-routing trials`,
    intro:
      "A published Atlassian Forge app for Jira designed like an air-traffic flight-strip board: it finds impossible cross-project blocking dependencies, ranks them by downstream blast radius, and lets leads stage and publish conflict-free schedule repairs without deleting or mutating issues prematurely.",
    metrics: [
      { label: "Risk Engine", value: "15ms / 1k issues" },
      { label: "SVG Redraw", value: "15-47ms (432 bars)" },
      { label: "Verification", value: "18 suites + 340 trials" },
      { label: "Trust Badge", value: "Zero external egress" },
    ],
    uniqueFeatures: [
      "Evaluates 1,000 Jira issues in 15ms and re-renders 432 timeline bars in 15-47ms with instant KVS draft persistence",
      "Stages fixes safely in Forge KVS and writes to Jira only on explicit Publish, with zero delete paths and partial-failure recovery",
      "Bundled IBM Plex font subsets with zero external network egress to retain Atlassian's Runs on Atlassian trust badge",
      "Optional Forge LLM risk summaries with daily per-site caps, prompt caching, and graceful rate-limit handling",
      "18 zero-framework test suites including 40 randomized trials proving fixes never worsen plans and 300 trials verifying arrow routing",
    ],
    techStackDetail: [
      {
        label: "Platform",
        items:
          "Atlassian Forge (Global Page, Project Page, Forge KVS, Forge LLM)",
      },
      {
        label: "Engine",
        items: "JavaScript ESM, Graph/Cycle Detection, Blast-Radius Ranking",
      },
      {
        label: "UI & Design",
        items:
          "Custom SVG Timeline, Air-Traffic Strip Board, Bundled IBM Plex Fonts",
      },
      {
        label: "Quality",
        items:
          "18 automated test suites, scope-drift audit, contrast & render checkers",
      },
    ],
  },

  // ── Tier 2: Multi-Label Emotion Classification ──────────────────────────────
  {
    id: "emotion-classification",
    slug: "emotion-classification",
    category: "AI & Agents",
    image: "/images/projects/emotion-classification.webp",
    title: "Multi-Label Emotion Classification - Kaggle 7th",
    period: {
      start: "10.2025",
      end: "12.2025",
    },
    link: "https://github.com/heyitsgautham/dl-genai-project-25-t3",
    liveLink: "https://huggingface.co/heyitsgautham/emotion-ensemble-distilled",
    skills: ["Python", "PyTorch", "Hugging Face", "Jupyter"],
    summary:
      "7th of ~200 on Kaggle private LB (0.898 Macro F1) with 10-model ensemble distilled 15GB -> 780MB",
    description: `IIT Madras DL & GenAI Kaggle competition solution ranking 7th of ~200 on the private leaderboard (0.898 Macro F1) using a 10-model DeBERTa-v3 and RoBERTa ensemble distilled into a compact production student model on Hugging Face.

**Key Highlights:**
- Ranked 7th of ~200 on Kaggle private leaderboard at 0.898 Macro F1
- 10-model multi-architecture ensemble (DeBERTa-v3-large, RoBERTa-large) with per-class threshold optimization
- Knowledge distillation compressing the 15 GB ensemble into a 780 MB DeBERTa-v3-base student model (~20x smaller, 4% performance delta)`,
    intro:
      "A competitive NLP solution ranking 7th of ~200 on the Kaggle private leaderboard (0.898 Macro F1) using a 10-model DeBERTa-v3 and RoBERTa ensemble, then distilled from 15 GB down to a 780 MB student model published on Hugging Face.",
    metrics: [
      { label: "Kaggle Private", value: "7th of ~200" },
      { label: "Private Score", value: "0.898 Macro F1" },
      { label: "Compression", value: "15GB -> 780MB" },
      { label: "Ensemble", value: "10 transformers" },
    ],
    uniqueFeatures: [
      "10-model cross-validated ensemble combining DeBERTa-v3-large and RoBERTa-large architectures with out-of-fold threshold tuning",
      "Knowledge distillation compressing the 15 GB teacher ensemble into a 780 MB DeBERTa-v3-base student model with only 4% F1 drop",
      "Full experiment tracking with Weights & Biases across learning-rate schedules, loss weighting, and multi-label calibration",
      "Published distilled weights publicly on Hugging Face Hub for fast single-model inference",
    ],
    techStackDetail: [
      {
        label: "Deep Learning",
        items: "PyTorch, Hugging Face Transformers, DeBERTa-v3, RoBERTa",
      },
      {
        label: "Optimization",
        items:
          "Knowledge Distillation, Out-of-Fold Ensembling, Threshold Tuning",
      },
      {
        label: "Tracking & Hosting",
        items: "Weights & Biases, Hugging Face Hub, Gradio",
      },
    ],
  },

  // ── Tier 2: N-W-I-S ─────────────────────────────────────────────────────────
  {
    id: "n-w-i-s",
    slug: "n-w-i-s",
    category: "Systems & Data",
    image: "/images/projects/n-w-i-s.webp",
    title: "N-W-I-S - Offset-Well Hazard Alerts",
    period: {
      start: "09.2026",
      end: "10.2026",
    },
    link: "https://github.com/heyitsgautham/n-w-i-s",
    skills: ["Python", "FastAPI", "Next.js", "TypeScript", "Docker", "pytest"],
    summary:
      "OCR & hazard-extraction pipeline verified across 1,759 real Equinor Volve drilling reports",
    description: `Document-ingestion and offset-well hazard-alerting system pairing Tesseract OCR with rule-based and structured extraction over real daily drilling reports.

**Key Highlights:**
- Ran hazard rules across 1,759 real Equinor Volve drilling reports, surfacing 379 hazards (91/100 verified correct on hand check)
- Tesseract OCR report parser recovered 118 of 120 planted incidents across 926 daily reports (including 190 scanned pages)
- Next.js + FastAPI workspace with citation bounding boxes and 85% pytest/Vitest CI floors`,
    intro:
      "A document-intelligence and hazard-alerting pipeline built with FastAPI, Tesseract OCR, and Next.js that extracts subsurface drilling hazards with page-level citations. Validated against 1,759 real Equinor Volve drilling reports.",
    metrics: [
      { label: "Real Reports", value: "1,759 Volve PDFs" },
      { label: "Hand Verified", value: "91 / 100 accurate" },
      { label: "OCR Recall", value: "118 / 120 incidents" },
      { label: "CI Floor", value: "85% test floor" },
    ],
    uniqueFeatures: [
      "Processed 1,759 real Equinor Volve daily drilling reports, surfacing 379 hazards with 91/100 precision verified by manual audit",
      "Tesseract OCR ingestion pipeline handling scanned PDFs (190 scanned pages) and finding 118 of 120 planted incidents across 926 reports",
      "Traceable alert UI linking every extracted hazard directly back to its source report page and bounding citation",
      "Dockerized FastAPI + Next.js stack enforcing 85% pytest and Vitest coverage floors in GitHub Actions",
    ],
    techStackDetail: [
      { label: "Frontend", items: "Next.js, TypeScript, Tailwind CSS, Vitest" },
      {
        label: "Backend & OCR",
        items: "Python, FastAPI, Tesseract OCR, PyMuPDF",
      },
      { label: "Testing & Infra", items: "pytest, Docker, GitHub Actions" },
    ],
  },

  // ── Tier 2: SOC Claim Ledger ────────────────────────────────────────────────
  {
    id: "soc-claim-ledger",
    slug: "soc-claim-ledger",
    category: "Systems & Data",
    image: "/images/projects/soc-claim-ledger.webp",
    title: "SOC Claim Ledger - Compliance Verifier",
    period: {
      start: "09.2026",
      end: "10.2026",
    },
    link: "https://github.com/heyitsgautham/soc-claim-ledger",
    skills: ["TypeScript", "Next.js", "Python", "FastAPI", "DuckDB", "Docker"],
    summary:
      "Offline compliance ledger recomputing SOC self-assessments in DuckDB SQL with TS parity",
    description: `Offline-first compliance verification app that recomputes every metric in a Security Operations Center's signed self-assessment directly from raw alert and case records in DuckDB SQL.

**Key Highlights:**
- Dual-engine parity: DuckDB SQL recomputation behind FastAPI held numerically identical to TypeScript reference calculations via automated parity tests
- Statistical anomaly detection flagging SLA deadline bunching, copy-pasted closure notes, and missing case records
- Offline zero-network Docker E2E test suite across 57 test files`,
    intro:
      "An offline compliance verifier that recomputes every attested figure in a SOC's signed self-assessment straight from raw Parquet alert and case records. Pairs DuckDB SQL behind FastAPI with a Next.js workspace and cross-language SQL/TypeScript parity tests.",
    metrics: [
      { label: "Query Engine", value: "DuckDB + Parquet" },
      { label: "Verification", value: "SQL = TS Parity" },
      { label: "Test Suite", value: "57 test files" },
      { label: "Deployment", value: "Offline Docker" },
    ],
    uniqueFeatures: [
      "Recomputes every attested compliance metric from raw Parquet logs in DuckDB SQL behind FastAPI",
      "Automated cross-language parity test suite asserting DuckDB SQL outputs match TypeScript domain calculations across every entity",
      "Statistical integrity checks surfacing SLA deadline bunching, duplicated closure notes, and orphaned alert records",
      "Zero-network offline Docker E2E test suite verifying air-gapped operation across 57 test files",
    ],
    techStackDetail: [
      { label: "Frontend", items: "Next.js, TypeScript, React" },
      {
        label: "Backend & Data",
        items: "Python, FastAPI, DuckDB, Apache Parquet",
      },
      {
        label: "Testing & Infra",
        items: "pytest, Vitest, Docker, offline E2E verification",
      },
    ],
  },

  // ── Tier 2: CareerForge ─────────────────────────────────────────────────────
  {
    id: "career-forge",
    slug: "career-forge",
    category: "Full-Stack & Cloud",
    image: "/images/projects/career-forge.webp",
    title: "CareerForge - GitHub-to-Resume AWS Pipeline",
    period: {
      start: "03.2026",
    },
    link: "https://github.com/heyitsgautham/career-forge",
    skills: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "AWS",
      "Docker",
      "pytest",
    ],
    summary:
      "AWS Bedrock + FastAPI pipeline turning GitHub repos into sandbox-compiled LaTeX resumes",
    description: `Serverless AWS and FastAPI platform turning GitHub repositories into structured one-page LaTeX resumes using AWS Bedrock Claude, Cognito authentication, KMS-encrypted OAuth tokens, and sandboxed LaTeX compilation.

**Key Highlights:**
- FastAPI + AWS Bedrock Claude pipeline analyzing repository structure into tailored LaTeX sections
- Sandboxed pdflatex compilation (-no-shell-escape, paranoid file access) with Cognito Google sign-in and KMS-encrypted GitHub tokens
- Nightly EventBridge + SNS digests and 141 test files enforcing an 80% backend coverage gate`,
    intro:
      "An AWS-native full-stack pipeline that analyzes GitHub repositories with AWS Bedrock Claude and compiles one-page LaTeX resumes inside a locked-down sandbox. Built with Cognito sign-in, KMS-encrypted tokens, DynamoDB, Lambda, and 141 automated test files.",
    metrics: [
      { label: "LLM & Cloud", value: "AWS Bedrock" },
      { label: "Security", value: "KMS + Sandbox TeX" },
      { label: "Test Suite", value: "141 test files" },
      { label: "Backend Floor", value: "80% coverage" },
    ],
    uniqueFeatures: [
      "AWS Bedrock Claude JSON pipeline extracting verified project architecture and skills directly from GitHub repositories",
      "Sandboxed LaTeX compilation using -no-shell-escape and paranoid file-access flags to safely render user PDFs",
      "AWS Cognito Google OAuth sign-in with KMS-encrypted GitHub access tokens stored in DynamoDB",
      "Scheduled nightly EventBridge + Lambda + SNS activity digests",
      "141 test files enforcing an 80% backend coverage floor in CI",
    ],
    techStackDetail: [
      { label: "Frontend", items: "Next.js, TypeScript, Tailwind CSS" },
      { label: "Backend", items: "Python, FastAPI, DynamoDB" },
      {
        label: "AWS & AI",
        items:
          "AWS Bedrock (Claude), Cognito, KMS, Lambda, EventBridge, SNS, S3",
      },
      {
        label: "Testing",
        items: "141 test files, pytest, 80% coverage CI gate",
      },
    ],
  },

  // ── Tier 2: OpenEnv Data-Cleaning RL Environment ────────────────────────────
  {
    id: "openenv",
    slug: "openenv",
    category: "AI & Agents",
    image: "/images/projects/openenv.webp",
    title: "OpenEnv - Data-Cleaning RL Environment",
    period: {
      start: "03.2026",
    },
    link: "https://github.com/heyitsgautham/openenv-proj",
    liveLink: "https://huggingface.co/spaces/heyitsgautham/data-cleaning-env",
    skills: ["Python", "FastAPI", "Docker", "Hugging Face", "pytest"],
    summary:
      "Dockerized reset/step RL environment on HF Spaces with deterministic field-level graders",
    description: `Dockerized reinforcement-learning environment for autonomous data-cleaning agents built with a gym-style reset/step FastAPI interface and hosted live on Hugging Face Spaces.

**Key Highlights:**
- Multi-tier task suite (easy, medium, hard) testing messy schema normalization, deduplication, and validation
- Deterministic field-level graders with unit tests producing shaped [0, 1] rewards
- Explicit reward penalties for regressions, repeated no-op actions, and stagnation`,
    intro:
      "A Dockerized reset/step reinforcement-learning environment for data-cleaning agents hosted on Hugging Face Spaces. Features deterministic field-level graders across easy, medium, and hard tasks with a shaped [0, 1] reward function that penalizes regressions and stalling.",
    metrics: [
      { label: "Interface", value: "reset / step API" },
      { label: "Reward Range", value: "Shaped [0, 1]" },
      { label: "Difficulty", value: "Easy / Med / Hard" },
      { label: "Hosting", value: "HF Spaces Docker" },
    ],
    uniqueFeatures: [
      "Clean reset/step HTTP environment built with OpenEnv and FastAPI for agent post-training and evaluation",
      "Deterministic field-level graders covered by pytest unit tests ensuring reproducible RLVR scoring",
      "Shaped [0, 1] reward function (0.5 * score + 0.25 * improvement) with explicit penalties for regressions, repeated actions, and stagnation",
      "Containerized and deployed publicly on Hugging Face Spaces",
    ],
    techStackDetail: [
      { label: "Core", items: "Python, OpenEnv, FastAPI" },
      {
        label: "Evaluation",
        items: "Deterministic field-level graders, shaped [0, 1] reward",
      },
      { label: "Infra & Tests", items: "Docker, Hugging Face Spaces, pytest" },
    ],
  },

  // ── Tier 2: SocialPulse ─────────────────────────────────────────────────────
  {
    id: "socialpulse",
    slug: "social-pulse",
    category: "Systems & Data",
    image: "/images/projects/social-pulse.webp",
    title: "SocialPulse - Real-Time Analytics Engine",
    period: {
      start: "09.2025",
      end: "11.2025",
    },
    link: "https://github.com/heyitsgautham/social-media-analytics",
    skills: [
      "Python",
      "FastAPI",
      "Redis",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "pytest",
    ],
    summary:
      "FastAPI + Redis sliding-window trending engine with recursive PostgreSQL thread analytics",
    description: `High-throughput social analytics backend built with FastAPI, Redis, and PostgreSQL featuring sliding-window trending hashtag detection, recursive SQL comment-thread traversal, and real-Postgres/Redis CI verification.

**Key Highlights:**
- Redis sliding-window counters tracking trending hashtags across configurable time intervals
- PostgreSQL recursive CTEs backtracking viral comment threads and engagement cascades
- 85% test coverage running against real PostgreSQL and Redis containers plus alembic migration checks in CI`,
    intro:
      "A high-throughput backend analytics service built with FastAPI, Redis, and PostgreSQL for sliding-window trending hashtag detection and viral comment-thread backtracking. Backed by an 85% coverage test suite against real PostgreSQL and Redis instances.",
    metrics: [
      { label: "Trend Engine", value: "Redis Sliding Win" },
      { label: "Graph Queries", value: "PG Recursive CTE" },
      { label: "CI Verification", value: "85% (Real PG/Redis)" },
      { label: "Migrations", value: "alembic check CI" },
    ],
    uniqueFeatures: [
      "Redis sliding-window trend engine ranking hashtags across configurable intervals with multi-layer caching",
      "PostgreSQL recursive CTE queries backtracking viral comment threads and user influence graphs",
      "Typer CLI companion for bulk ingestion, backfill, and analytical reporting",
      "85% automated test coverage against live PostgreSQL and Redis containers with alembic schema drift checks in GitHub Actions",
    ],
    techStackDetail: [
      { label: "Backend & CLI", items: "Python, FastAPI, Typer, SQLAlchemy" },
      {
        label: "Data & Cache",
        items: "PostgreSQL (Recursive CTEs), Redis (Sliding Windows), Alembic",
      },
      {
        label: "Testing & CI",
        items: "pytest, Docker Compose, GitHub Actions",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
