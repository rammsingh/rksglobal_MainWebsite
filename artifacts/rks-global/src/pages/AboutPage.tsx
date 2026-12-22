import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Award, Globe, Zap, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { VisionMission } from "@/components/sections/VisionMission";
import { Values } from "@/components/sections/Values";
import { Team } from "@/components/sections/Team";
import { Button } from "@/components/ui/button";

import executiveOffice from "@/assets/rks-global-executive-office.png";
import workspace from "@/assets/rks-global-workspace.png";

const DIFFERENTIATORS = [
  {
    icon: Globe,
    title: "Global Delivery, India Roots",
    desc: "Headquartered in Greater Noida West, India — serving clients across USA, UK, UAE, and the Asia-Pacific region with a proven remote-first delivery model.",
  },
  {
    icon: Zap,
    title: "Speed & Agility",
    desc: "India's IST timezone advantage enables rapid iteration cycles. Our 2-week sprint model delivers measurable progress from day one.",
  },
  {
    icon: Award,
    title: "Enterprise Standards",
    desc: "We follow enterprise-grade engineering practices — code reviews, CI/CD, infrastructure-as-code, and security-by-design on every project.",
  },
  {
    icon: Users,
    title: "One Partner, All Capabilities",
    desc: "AI, Agentic AI, Data Engineering, Analytics, Software, Training, and Consulting — all under one roof with a unified team.",
  },
];

const STORY_MILESTONES = [
  { year: "Sept 2025", event: "RKS Global AI Consulting Pvt. Ltd.\nIncorporated under CIN U62013UP2025PTC233974." },
  { year: "Oct 2025", event: "First client engagements in AI & Data Engineering, serving Indian startups and enterprises." },
  { year: "Nov 2025", event: "Expanded capabilities to include Agentic AI, multi-agent workflow automation." },
  { year: "2026", event: "Extended global reach to USA, UK, and UAE markets." },
  { year: "2026 · FITNEX", event: "Built Fitnex (RKS GYM) — a full-stack B2C & B2B credit-based fitness aggregator connecting members with 20,000+ gyms, yoga studios, and sports clubs via Bharat Credits and 30s rotating TOTP QR passes." },
  { year: "2026 · AI BACKBONE", event: "Introduced RKS Global AI Backbone, bringing together AI, Agentic AI, data engineering, analytics, software, training, and consulting capabilities." },
];

export default function AboutPage() {
  return (
    <Layout>
      {/* Page Hero */}
      <section className="pt-40 pb-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">about.rks_global</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Built in India.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Delivered Globally.
              </span>
            </h1>
            <p className="text-xl text-foreground/55 leading-relaxed max-w-2xl">
              RKS Global AI Consulting Pvt. Ltd. is a premier technology partner specialising in AI, Agentic AI, Data Engineering, Analytics, and Software Solutions — serving clients across India, USA, UK, and UAE.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-secondary relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-2 h-2 rounded-full bg-accent agent-active" />
                <span className="mono-label text-xs text-accent uppercase tracking-widest">company.story</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Democratising enterprise-grade{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                  AI for every business.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg leading-relaxed mb-6">
                RKS Global was founded in September 2025 with a singular vision: to make enterprise-level AI and data capabilities accessible to businesses of all sizes — from Indian startups to global enterprises in the USA, UK, and UAE.
              </p>
              <p className="text-foreground/60 leading-relaxed mb-8">
                Operating from our headquarters in Greater Noida West, Uttar Pradesh, our team of engineers, architects, and strategists are committed to delivering excellence, security, and scalability on every engagement. We bridge the gap between complex data systems and actionable business outcomes.
              </p>

              {/* Milestone timeline */}
              <div className="space-y-5">
                {STORY_MILESTONES.map((m, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      {i < STORY_MILESTONES.length - 1 && (
                        <div className="w-px flex-1 bg-border mt-2" />
                      )}
                    </div>
                    <div className="pb-5">
                      <div className="mono-label text-xs text-primary uppercase tracking-widest mb-1">{m.year}</div>
                      <p className="text-foreground/65 text-sm leading-relaxed whitespace-pre-line">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden border border-border aspect-[4/3] cyan-glow"
              >
                <img src={executiveOffice} alt="RKS Global executive office" className="w-full h-full object-cover object-center" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl overflow-hidden border border-border aspect-[21/9]"
              >
                <img src={workspace} alt="RKS Global workspace" className="w-full h-full object-cover" />
              </motion.div>

              {/* Key stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: "9+", l: "Service Domains" },
                  { v: "4", l: "Global Markets" },
                  { v: "2025", l: "Incorporated" },
                ].map(({ v, l }) => (
                  <div key={l} className="min-w-0 bg-card border border-border rounded-xl p-2 sm:p-4 text-center">
                    <div className="text-2xl font-extrabold text-foreground cyan-glow-text mb-1">{v}</div>
                    <div className="mono-label break-words text-[10px] text-foreground/40 uppercase tracking-wide sm:tracking-widest">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <VisionMission />

      {/* Why RKS Global Differentiators */}
      <section className="py-24 bg-background relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">our.differentiators</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              What sets us apart from the crowd
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIFFERENTIATORS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card border border-border hover:border-primary/40 rounded-2xl p-7 group transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-foreground/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Team />
      <Values />

      {/* CTA */}
      <section className="py-24 bg-background relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              Ready to work with us?
            </h2>
            <p className="text-foreground/55 mb-8">
              Get in touch and let's scope your project together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2 text-base">
                  Contact Us <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="border-border text-foreground hover:border-primary hover:text-primary px-8 py-5 rounded-xl text-base">
                  View Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
