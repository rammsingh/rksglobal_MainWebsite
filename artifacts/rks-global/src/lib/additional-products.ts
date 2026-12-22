import { Bot, BrainCircuit, Film, ShieldCheck } from "lucide-react";

// Keep these entries consistent between the homepage and Work page.
export const ADDITIONAL_PRODUCTS = [
  {
    code: "PRODUCT_03",
    icon: Bot,
    name: "RKS AI Automation OS (v1.0)",
    category: "Autonomous Company OS",
    tagline: "One Company. One Platform. One AI Workforce.",
    description:
      "Production-grade Autonomous Company Operating System powered by 100 specialized AI agents across 10 business departments, 10 human supervisory seats (H01–H10), and a LangGraph AI CEO (MGT-001) — built with FastAPI, Next.js 16 Command Center, PostgreSQL + pgvector, Redis, n8n workflows, and Human-in-the-Loop budget governance.",
    url: "https://github.com/rammsingh/RKS_GLOBAL_AI_AUTONOMOUS_COMPANY",
    linkLabel: "View on GitHub",
    status: "v1.0",
  },
  {
    code: "PRODUCT_04",
    icon: BrainCircuit,
    name: "RKS Enterprise AI",
    category: "Enterprise Knowledge Platform",
    tagline: "Chat with your documents. Get answers backed by sources.",
    description:
      "RKS Enterprise AI offers document chat with source citations, semantic search, and organization-scoped, role-based access. Teams can explore their own knowledge in a private workspace. Database chat, data analysis, reports, AI agents, and tool integrations are on the roadmap or available on demand.",
    url: "https://rksenterpriseai.replit.app/",
    linkLabel: "Visit RKS Enterprise AI",
    status: "Live",
  },
  {
    code: "PRODUCT_05",
    icon: ShieldCheck,
    name: "RKS Digital Vault v0.3.0",
    category: "Local-First DAM & Cloud Optimizer",
    tagline: "Clean up 3–5 TB of photos, videos, and cloud storage — without losing a single file.",
    description:
      "A local-first, human-controlled Digital Asset Management and Cloud Storage Optimizer featuring reversible quarantine, SHA-256 manifest recovery, Google Drive and OneDrive optimization, and Cool Drive offload.",
    url: "/digital-vault",
    linkLabel: "Explore RKS Digital Vault",
    status: "v0.3.0",
  },
  {
    code: "PRODUCT_06",
    icon: Film,
    name: "RKS AI Media Studio 2.0",
    category: "Local-First AI Storytelling & Reels Studio",
    tagline: "Long-Form AI Stories, Trend-Driven Vertical Reels & Video Business Management.",
    description:
      "Local-first Windows studio built with FastAPI, React + TypeScript, FFmpeg, and SQLite (WAL mode). Combines a Long Story Studio (30–60 min Hindi-first stories & 16:9 documentaries with optional English dubs), a Trend-Based 9:16 Reels Studio with 5-candidate ranked shortlists and SHA-256 verification, and unified cost-ledger & publishing workflows.",
    url: "https://github.com/rammsingh/RKS_AI_Media_Studio-",
    linkLabel: "View on GitHub",
    status: "v2.0",
  },
];
