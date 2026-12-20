import type { Award } from "../types/awards";

export const AWARDS: Award[] = [
  {
    title: "Smart India Hackathon 2025 Grand Finale",
    prize: "National Finalist (2nd Place)",
    description:
      "National finalist at SIH 2025, India's largest government hackathon, building Chandas-AI (Meru Coders) — a multimodal Sanskrit prosody engine over 1,920+ meters and 2,844 RAG documents.",
    date: "2025",
    organization: "Ministry of Education, Government of India",
  },
  {
    title: "IIT Madras MGenAI Kaggle Competition",
    prize: "6th of 102 (Public Leaderboard)",
    description:
      "Trained a 27.7M-parameter class-conditional EDM diffusion U-Net from scratch on 15,000 galaxy images in PyTorch with DDP + torch.compile (1.43x speedup) and classifier-filtered sampling (0.87682).",
    date: "2026",
    organization: "Indian Institute of Technology, Madras",
  },
  {
    title: "IIT Madras DL & GenAI Kaggle Competition",
    prize: "7th of ~200 (Private Leaderboard)",
    description:
      "Achieved 0.898 Macro F1 on multi-label emotion classification with a 10-model DeBERTa-v3/RoBERTa ensemble, distilled from 15 GB down to a 780 MB student model.",
    date: "2025",
    organization: "Indian Institute of Technology, Madras",
  },
  {
    title: "Impact-Metrics at Jagriti'25, IIT-BHU",
    prize: "National Finalist",
    description:
      "Finalist among national teams at IIT-BHU Varanasi for geospatial earthquake risk modeling and analytics.",
    date: "2025",
    organization: "IIT (BHU) Varanasi",
  },
  {
    title: "100% Merit Scholarship",
    prize: "Full Tuition Scholarship",
    description:
      "Awarded a 100% merit tuition scholarship for the B.Tech in AI & ML program at Saveetha Engineering College.",
    date: "2023",
    organization: "Saveetha Engineering College",
  },
];
