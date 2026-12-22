import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Bot, Database, BarChart3, BrainCircuit, ArrowRight, Dumbbell, CheckCircle2, ExternalLink
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ADDITIONAL_PRODUCTS } from "@/lib/additional-products";

type CaseStudyAccent = "primary" | "accent";

const CS_ACCENT_STYLES: Record<
  CaseStudyAccent,
  {
    iconBox: string;
    icon: string;
    tag: string;
    resultBadge: string;
    bulletRing: string;
    bulletDot: string;
  }
> = {
  primary: {
    iconBox: "bg-primary/10 border-primary/25",
    icon: "text-primary",
    tag: "text-primary/70",
    resultBadge: "text-primary bg-primary/10 border-primary/25",
    bulletRing: "bg-primary/15 border-primary/30",
    bulletDot: "bg-primary",
  },
  accent: {
    iconBox: "bg-accent/10 border-accent/25",
    icon: "text-accent",
    tag: "text-accent/70",
    resultBadge: "text-accent bg-accent/10 border-accent/25",
    bulletRing: "bg-accent/15 border-accent/30",
    bulletDot: "bg-accent",
  },
};

const CASE_STUDIES: Array<{
  id: string;
  category: string;
  icon: typeof Bot;
  title: string;
  client: string;
  result: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  tags: string[];
  accent: CaseStudyAccent;
  gradient: string;
}> = [
  {
    id: "CS_001",
    category: "Agentic AI",
    icon: Bot,
    title: "Autonomous Customer Support Agent for US SaaS Platform",
    client: "Mid-size SaaS company, United States",
    result: "74% reduction in support ticket resolution time",
    challenge:
      "A US-based SaaS platform was overwhelmed by customer support tickets, requiring expensive human agents for every query, leading to slow resolution and high operational cost.",
    solution:
      "We designed and deployed a multi-agent AI system using LLMs with tool-use capabilities — capable of reading account data, retrieving docs, drafting responses, and escalating edge cases. Integrated with their existing Zendesk workflow.",
    outcomes: [
      "74% of tickets resolved autonomously without human involvement",
      "Response time reduced from 8 hours to under 2 minutes",
      "Annual support cost reduced by ~40%",
      "CSAT score improved from 3.2 to 4.7 / 5",
    ],
    tags: ["Agentic AI", "LLM", "SaaS", "USA"],
    accent: "accent",
    gradient: "from-accent/8",
  },
  {
    id: "CS_002",
    category: "Data Engineering",
    icon: Database,
    title: "Cloud Data Platform Migration for UAE Government Agency",
    client: "Government agency, United Arab Emirates",
    result: "Zero data loss across 200M+ records migrated",
    challenge:
      "A UAE government agency needed to migrate 15+ years of citizen service records from on-premise Oracle databases to a modern cloud data warehouse — with strict compliance, zero downtime, and complete data integrity.",
    solution:
      "Designed a phased migration architecture using incremental CDC (Change Data Capture), automated reconciliation scripts, and a parallel-run validation framework. Delivered a Snowflake-based data warehouse with real-time ingestion.",
    outcomes: [
      "200M+ records migrated with zero data loss",
      "99.97% uptime during migration — no service disruption",
      "Query performance improved 12x post-migration",
      "Full audit trail and compliance documentation delivered",
    ],
    tags: ["Data Migration", "Cloud", "Government", "UAE"],
    accent: "primary",
    gradient: "from-primary/8",
  },
  {
    id: "CS_003",
    category: "Data Analytics & BI",
    icon: BarChart3,
    title: "Unified Analytics Platform for UK Retail Chain",
    client: "Multi-channel retail brand, United Kingdom",
    result: "3x faster decision-making with real-time KPI visibility",
    challenge:
      "A UK retailer had sales data siloed across their e-commerce platform, POS systems, warehouse management system, and marketing tools — making unified reporting impossible and executive decisions reactive rather than proactive.",
    solution:
      "Built a unified data warehouse integrating all sources via automated ELT pipelines. Delivered a Power BI executive dashboard suite with real-time stock, revenue, margin, and customer analytics — including custom drill-down reports per category manager.",
    outcomes: [
      "Single source of truth across 8 data sources",
      "Executive dashboard refreshed every 15 minutes",
      "Inventory write-off reduced by 22% in Q1 post-launch",
      "Self-service analytics adoption by 40+ non-technical staff",
    ],
    tags: ["Analytics", "Power BI", "Retail", "UK"],
    accent: "accent",
    gradient: "from-accent/8",
  },
  {
    id: "CS_004",
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    title: "AI Credit Scoring Model for Indian NBFC",
    client: "Non-Banking Financial Company, India",
    result: "28% reduction in default rates, 3x faster loan approvals",
    challenge:
      "A growing Indian NBFC was relying on traditional credit scoring that excluded a large thin-file customer segment. They needed an alternative credit scoring model that could approve more applicants while managing default risk.",
    solution:
      "Developed a machine learning-based credit scoring model using alternative data signals — mobile usage patterns, utility bill history, and bureau enriched data. Integrated with their loan origination system via a real-time scoring API.",
    outcomes: [
      "28% reduction in default rates vs bureau-only scoring",
      "Loan approval rate increased by 35% for thin-file customers",
      "Scoring decision delivered in under 800ms via API",
      "Model retrained monthly on new portfolio data",
    ],
    tags: ["AI", "Machine Learning", "BFSI", "India"],
    accent: "primary",
    gradient: "from-primary/8",
  },
];

