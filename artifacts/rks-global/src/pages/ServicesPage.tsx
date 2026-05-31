import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Search, Lightbulb, Rocket, BarChart2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Services } from "@/components/sections/Services";
import { Button } from "@/components/ui/button";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Discovery & Assessment",
    desc: "We begin with a deep-dive into your business challenges, existing data infrastructure, and technology landscape to define the right solution scope.",
  },
  {
    step: "02",
    icon: Lightbulb,
    title: "Strategy & Architecture",
    desc: "Our architects design a tailored blueprint — covering data flows, AI model selection, technology stack, and delivery phases with clear milestones.",
  },
  {
    step: "03",
    icon: Rocket,
    title: "Build & Deploy",
    desc: "Agile delivery in 2-week sprints. We build, test, and deploy iteratively — ensuring quality, security, and performance at every stage.",
  },
  {
    step: "04",
    icon: BarChart2,
    title: "Optimise & Scale",
    desc: "Post-launch, we monitor performance, retrain AI models, tune pipelines, and scale your solution as your data and business grow.",
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">services.overview — 9 domains</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Full-Spectrum{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Technology Services
              </span>
            </h1>
            <p className="text-xl text-foreground/55 leading-relaxed max-w-2xl">
              From autonomous AI agents and data engineering pipelines to enterprise software, training, and strategic consulting — we cover every dimension of your technology transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* All Services */}
      <Services />

      {/* Our Process */}
      <section className="py-32 bg-secondary relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">how.we_work</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our delivery process —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">structured for results.</span>
            </h2>
            <p className="text-foreground/55">
              Every engagement follows a proven four-phase methodology — from discovery to scale. No black boxes, no surprises.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-7 relative group hover:border-primary/40 transition-colors duration-300"
              >
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none rounded-2xl" />
                <div className="mono-label text-4xl font-extrabold text-primary/15 absolute top-5 right-6 z-0 group-hover:text-primary/25 transition-colors">{step.step}</div>
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 relative z-10">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-2 relative z-10">{step.title}</h4>
                <p className="text-sm text-foreground/50 leading-relaxed relative z-10">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Not sure which service fits your needs?
            </h2>
            <p className="text-foreground/55 mb-8">
              Book a free consultation. We'll understand your requirements and recommend the right solution — no commitment needed.
            </p>
            <Link href="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2 text-base">
                Book Free Consultation <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
