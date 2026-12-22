import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Database,
  Download,
  Film,
  HardDrive,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const SAFETY_PILLARS = [
  {
    code: "SAFETY_01",
    title: "Zero Automatic Deletion",
    desc: "No permanent deletion ever happens automatically.",
    icon: ShieldCheck,
  },
  {
    code: "SAFETY_02",
    title: "Decoupled Safety Actions",
    desc: "Keep Selected and Approve Cleanup are strictly separate actions.",
    icon: Lock,
  },
  {
    code: "SAFETY_03",
    title: "Boundary Guardrails",
    desc: "Marking everything as Keep yields zero cleanup candidates; approval is blocked when nothing is selected.",
    icon: CheckCircle2,
  },
];

const FEATURES = [
  {
    tag: "FEAT_01",
    icon: Layers,
    title: "Smart Duplicate Review & Bulk Approval",
    description:
      "Compare exact (xxHash + SHA-256) and visually similar (pHash + dHash) photos in a single window — with Select All, Invert, Keep Best Candidate, keyboard shortcuts (Space, Left/Right, F), and side-by-side zoom.",
  },
  {
    tag: "FEAT_02",
    icon: Film,
    title: "FFmpeg Video Duplicates + Optional OpenCLIP",
    description:
      "Detect duplicate videos using duration and keyframes, and toggle opt-in OpenCLIP similarity for heavily cropped or edited photos.",
  },
  {
    tag: "FEAT_03",
    icon: ShieldCheck,
    title: "Quarantine & Manifest Recovery Engine",
    description:
      "Every batch ships with manifest.json and SHA-256 verification. Restore from the manifest even if the database is corrupted, with no-overwrite protection when the original file exists.",
  },
  {
    tag: "FEAT_04",
    icon: Cloud,
    title: "Google Drive & Microsoft OneDrive Optimizer",
    description:
      "Identify duplicates, stale files, and rarely accessed large data using metadata-only scanning.",
  },
  {
    tag: "FEAT_05",
    icon: HardDrive,
    title: "Cool Drive Offload",
    description:
      "After explicit user confirmation, offload data to a Local External Drive, Azure Cool Tier, or Microsoft OneLake — moving the source to Trash/Recycle Bin only after verification.",
  },
  {
    tag: "FEAT_06",
    icon: Smartphone,
    title: "Mobile-Ready PWA",
    description:
      "Review and approve cleanup batches from your Android or iPhone browser while staying connected to your PC's local engine.",
  },
];

const PRICING_TIERS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    subtitle: "Starter · Local Quarantine",
    highlight: false,
    ctaLabel: "Download Free (Windows 11)",
    ctaHref: "/contact?product=RKS+Digital+Vault+v0.3.0&plan=Free+(Windows+11)#inquiry",
  },
  {
    id: "personal",
    name: "Personal Lifetime",
    price: "One-Time Payment",
    subtitle: "Unlimited local + cloud scan",
    highlight: true,
    ctaLabel: "Get Personal Lifetime",
    ctaHref: "/contact?product=RKS+Digital+Vault+v0.3.0&plan=Personal+Lifetime#inquiry",
  },
  {
    id: "business",
    name: "Business Lifetime",
    price: "One-Time Payment",
    subtitle: "Azure Cool + OneLake + Audit",
    highlight: false,
    ctaLabel: "Get Business Lifetime",
    ctaHref: "/contact?product=RKS+Digital+Vault+v0.3.0&plan=Business+Lifetime#inquiry",
  },
] as const;

const PRICING_ROWS = [
  {
    feature: "Pricing",
    free: "₹0",
    personal: "One-Time Payment",
    business: "One-Time Payment",
  },
  {
    feature: "Local Scan Limit",
    free: "Up to 5,000 files",
    personal: "Unlimited",
    business: "Unlimited",
  },
  {
    feature: "Quarantine & Manifest Restore",
    free: "Included (Always free)",
    personal: "Included",
    business: "Included",
  },
  {
    feature: "Smart Duplicate Review",
    free: "Basic",
    personal: "Full + Side-by-Side Zoom",
    business: "Full + Side-by-Side Zoom",
  },
  {
    feature: "Video Duplicates & OpenCLIP",
    free: "—",
    personal: "Included",
    business: "Included",
  },
  {
    feature: "Google Drive & OneDrive Optimizer",
    free: "—",
    personal: "Included",
    business: "Included",
  },
  {
    feature: "Cool Drive Destination",
    free: "Local Quarantine",
    personal: "Local External Drive",
    business: "Local + Azure Cool + OneLake",
  },
  {
    feature: "Audit Log Export (CSV / JSON)",
    free: "—",
    personal: "—",
    business: "Included",
  },
  {
    feature: "License Activation",
    free: "Starter",
    personal: "Ed25519 Offline Key",
    business: "Ed25519 Offline Key",
  },
];

