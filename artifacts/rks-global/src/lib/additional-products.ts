import { Bot, BrainCircuit, ShieldCheck } from "lucide-react";

// Keep these entries consistent between the homepage and Work page.
export const ADDITIONAL_PRODUCTS = [
  {
    code: "PRODUCT_03",
    icon: Bot,
    name: "RKS Global AI OS",
    category: "AI Project",
    tagline: "Explore the RKS Global AI OS project.",
    description:
      "RKS Global AI OS is part of the RKS Global project portfolio. Explore the project on Replit using the link below; access may require an invitation from the project owner.",
    url: "https://replit.com/@ramakant1352/RKS-Global-AI-OS",
    linkLabel: "View Project",
    status: "Project",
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
    tagline: "अपनी 3–5 TB Photos, Videos और Cloud Storage को साफ़ करें—बिना एक भी File खोए।",
    description:
      "Local-First, Human-Controlled Digital Asset Management और Cloud Storage Optimizer। Reversible Quarantine, SHA-256 manifest recovery, Google Drive & OneDrive optimizer, और Cool Drive Offload के साथ।",
    url: "/digital-vault",
    linkLabel: "Explore RKS Digital Vault",
    status: "v0.3.0",
  },
];
