import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Landmark, HeartPulse, ShoppingCart, Factory, Building, Cpu,
  ArrowRight, CheckCircle2
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

type IndustryAccent = "primary" | "accent";

const ACCENT_STYLES: Record<
  IndustryAccent,
  {
    cardHover: string;
    iconBox: string;
    icon: string;
    tag: string;
    badge: string;
    check: string;
  }
> = {
  primary: {
    cardHover: "hover:border-primary/40",
    iconBox: "bg-primary/10 border-primary/25",
    icon: "text-primary",
    tag: "text-primary/70",
    badge: "text-primary/80 bg-primary/10 border-primary/20",
    check: "text-primary",
  },
  accent: {
    cardHover: "hover:border-accent/40",
    iconBox: "bg-accent/10 border-accent/25",
    icon: "text-accent",
    tag: "text-accent/70",
    badge: "text-accent/80 bg-accent/10 border-accent/20",
    check: "text-accent",
  },
};

const INDUSTRIES: Array<{
  icon: typeof Landmark;
  tag: string;
  name: string;
  short: string;
  desc: string;
  useCases: string[];
  markets: string[];
  accent: IndustryAccent;
}> = [
  {
    icon: Landmark,
    tag: "IND_01",
    name: "Banking, Financial Services & Insurance",
    short: "BFSI",
    desc: "AI-powered risk modelling, fraud detection, regulatory reporting automation, and real-time analytics for banks, NBFCs, insurance companies, and fintech firms — in India and globally.",
    useCases: [
      "Credit risk & fraud detection AI",
      "Automated regulatory reporting (RBI, FCA, SEC)",
      "Real-time transaction analytics dashboards",
      "Data migration from legacy core banking systems",
      "Customer 360 analytics platforms",
    ],
    markets: ["India", "UK", "UAE"],
    accent: "primary",
  },
  {
    icon: HeartPulse,
    tag: "IND_02",
    name: "Healthcare & Life Sciences",
    short: "HLTH",
    desc: "Clinical data engineering, diagnostic AI, HIPAA/DPDPA-compliant data platforms, and patient analytics for hospitals, pharma, diagnostics, and health-tech companies.",
    useCases: [
      "Clinical trial data pipelines & analytics",
      "Diagnostic AI model integration",
      "EMR/EHR data migration & integration",
      "Patient cohort analytics",
      "Healthcare KPI dashboards",
    ],
    markets: ["India", "USA", "UK"],
    accent: "accent",
  },
  {
    icon: ShoppingCart,
    tag: "IND_03",
    name: "Retail & E-Commerce",
    short: "RETL",
    desc: "Demand forecasting, personalisation AI, inventory optimisation, and customer analytics for retailers and e-commerce platforms scaling across India and international markets.",
    useCases: [
      "Demand forecasting & inventory AI",
      "Customer segmentation & personalisation",
      "Real-time sales & fulfilment dashboards",
      "Product recommendation engines",
      "Unified data warehouse (offline + online)",
    ],
    markets: ["India", "USA", "UK", "UAE"],
    accent: "primary",
  },
  {
    icon: Factory,
    tag: "IND_04",
    name: "Manufacturing & Supply Chain",
    short: "MFGN",
    desc: "IoT data engineering, predictive maintenance AI, supply chain visibility platforms, and quality analytics for manufacturers and logistics companies in India and globally.",
    useCases: [
      "Predictive maintenance & anomaly detection",
      "IoT sensor data pipelines",
      "Supply chain visibility dashboards",
      "Production KPI analytics & OEE reporting",
      "ERP data integration & migration",
    ],
    markets: ["India", "UAE"],
    accent: "accent",
  },
  {
    icon: Building,
    tag: "IND_05",
    name: "Government & Public Sector",
    short: "GOVT",
    desc: "Secure data platforms, citizen service analytics, and AI decision-support systems for central and state government agencies, PSUs, and smart-city initiatives — built for India and GCC governments.",
    useCases: [
      "Citizen services analytics & dashboards",
      "Smart city data infrastructure",
      "Grievance & compliance AI systems",
      "Inter-departmental data integration",
      "Secure cloud data migration (NIC, DigiLocker, etc.)",
    ],
    markets: ["India", "UAE"],
    accent: "primary",
  },
  {
    icon: Cpu,
    tag: "IND_06",
    name: "Technology & SaaS",
    short: "TECH",
    desc: "AI feature engineering, data platform build-outs, ML pipelines, and Agentic AI integrations for product companies, SaaS platforms, and technology startups looking to embed intelligence.",
    useCases: [
      "AI/ML feature development for SaaS products",
      "Multi-tenant data architecture",
      "Agentic AI workflow automation",
      "LLM integration & fine-tuning",
      "Usage analytics & product intelligence",
    ],
    markets: ["India", "USA", "UK", "UAE"],
    accent: "accent",
  },
];

export default function IndustriesPage() {
  return (
    <Layout>
      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">industries.served — 6 verticals</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Deep domain expertise across{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                key industries.
              </span>
            </h1>
            <p className="text-xl text-foreground/55 leading-relaxed max-w-2xl">
              We bring specialised AI, data engineering, and software delivery expertise to the sectors where data creates the most competitive advantage — in India and across the globe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 pb-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="space-y-8">
            {INDUSTRIES.map((ind, i) => {
              const styles = ACCENT_STYLES[ind.accent];
              return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={`bg-card border border-border ${styles.cardHover} rounded-2xl p-5 sm:p-8 md:p-10 group transition-all duration-300 relative overflow-hidden`}
                data-testid={`industry-card-${i}`}
              >
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

                <div className="grid lg:grid-cols-2 gap-8 items-start relative z-10">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconBox}`}>
                        <ind.icon className={`w-6 h-6 ${styles.icon}`} />
                      </div>
                      <div className="min-w-0">
                        <div className={`mono-label text-[10px] ${styles.tag} uppercase tracking-widest mb-0.5`}>{ind.tag} · {ind.short}</div>
                        <h3 className="text-xl font-bold text-foreground">{ind.name}</h3>
                      </div>
                    </div>
                    <p className="text-foreground/60 leading-relaxed">{ind.desc}</p>

                    {/* Markets */}
                    <div className="flex flex-wrap items-center gap-2 mt-5">
                      <span className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest">Markets:</span>
                      {ind.markets.map((m) => (
                        <span key={m} className={`mono-label text-[10px] border px-2 py-0.5 rounded ${styles.badge}`}>{m}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest mb-3">Use Cases</div>
                    <ul className="space-y-2.5">
                      {ind.useCases.map((uc) => (
                        <li key={uc} className="flex items-start gap-2.5 text-sm text-foreground/60">
                          <CheckCircle2 className={`w-4 h-4 ${styles.check} shrink-0 mt-0.5`} />
                          {uc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Don't see your industry listed?
            </h2>
            <p className="text-foreground/55 mb-8">
              Our engineering expertise transfers across all data-intensive sectors. Let's talk about your specific use case.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2 text-base">
                Discuss Your Industry <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
