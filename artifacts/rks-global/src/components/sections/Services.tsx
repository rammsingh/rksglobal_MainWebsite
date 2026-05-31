import React from "react";
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Database, LineChart, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    icon: Code2,
    tag: "SVC_01",
    title: "Software Development & Services",
    description: "Enterprise-grade apps, SaaS platforms, automation tools, and cloud-native solutions engineered for scale and reliability.",
    highlights: ["Custom Web & Mobile Apps", "SaaS Platforms", "Cloud-Native Architecture", "API & Integration Services"],
    accentColor: "text-primary",
    borderColor: "hover:border-primary/50",
    glowColor: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.08)]",
  },
  {
    icon: BrainCircuit,
    tag: "SVC_02",
    title: "Data Science, AI & ML Solutions",
    description: "From data engineering to intelligent process automation — we build AI systems that learn, adapt, and deliver real business outcomes.",
    highlights: ["ML Model Development", "Predictive Analytics", "NLP & Computer Vision", "Intelligent Automation"],
    accentColor: "text-accent",
    borderColor: "hover:border-accent/50",
    glowColor: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.08)]",
  },
  {
    icon: Database,
    tag: "SVC_03",
    title: "Data Engineering & Cloud Migration",
    description: "End-to-end data architecture, ETL pipelines, and cloud migration strategies that modernise your data infrastructure.",
    highlights: ["ETL Pipeline Design", "Cloud Migration (AWS/Azure/GCP)", "Data Warehousing", "Real-Time Streaming"],
    accentColor: "text-primary",
    borderColor: "hover:border-primary/50",
    glowColor: "group-hover:shadow-[0_0_30px_hsl(183_100%_50%/0.08)]",
  },
  {
    icon: LineChart,
    tag: "SVC_04",
    title: "Business Intelligence & Analytics",
    description: "Interactive dashboards, insight platforms, and BI infrastructure that convert raw data into competitive advantage.",
    highlights: ["Executive Dashboards", "KPI Reporting Systems", "Data Visualisation", "Self-Service Analytics"],
    accentColor: "text-accent",
    borderColor: "hover:border-accent/50",
    glowColor: "group-hover:shadow-[0_0_30px_hsl(166_100%_50%/0.08)]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function Services() {
  return (
    <section id="services" className="py-32 bg-background relative overflow-hidden" data-testid="section-services">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Corner glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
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
              capabilities.active
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Expertise built for the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              enterprise.
            </span>
          </h2>
          <p className="text-lg text-white/55 leading-relaxed">
            End-to-end technology solutions that drive efficiency, scalability, and intelligence across your organisation.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-5"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              data-testid={`service-card-${index}`}
              className={`bg-card border border-border ${service.borderColor} ${service.glowColor} rounded-2xl p-8 transition-all duration-300 group relative overflow-hidden`}
            >
              {/* Inner grid */}
              <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

              {/* Top tag bar */}
              <div className="flex items-center justify-between mb-6 relative z-10">
                <span className={`mono-label text-xs ${service.accentColor} opacity-60 uppercase tracking-widest`}>
                  {service.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${service.accentColor.replace('text-', 'bg-')} agent-active`} />
                  <span className="mono-label text-[10px] text-white/30">ACTIVE</span>
                </div>
              </div>

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-white/5 border border-border group-hover:border-primary/30 transition-colors relative z-10`}>
                <service.icon className={`w-7 h-7 ${service.accentColor}`} />
              </div>

              <h4 className="text-xl font-bold text-white mb-3 relative z-10">{service.title}</h4>
              <p className="text-white/55 leading-relaxed mb-6 relative z-10">{service.description}</p>

              <ul className="space-y-2 relative z-10">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-white/50">
                    <ArrowRight className={`w-3.5 h-3.5 ${service.accentColor} shrink-0`} />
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