const ARCHITECTURE_STRIP = [
  {
    code: "ARCH_01",
    icon: Database,
    title: "Local-First by Default",
    desc: "SQLite (WAL mode) and the WebP thumbnail cache stay locally on your system.",
  },
  {
    code: "ARCH_02",
    icon: ShieldCheck,
    title: "Checksum-Verified Moves",
    desc: "For cross-drive and cloud offloads, the next step executes only after verification succeeds.",
  },
  {
    code: "ARCH_03",
    icon: Sparkles,
    title: "Built by RKS Global AI Consulting",
    desc: "Grounded in hands-on experience across enterprise data engineering, ERP/BI workflows, and AI automation.",
  },
];

export default function DigitalVaultPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-20 bg-background relative overflow-hidden" data-testid="section-vault-hero">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[420px] bg-primary/8 rounded-full blur-[130px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex max-w-full items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-lg bg-primary/10 border border-primary/25 mb-8">
              <span className="w-2 h-2 rounded-full bg-primary agent-active shrink-0" />
              <span className="mono-label text-[11px] sm:text-xs text-primary tracking-wider sm:tracking-widest uppercase">
                RKS Digital Vault v0.3.0 · RKS Global AI Consulting Pvt. Ltd.
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-[1.12] mb-6">
              Clean Up Your 3–5 TB Photos, Videos &amp; Cloud Storage —{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Without Losing a Single File.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-foreground/65 leading-relaxed max-w-3xl mx-auto mb-10">
              <strong className="text-foreground">RKS Digital Vault v0.3.0</strong> is a Local-First, Human-Controlled Digital Asset Management and Cloud Storage Optimizer. AI only recommends — you make the final decision on every delete, quarantine, or offload.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Link href="/contact?product=RKS+Digital+Vault+v0.3.0&plan=Free+(Windows+11)#inquiry">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-7 text-base font-bold cyan-glow gap-2"
                  data-testid="vault-cta-download"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  Download Free (Windows 11)
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="rounded-xl border-border bg-card/80 hover:border-primary/40 hover:bg-primary/5 text-foreground h-14 px-7 text-base font-semibold"
                onClick={() => document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="vault-cta-pricing"
              >
                View Lifetime Plans
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <p className="mono-label text-xs text-foreground/60 tracking-wide">
              No forced cloud upload · Reversible Quarantine · Offline License Support
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem & Value Proposition */}
      <section className="py-20 bg-secondary border-y border-border relative overflow-hidden" data-testid="section-vault-safety">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">safety.by_design</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Problem &amp; Value Proposition
            </h2>
            <p className="text-foreground/65 text-base sm:text-lg leading-relaxed">
              Most duplicate cleaners either delete files blindly or trap you in expensive monthly subscriptions. <strong className="text-foreground">RKS Digital Vault v0.3.0</strong> changes that:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {SAFETY_PILLARS.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-card border border-border hover:border-primary/40 rounded-2xl p-6 sm:p-7 relative overflow-hidden transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="mono-label text-[11px] text-primary/70 uppercase tracking-widest">{item.code}</span>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights (v0.3.0) */}
      <section id="features" className="py-24 bg-background relative overflow-hidden" data-testid="section-vault-features">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">features.v0.3.0</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Feature Highlights (v0.3.0)
            </h2>
            <p className="text-foreground/60 text-base sm:text-lg">
              Built to inspect, quarantine, and offload local photos, videos, external drives, and cloud storage safely.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feat, idx) => (
              <motion.article
                key={feat.tag}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-card border border-border hover:border-primary/40 rounded-2xl p-6 sm:p-7 relative overflow-hidden transition-colors"
                data-testid={`vault-feature-${idx}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="mono-label text-[11px] text-primary/70 uppercase tracking-widest">{feat.tag}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary agent-active" />
                </div>
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <feat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2.5 leading-snug">{feat.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{feat.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers (Lifetime-First Model) */}
      <section id="pricing" className="scroll-mt-24 py-24 bg-secondary border-y border-border relative overflow-hidden" data-testid="section-vault-pricing">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">pricing.lifetime_first</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Pricing Tiers (Lifetime-First Model)
            </h2>
            <p className="text-foreground/60">
              No mandatory monthly subscription lock-in — pay once or start with the Free tier.
            </p>
          </div>

          {/* Mobile Card View (< md) */}
          <div className="grid gap-5 md:hidden mb-8">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`bg-card rounded-2xl p-5 border ${
                  tier.highlight ? "border-primary shadow-md" : "border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-border">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
                    <p className="text-xs text-foreground/55 mt-0.5">{tier.subtitle}</p>
                  </div>
                  <span className="mono-label text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg shrink-0">
                    {tier.price}
                  </span>
                </div>

                <dl className="space-y-3 mb-6">
                  {PRICING_ROWS.slice(1).map((row) => (
                    <div key={row.feature} className="flex items-start justify-between gap-3 text-sm">
                      <dt className="text-foreground/60">{row.feature}</dt>
                      <dd className="font-semibold text-foreground text-right">{row[tier.id]}</dd>
                    </div>
                  ))}
                </dl>

                <Link href={tier.ctaHref}>
                  <Button
                    className={`w-full rounded-xl font-bold ${
                      tier.highlight
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground cyan-glow"
                        : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                    }`}
                  >
                    {tier.ctaLabel}
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop / Tablet Comparison Table (md+) */}
          <div className="hidden md:block bg-card border border-border rounded-2xl overflow-hidden shadow-sm mb-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-secondary/60">
                    <th className="p-5 text-sm font-bold text-foreground w-1/3">Feature / Scope</th>
                    {PRICING_TIERS.map((tier) => (
                      <th key={tier.id} className="p-5 text-sm font-bold text-foreground">
                        <div className="flex flex-col gap-1">
                          <span className={tier.highlight ? "text-primary" : "text-foreground"}>
                            {tier.name}
                          </span>
                          <span className="mono-label text-[11px] font-medium text-foreground/55">
                            {tier.subtitle}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {PRICING_ROWS.map((row, idx) => (
                    <tr key={row.feature} className={idx === 0 ? "bg-primary/5 font-bold" : "hover:bg-secondary/30"}>
                      <td className="p-4 px-5 font-semibold text-foreground">{row.feature}</td>
                      <td className="p-4 px-5 text-foreground/75">{row.free}</td>
                      <td className="p-4 px-5 text-foreground font-medium">{row.personal}</td>
                      <td className="p-4 px-5 text-foreground font-medium">{row.business}</td>
                    </tr>
                  ))}
                  <tr className="bg-secondary/30">
                    <td className="p-5 font-semibold text-foreground">Get Started</td>
                    {PRICING_TIERS.map((tier) => (
                      <td key={tier.id} className="p-5">
                        <Link href={tier.ctaHref}>
                          <Button
                            size="sm"
                            className={
                              tier.highlight
                                ? "bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-lg cyan-glow"
                                : "bg-background hover:bg-primary/10 text-foreground border border-border rounded-lg font-semibold"
                            }
                          >
                            {tier.ctaLabel}
                          </Button>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Safety Promise */}
          <div className="bg-card border border-primary/30 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 max-w-4xl mx-auto">
            <ShieldCheck className="w-6 h-6 text-primary shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
              <strong className="text-foreground">Safety Promise:</strong> Even on the Free tier or if a license expires, Quarantine Restore is never locked — recovery of your data always remains open.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture & Trust Strip */}
      <section className="py-20 bg-background relative overflow-hidden" data-testid="section-vault-architecture">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">architecture.trust</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Architecture &amp; Trust Strip
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {ARCHITECTURE_STRIP.map((item) => (
              <div
                key={item.code}
                className="bg-card border border-border rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="mono-label text-[11px] text-primary/70 uppercase tracking-widest">{item.code}</span>
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="py-24 bg-secondary border-t border-border relative overflow-hidden" data-testid="section-vault-cta">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-primary agent-active" />
            <span className="mono-label text-xs text-primary uppercase tracking-widest">rksglobal.co.in</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5 leading-tight">
            Delay Your Storage Upgrade — Clear Clutter &amp; Duplicates First.
          </h2>
          <p className="text-base sm:text-lg text-foreground/65 mb-9">
            Keep both personal archives and business repositories protected with <strong className="text-foreground">RKS Digital Vault v0.3.0</strong>.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact?product=RKS+Digital+Vault+v0.3.0#inquiry">
              <Button
                size="lg"
                className="w-full sm:w-auto rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 h-14 text-base cyan-glow gap-2"
                data-testid="vault-cta-start"
              >
                Start with RKS Digital Vault v0.3.0
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
