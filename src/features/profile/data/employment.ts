import type { Experience } from "../types/experiences";

export const LOKAM_EMPLOYMENT = {
  id: "lokam",
  companyName: "Lokam.ai",
  companyUrl: "https://lokam.ai",
  companyLogo: "/images/companies/lokam-logo.svg",
  companyLogoDark: "/images/companies/lokam-logo-dark.svg",
  positions: [
    {
      id: "lokam-software-engineer",
      title: "Founding Software Engineer",
      employmentPeriod: {
        start: "07.2026",
      },
      employmentType: "Full-time · US Remote",
      icon: "code",
      description: `
**Voice AI & Telephony Reliability**
- Lifted voice pickup from 55.1% to 72.4% by tracing 3 root causes, running 33 live test calls, and shipping assistant v2.2.
- Automated a 27-step Twilio, Vapi, and AWS dealership onboarding workflow via a 92-test TypeScript CLI run live on production dealerships.
- Eliminated silent spoken opt-out drops across 77 customers (16 re-called) via idempotent retries and a Temporal recheck workflow.
- Restored dealership calling same day after 886 failed calls by tracing a voice-disabled Twilio subaccount and consolidated Twilio behind one gateway module across 16 labeled numbers.
- Fixed a 7-second call-start deafness bug, tuned voicemail and iPhone call-screening prompts across 10-20 live call rounds, and normalized ALL-CAPS TTS name spell-outs (42 of 4,475 calls).

**LLM Systems & Observability**
- Raised OpenAI prompt-cache hit rates from 33.5% to 84.8% by restructuring 4 live LLM prompt prefixes to be byte-stable.
- Rebuilt the monthly advisor-insights pipeline on Claude Opus with forced tool use, call-ID evidence links, a critic pass, and output audits.
- Built a daily Temporal call report joining dealership outcomes with Cekura eval checks and migrated Slack delivery to Block Kit with per-channel at-most-once webhooks.

**Full-Stack, Messaging & Infrastructure**
- Launched two-way customer email on Resend with reply threading, one-click unsubscribe, S3/CloudFront React Email templates with CAN-SPAM footers across 7 prod rooftops, and per-dealership isolated Route 53 sending domains in Terraform.
- Fixed 4 SQL defects causing an 8.6-point call-completion undercount, unified org-timezone analytics across 141 files restoring 3,332 missing chart calls, and stopped Missed-tab retry inflation across 187 prod requests.
- Caught blanked prod dashboard call counts pre-release with a 163-test Playwright suite, shipped the 118-file fix, and fixed a 3-4x SMS ledger cost-inflation bug ($0.04 to $0.01).
- Enforced multi-tenant rooftop authorization across 79 files, architected event-sourced consent tables with a 5-pass backfill, and decoupled 5 AWS Lambdas in CI/CD (cutting CI secrets from 34 to 4).`,
      skills: [
        "Python",
        "TypeScript",
        "FastAPI",
        "PostgreSQL",
        "Temporal",
        "React",
        "AWS",
        "Terraform",
        "Vapi",
        "Twilio",
        "OpenAI",
        "Claude",
        "Resend",
        "Playwright",
      ],
      isExpanded: true,
    },
    {
      id: "lokam-software-engineer-intern",
      title: "Software Engineer Intern",
      employmentPeriod: {
        start: "03.2026",
        end: "06.2026",
      },
      employmentType: "Internship · US Remote",
      icon: "code",
      description: `
Joined Lokam.ai as a founding engineering intern and converted to full-time Software Engineer in July 2026.
- Built production SEV-1/SEV-2 voice-AI monitoring with Slack paging calibrated on 1,965 calls, then replayed 9,831 production calls to cut false SEV-1 alerts from 28 to 13 with zero real alerts lost.
- Shipped Lokam's mobile web app end to end (Issues & Opportunities React views) and the Service Advisor detail page with 3-day KPI sparklines.
- Expanded the backend unit test suite from 741 to 1,063 tests covering all 56 services with mocked I/O, cleared all 224 frontend ESLint issues with a blocking CI gate, and designed append-only call/SMS audit ledgers with pre-launch billing gates.`,
      skills: [
        "Python",
        "FastAPI",
        "React",
        "TypeScript",
        "PostgreSQL",
        "AWS",
        "pytest",
        "GitHub Actions",
      ],
      isExpanded: true,
    },
  ],
  isCurrentEmployer: true,
} satisfies Experience;

export const PRESIDIO_EMPLOYMENT = {
  id: "presidio",
  companyName: "Presidio",
  companyUrl: "https://presidio.com",
  companyLogo: "/images/companies/presidio-logo.webp",
  positions: [
    {
      id: "presidio-software-engineer-intern",
      title: "Software Engineer Intern",
      employmentPeriod: {
        start: "09.2025",
        end: "11.2025",
      },
      employmentType: "Internship · Chennai, India",
      icon: "code",
      description: `
- Built SkillSync, a Gemini 2.5 resume-screening platform with semantic matching and structured export, reducing screening time by 98%.
- Deployed AcademiaSync, a 3-service Node.js, Next.js, and PostgreSQL LMS, to AWS ECS Fargate using Terraform IaC with CloudWatch monitoring.
- Engineered SocialPulse, a FastAPI and Redis sliding-window analytics engine with recursive PostgreSQL comment-graph queries and CI/CD.
- Built Aura Health, a multi-specialty medical RAG API using ChromaDB and 7 retrieval strategies with patient-facing safety guardrails.`,
      skills: [
        "Python",
        "TypeScript",
        "FastAPI",
        "Node.js",
        "Next.js",
        "PostgreSQL",
        "Redis",
        "ChromaDB",
        "AWS",
        "Terraform",
        "Docker",
      ],
      isExpanded: true,
    },
  ],
  isCurrentEmployer: false,
} satisfies Experience;
