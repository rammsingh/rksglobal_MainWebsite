import { Bot, BrainCircuit } from "lucide-react";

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
];