const ALL_TAGS = ["All", "AI", "Agentic AI", "Data Migration", "Analytics", "India", "USA", "UK", "UAE"];

export default function CaseStudiesPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = activeTag === "All"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((cs) => cs.tags.includes(activeTag));

  return (
    <Layout>
      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">case.studies — client outcomes</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Real results for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                real clients.
              </span>
            </h1>
            <p className="text-xl text-foreground/55 leading-relaxed max-w-2xl">
              Measurable outcomes delivered across AI, data engineering, analytics, and software — for clients in India, USA, UK, and UAE.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="py-3 sm:py-5 bg-secondary border-y border-border sticky top-[52px] sm:top-[56px] z-30">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`mono-label text-xs px-4 py-2 min-h-10 shrink-0 rounded-lg border transition-all duration-200 ${
                  activeTag === tag
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-foreground/60 hover:border-primary/50 hover:text-primary bg-card"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 pb-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="space-y-8">
            {filtered.map((cs, i) => {
              const styles = CS_ACCENT_STYLES[cs.accent];
              return (
              <motion.div
                key={cs.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card border border-border hover:border-primary/35 rounded-2xl overflow-hidden group transition-all duration-300"
                data-testid={`case-study-${i}`}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${cs.gradient} to-transparent`} />
                <div className="p-5 sm:p-8 md:p-10">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconBox}`}>
                        <cs.icon className={`w-6 h-6 ${styles.icon}`} />
                      </div>
                      <div className="min-w-0 break-words">
                        <div className={`mono-label text-[10px] ${styles.tag} uppercase tracking-widest mb-1`}>{cs.id} · {cs.category}</div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">{cs.title}</h3>
                        <div className="text-foreground/50 text-sm mt-1">{cs.client}</div>
                      </div>
                    </div>
                    <div className={`max-w-full break-words mono-label text-xs border px-4 py-2 rounded-xl ${styles.resultBadge}`}>
                      {cs.result}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest mb-2">The Challenge</div>
                      <p className="text-foreground/60 text-sm leading-relaxed mb-6">{cs.challenge}</p>
                      <div className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest mb-2">Our Solution</div>
                      <p className="text-foreground/60 text-sm leading-relaxed">{cs.solution}</p>
                    </div>
                    <div>
                      <div className="mono-label text-[10px] text-foreground/40 uppercase tracking-widest mb-3">Outcomes Delivered</div>
                      <ul className="space-y-2.5 mb-6">
                        {cs.outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-2.5 text-sm text-foreground/65">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${styles.bulletRing}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${styles.bulletDot}`} />
                            </div>
                            {o}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {cs.tags.map((t) => (
                          <span key={t} className="mono-label text-[10px] text-foreground/60 bg-secondary border border-border px-2.5 py-1 rounded-lg">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-20 bg-secondary relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">our.products — built in-house</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Products we've{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">built ourselves.</span>
            </h2>
            <p className="text-foreground/50 mt-3 max-w-xl">
              Alongside client work, we build and ship our own software products — applying the same engineering standards we bring to every engagement.
            </p>
          </motion.div>

          <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
             className="bg-card border border-border hover:border-primary/35 rounded-2xl overflow-hidden transition-all duration-300"
          >
            <div className="h-1 w-full bg-gradient-to-r from-accent/30 to-primary/20" />
            <div className="p-5 sm:p-8 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center shrink-0">
                    <Dumbbell className="w-6 h-6 text-accent" />
                  </div>
                  <div className="min-w-0 break-words">
                     <div className="mono-label text-[10px] text-accent/60 uppercase tracking-widest mb-1">PROD_001 · B2C &amp; B2B Fitness Aggregator Platform</div>
                     <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">Fitnex (RKS GYM)</h3>
                     <div className="text-foreground/45 text-sm mt-1">One Credit Pass. 20,000+ Gyms, Yoga Studios &amp; Clubs Across India.</div>
                  </div>
                </div>
                <span className="mono-label text-xs text-accent bg-accent/10 border border-accent/25 px-4 py-2 rounded-xl shrink-0 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent agent-active" />
                    V4 Platform
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="mono-label text-[10px] text-foreground/30 uppercase tracking-widest mb-2">About the Product</div>
                  <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                     Fitnex is a full-stack B2C &amp; B2B credit-based fitness aggregator built by RKS Global AI Consulting Pvt. Ltd. Members purchase Bharat Credits (₹10 = 1 Credit) to discover nearby gyms, yoga studios, and clubs, book slots atomically, and check in with a 30-second rotating TOTP QR pass — backed by a Partner Hub, Admin Control Tower, GST settlement engine, and AI Growth Command Centre.
                  </p>
                  <div className="mono-label text-[10px] text-foreground/30 uppercase tracking-widest mb-2">Repository</div>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                     <a
                       href="https://github.com/rammsingh/fitnex"
                       target="_blank"
                       rel="noreferrer"
                       className="inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors"
                     >
                       View on GitHub <ExternalLink className="w-3.5 h-3.5" />
                     </a>
                  </p>
                </div>
                <div>
                  <div className="mono-label text-[10px] text-foreground/30 uppercase tracking-widest mb-3">Core B2C &amp; B2B Modules</div>
                  <ul className="space-y-2.5 mb-6">
                    {[
                      "Interactive Leaflet discovery map across 20,000+ facilities",
                      "Bharat Credit wallet & atomic slot booking/refunds",
                      "30s rotating TOTP QR check-in & single-active-device security",
                      "B2B Partner Hub, live QR terminal & GST settlement engine",
                      "Admin Control Tower & AI Growth Command Centre",
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/65">
                        <CheckCircle2 className="w-4 h-4 text-accent/70 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                     {["Fitness Tech", "B2C & B2B", "PostgreSQL", "India"].map((t) => (
                      <span key={t} className="mono-label text-[10px] text-foreground/60 bg-secondary border border-border px-2.5 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.15 }}
             className="bg-card border border-border hover:border-primary/35 rounded-2xl overflow-hidden transition-all duration-300"
           >
             <div className="h-1 w-full bg-gradient-to-r from-primary/30 to-accent/20" />
             <div className="p-5 sm:p-8 md:p-10">
               <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                 <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                   <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                     <BrainCircuit className="w-6 h-6 text-primary" />
                   </div>
                   <div className="min-w-0 break-words">
                     <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">PROD_002 · Company Website</div>
                     <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">RKS Global AI Backbone</h3>
                     <div className="text-foreground/45 text-sm mt-1">RKS Global AI Consulting Pvt. Ltd.</div>
                   </div>
                 </div>
                 <span className="mono-label text-xs text-primary bg-primary/10 border border-primary/25 px-4 py-2 rounded-xl shrink-0 flex items-center gap-1.5">
                   <span className="w-1.5 h-1.5 rounded-full bg-primary agent-active" />
                   Project
                 </span>
               </div>

               <div>
                 <div className="mono-label text-[10px] text-foreground/30 uppercase tracking-widest mb-2">About the Product</div>
                 <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                   RKS Global AI Backbone is the digital foundation of RKS Global AI Consulting Pvt. Ltd. It brings together the company’s AI, Agentic AI, data engineering, analytics, software, training, and consulting capabilities for startups and enterprises across India, the USA, the UK, and the UAE. The platform reflects RKS Global’s focus on secure, scalable digital transformation and turning complex data systems into actionable business outcomes.
                 </p>
                 <a
                   href="https://rksglobal.co.in"
                   target="_blank"
                   rel="noreferrer"
                   className="inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors text-sm"
                 >
                   Visit rksglobal.co.in <ExternalLink className="w-3.5 h-3.5" />
                 </a>
                 <span className="mx-2 text-foreground/25">·</span>
                 <a
                   href="https://replit.com/@ramakant1352/RKS-Global-AI-Backbone"
                   target="_blank"
                   rel="noreferrer"
                   className="inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors text-sm"
                 >
                   Project page <ExternalLink className="w-3.5 h-3.5" />
                 </a>
               </div>
             </div>
           </motion.div>
          {ADDITIONAL_PRODUCTS.map((product) => (
            <motion.article
              key={product.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="min-w-0 bg-card border border-border rounded-2xl overflow-hidden"
            >
              <div className="h-1 bg-gradient-to-r from-primary/30 to-accent/20" />
              <div className="p-5 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <product.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="min-w-0 break-words">
                      <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">
                        {product.code} · {product.category}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold">{product.name}</h3>
                    </div>
                  </div>
                  <span className="mono-label text-xs text-primary bg-primary/10 border border-primary/25 px-3 py-2 rounded-xl">
                    {product.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-primary/80 mb-3">{product.tagline}</p>
                <p className="text-sm text-foreground/60 leading-relaxed mb-5">{product.description}</p>
                {product.url.startsWith("/") ? (
                  <Link
                    href={product.url}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
                  >
                    {product.linkLabel} <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                ) : (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
                  >
                    {product.linkLabel} <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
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
              Ready to become our next success story?
            </h2>
            <p className="text-foreground/55 mb-8">
              Let's scope your project and design a solution that delivers measurable, lasting impact for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2 text-base">
                  Start a Project <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="border-border text-foreground hover:border-primary hover:text-primary px-8 py-5 rounded-xl text-base">
                  Our Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
