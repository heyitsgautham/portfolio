import type { User } from "@/features/profile/types/user";

import { LOKAM_EMPLOYMENT } from "./employment";

const CURRENT_POSITION = LOKAM_EMPLOYMENT.positions[0];

export const USER: User = {
  firstName: "Gautham Krishna",
  lastName: "S",
  displayName: "Gautham Krishna S",
  username: "heyitsgautham",
  gender: "male",
  pronouns: "he/him",
  bio: "Founding Full-Stack & AI Engineer @ Lokam.ai | Voice AI, LLMs, FastAPI, TypeScript, AWS | Dual Degree @ IIT Madras & SEC",
  flipSentences: [
    "Founding Software Engineer @ Lokam.ai",
    "Voice AI, LLMs & Production Systems",
    "SIH '25 Grand Finale Finalist",
    "Dual Degree @ IIT Madras & SEC",
  ],
  address: "Chennai, Tamil Nadu, India",
  phoneNumber: "",
  email: "aGV5aXRzZ2F1dGhhbUBnbWFpbC5jb20=", // base64 encoded heyitsgautham@gmail.com
  website: "https://gauthamkrishna.dev",
  jobTitle: CURRENT_POSITION.title,
  jobs: [
    {
      title: CURRENT_POSITION.title,
      company: LOKAM_EMPLOYMENT.companyName,
      website: LOKAM_EMPLOYMENT.companyUrl ?? "",
    },
  ],
  about: `
Founding full-stack and AI engineer at **Lokam.ai**, a US startup whose voice-AI agents call car-dealership customers for service and sales follow-up. I own production call-quality monitoring, Twilio telephony, customer messaging, and LLM reliability across **FastAPI, PostgreSQL, Temporal, AWS, Terraform, React, and TypeScript**—having shipped 183 merged PRs across the core product, internal eval tooling, and marketing site.

Previously interned at **Presidio**, shipping AI resume screening, cloud-native AWS ECS Fargate microservices with Terraform, and real-time analytics engines. Outside work, I build practical software across the stack—from live paid **Apify Store scrapers & an MCP server** and conversational AI honeypots to **Rust NIST 800-88 disk sanitizers**, weather-aware routing apps, and Atlassian Forge tools.

Pursuing a dual degree: **BS in Data Science & Applications at IIT Madras (9.1 CGPA)** alongside a **B.Tech in AI & ML at Saveetha Engineering College (8.8 CGPA, 100% merit scholarship)**.
  `,
  avatar: "/images/avatar.webp",
  ogImage: "/og/simple?title=Gautham%20Krishna",
  namePronunciationUrl: "",
  keywords: [
    "Gautham Krishna",
    "Gautham Krishna S",
    "heyitsgautham",
    "Founding Software Engineer",
    "Full-Stack AI Engineer",
    "Voice AI Engineer",
    "Lokam.ai",
    "FastAPI",
    "TypeScript",
    "PostgreSQL",
    "Temporal",
    "Twilio",
    "Vapi",
    "OpenAI",
    "Claude",
    "Resend",
    "Rust",
    "DuckDB",
    "Playwright",
    "MCP",
    "AWS",
    "Terraform",
    "Presidio",
    "IIT Madras Data Science",
    "SIH Finalist",
    "AI Engineer Chennai",
  ],
  dateCreated: "2025-12-26",
};
