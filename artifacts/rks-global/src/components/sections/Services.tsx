import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Bot,
  MoveHorizontal,
  Database,
  BarChart3,
  FileBarChart2,
  Code2,
  GraduationCap,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: BrainCircuit,
    tag: "SVC_01",
    title: "Artificial Intelligence",
    description:
      "End-to-end AI solutions — from model design to production deployment. We build intelligent systems that learn, adapt, and generate measurable ROI.",
    highlights: ["ML Model Development", "NLP & Computer Vision", "AI-Powered Automation", "Generative AI Integration"],
    accent: "text-primary",
    hoverBorder: "hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.07)]",
    activeDot: "bg-primary",
  },
  {
    icon: Bot,
    tag: "SVC_02",
    title: "Agentic AI",
    description:
      "Autonomous AI agents and multi-agent orchestration systems that execute complex multi-step workflows, make decisions, and operate without constant human oversight.",
    highlights: ["Multi-Agent Workflows", "Task Automation Agents", "LLM-Powered Pipelines", "Agent Monitoring & Control"],
    accent: "text-accent",
    hoverBorder: "hover:border-accent/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.07)]",
    activeDot: "bg-accent",
  },
  {
    icon: MoveHorizontal,
    tag: "SVC_03",
    title: "Data Migration",
    description:
      "Seamless migration of data across databases, platforms, and clouds with zero data loss. We handle legacy system transitions, schema transformations, and validation.",
    highlights: ["Database-to-Cloud Migration", "Legacy System Modernisation", "Schema Transformation", "Data Validation & Reconciliation"],
    accent: "text-primary",
    hoverBorder: "hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.07)]",
    activeDot: "bg-primary",
  },
  {
    icon: Database,
    tag: "SVC_04",
    title: "Data Engineering",
    description:
      "Robust data infrastructure — from ingestion to transformation to storage. We architect pipelines that scale with your business and deliver clean, reliable data.",
    highlights: ["ETL / ELT Pipeline Design", "Data Warehousing", "Real-Time Streaming", "Cloud Data Architecture"],
    accent: "text-accent",
    hoverBorder: "hover:border-accent/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.07)]",
    activeDot: "bg-accent",
  },
  {
    icon: BarChart3,
    tag: "SVC_05",
    title: "Data Analytics",
    description:
      "Convert raw data into competitive intelligence. Our analytics solutions surface patterns, trends, and predictive signals that drive smarter business decisions.",
    highlights: ["Descriptive & Predictive Analytics", "Statistical Modelling", "Customer & Market Analytics", "Real-Time Data Insights"],
    accent: "text-primary",
    hoverBorder: "hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.07)]",
    activeDot: "bg-primary",
  },
  {
    icon: FileBarChart2,
    tag: "SVC_06",
    title: "Reporting & Business Intelligence",
    description:
      "Interactive dashboards and self-service BI platforms that give decision-makers instant visibility into KPIs, operational metrics, and business performance.",
    highlights: ["Executive Dashboards", "Power BI / Tableau Solutions", "KPI & OKR Reporting", "Self-Service Analytics"],
    accent: "text-accent",
    hoverBorder: "hover:border-accent/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.07)]",
    activeDot: "bg-accent",
  },
  {
    icon: Code2,
    tag: "SVC_07",
    title: "Software Services & Products",
    description:
      "Custom enterprise applications, SaaS platforms, and software products engineered for reliability, scale, and long-term maintainability.",
    highlights: ["Custom Web & Mobile Apps", "SaaS Platform Development", "API & Microservices", "Cloud-Native Architecture"],
    accent: "text-primary",
    hoverBorder: "hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.07)]",
    activeDot: "bg-primary",
  },
  {
    icon: GraduationCap,
    tag: "SVC_08",
    title: "Training & Development",
    description:
      "Hands-on training programmes in AI, ML, Data Engineering, and Cloud technologies — designed to upskill your teams and build internal data capabilities.",
    highlights: ["AI & ML Workshops", "Data Engineering Bootcamps", "Cloud & BI Certification Prep", "Corporate Team Training"],
    accent: "text-accent",
    hoverBorder: "hover:border-accent/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.07)]",
    activeDot: "bg-accent",
  },
  {
    icon: Lightbulb,
    tag: "SVC_09",
    title: "IT Consulting & Advisory",
    description:
      "Strategic technology consulting to align your IT roadmap with business goals — covering digital transformation, data strategy, architecture reviews, and AI readiness.",
    highlights: ["Digital Transformation Strategy", "Data & AI Roadmapping", "Architecture Assessment", "Technology Due Diligence"],
    accent: "text-primary",
    hoverBorder: "hover:border-primary/50",
    glow: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.07)]",
    activeDot: "bg-primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden" data-testid="section-services">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-primary agent-active" />
            <span className="mono-label text-xs text-primary uppercase tracking-widest">
              capabilities.active — 9 service domains
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
            Full-spectrum expertise —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              from AI to delivery.
            </span>
          </h2>
          <p className="text-lg text-foreground/55 leading-relaxed">
            From autonomous AI agents and data pipelines to software products, training, and strategic consulting — we cover every dimension of your technology journey.
          </p>
        </motion.div>

        {/* Grid: 3 columns on large screens, 2 on medium, 1 on mobile */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              data-testid={`service-card-${index}`}
              className={`bg-card border border-border ${service.hoverBorder} ${service.glow} rounded-2xl p-7 transition-all duration-300 group relative overflow-hidden`}
            >
              <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

              {/* Top tag row */}
              <div className="flex items-center justify-between mb-5 relative z-10">
                <span className={`mono-label text-[11px] ${service.accent} opacity-55 uppercase tracking-widest`}>
                  {service.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${service.activeDot} agent-active`} />
                  <span className="mono-label text-[10px] text-foreground/25">ACTIVE</span>
                </div>
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-secondary border border-border group-hover:border-primary/30 transition-colors relative z-10`}>
                <service.icon className={`w-6 h-6 ${service.accent}`} />
              </div>

              <h4 className="text-lg font-bold text-foreground mb-2.5 relative z-10 leading-snug">
                {service.title}
              </h4>
              <p className="text-foreground/50 text-sm leading-relaxed mb-5 relative z-10">
                {service.description}
              </p>

              <ul className="space-y-1.5 relative z-10">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-foreground/40">
                    <ArrowRight className={`w-3 h-3 ${service.accent} shrink-0`} />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
