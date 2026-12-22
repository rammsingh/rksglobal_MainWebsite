import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight, BrainCircuit, Bot, Database, BarChart3,
  Code2, GraduationCap, Globe, CheckCircle2, Zap, Shield, Users, Clock, Dumbbell, ExternalLink
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Button } from "@/components/ui/button";
import { ADDITIONAL_PRODUCTS } from "@/lib/additional-products";

const FEATURED_SERVICES = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    desc: "End-to-end AI solutions — from model design to production deployment.",
    tag: "SVC_01",
  },
  {
    icon: Bot,
    title: "Agentic AI",
    desc: "Autonomous multi-agent systems that execute complex workflows without human oversight.",
    tag: "SVC_02",
  },
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Scalable ETL/ELT pipelines, data warehousing, and cloud-native architecture.",
    tag: "SVC_04",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    desc: "Predictive analytics and interactive dashboards that surface actionable intelligence.",
    tag: "SVC_05",
  },
  {
    icon: Code2,
    title: "Software Services & Products",
    desc: "Custom enterprise apps, SaaS platforms, and APIs engineered for scale.",
    tag: "SVC_07",
  },
  {
    icon: GraduationCap,
    title: "Training & Consulting",
    desc: "Upskill your teams and align your IT strategy with AI & data best practices.",
    tag: "SVC_08",
  },
];

const GLOBAL_MARKETS = [
  { code: "IN", name: "India", desc: "Startups · Enterprises · Government", primary: true },
  { code: "US", name: "United States", desc: "SaaS · FinTech · Healthcare", primary: false },
  { code: "GB", name: "United Kingdom", desc: "Retail · Finance · Consulting", primary: false },
  { code: "AE", name: "UAE & GCC", desc: "Government · BFSI · Real Estate", primary: false },
];

const WHY_RKS = [
  {
    icon: Zap,
    title: "Speed to Value",
    desc: "Rapid delivery model with IST-timezone advantage — faster iterations, shorter feedback loops.",
  },
  {
    icon: Shield,
    title: "Enterprise Grade",
    desc: "SOC-ready practices, data residency compliance, and secure architecture by default.",
  },
  {
    icon: Globe,
    title: "Global Delivery",
    desc: "India-based team serving USA, UK, UAE — cost-effective without sacrificing quality.",
  },
  {
    icon: Users,
    title: "Full-Stack Expertise",
    desc: "AI, Data Engineering, Software and Consulting under one roof — no context switching.",
  },
];

const PRODUCTS = [
  {
    code: "PRODUCT_01",
    icon: Dumbbell,
    name: "Fitnex",
    category: "B2C & B2B Fitness Aggregator Platform",
    tagline: "One Credit Pass. 20,000+ Gyms, Yoga Studios & Clubs Across India.",
    description:
      "Fitnex is a full-stack credit-based fitness aggregator built by RKS Global AI Consulting Pvt. Ltd. Members use Bharat Credits (₹10 = 1 Credit) on an interactive Leaflet discovery map, book slots atomically, and check in with a 30-second rotating TOTP QR pass — backed by a B2B Partner Hub, Admin Control Tower, GST settlement engine, and AI Growth Command Centre.",
    url: "https://github.com/rammsingh/fitnex",
    linkLabel: "View on GitHub",
  },
  {
    code: "PRODUCT_02",
    icon: BrainCircuit,
    name: "RKS Global AI Backbone",
    category: "AI & Technology Consulting",
    tagline: "The digital home of RKS Global AI Consulting Pvt. Ltd.",
    description:
      "RKS Global AI Backbone is the digital foundation of RKS Global AI Consulting Pvt. Ltd. It brings together the company’s AI, Agentic AI, data engineering, analytics, software, training, and consulting capabilities for startups and enterprises across India, the USA, the UK, and the UAE. The platform reflects RKS Global’s focus on secure, scalable digital transformation and turning complex data systems into actionable business outcomes.",
    url: "https://replit.com/@ramakant1352/RKS-Global-AI-Backbone",
    linkLabel: "View Project",
  },
  ...ADDITIONAL_PRODUCTS,
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Stats />

      {/* Global Markets Strip */}
      <section className="py-16 bg-secondary border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="w-2 h-2 rounded-full bg-primary agent-active" />
            <span className="mono-label text-xs text-primary uppercase tracking-widest">global.delivery — India · USA · UK · UAE</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GLOBAL_MARKETS.map(({ code, name, desc, primary }) => (
              <motion.div
                key={code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`p-5 rounded-xl border ${primary ? "border-primary/40 bg-primary/5" : "border-border bg-card"} text-center`}
              >
                <div className="mono-label text-2xl mb-2">{code}</div>
                <div className="text-foreground font-bold text-sm mb-1">{name}</div>
                <div className="text-foreground/45 text-xs">{desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section id="services" className="scroll-mt-20 py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-primary agent-active" />
                <span className="mono-label text-xs text-primary uppercase tracking-widest">our.services</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Everything your business needs to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">lead with AI.</span>
              </h2>
            </div>
            <Link href="/services">
              <Button variant="outline" className="border-border text-foreground hover:border-primary hover:text-primary gap-2 shrink-0">
                View All 9 Services <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {FEATURED_SERVICES.map((svc, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-card border border-border hover:border-primary/40 rounded-2xl p-6 group transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
                <div className="flex items-center justify-between mb-5 relative z-10">
                  <span className="mono-label text-[11px] text-primary/50 uppercase tracking-widest">{svc.tag}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary agent-active" />
                </div>
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 group-hover:border-primary/40 flex items-center justify-center mb-4 relative z-10 transition-colors">
                  <svc.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-2 relative z-10">{svc.title}</h4>
                <p className="text-sm text-foreground/50 leading-relaxed relative z-10">{svc.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2">
                Explore All Services <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="scroll-mt-24 py-28 bg-background relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">our.products</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Products we've{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">built.</span>
            </h2>
            <p className="text-lg text-foreground/55 mt-4 leading-relaxed">
              Explore products created by RKS Global to make everyday experiences more connected, intelligent, and accessible.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6">
            {PRODUCTS.map((product, index) => (
              <motion.article
                key={product.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="bg-card border border-border hover:border-primary/40 rounded-2xl p-7 md:p-8 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-7">
                    <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                        <product.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="min-w-0 break-words">
                        <div className="mono-label text-[10px] text-primary/60 uppercase tracking-widest mb-1">
                          {product.code} · {product.category}
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">{product.name}</h3>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-accent agent-active mt-2 shrink-0" />
                  </div>

                  <p className="text-primary/80 text-sm font-medium mb-3">{product.tagline}</p>
                  <p className="text-foreground/55 leading-relaxed mb-7">{product.description}</p>
                  {product.url.startsWith("/") ? (
                    <Link
                      href={product.url}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      {product.linkLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      {product.linkLabel}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why RKS Global */}
      <section className="py-24 bg-secondary relative overflow-hidden border-y border-border">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">why.rks_global</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              The competitive advantage of choosing an{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">India-based AI firm.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_RKS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border hover:border-accent/40 rounded-2xl p-7 group transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors">
                  <item.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-foreground/50 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/6 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">ready.to_start</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Let's build something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">intelligent.</span>
            </h2>
            <p className="text-lg text-foreground/55 mb-10 max-w-xl mx-auto">
              From a quick AI proof-of-concept to a full data platform — our team is ready to scope, plan, and deliver. Response within one business day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-xl cyan-glow gap-2 text-base">
                  Get Your Free Consultation <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="border-border text-foreground hover:border-primary hover:text-primary px-8 py-5 rounded-xl text-base">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
