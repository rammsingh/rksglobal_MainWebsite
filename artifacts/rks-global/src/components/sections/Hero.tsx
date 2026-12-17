import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "India Incorporated" },
  { icon: Building2, label: "Greater Noida West HQ" },
  { icon: MapPin, label: "UP Registered" },
  { icon: Clock, label: "24/7 Support" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background z-10" />
        <img
          src={heroBg}
          alt="AI Data Visualization"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-5 grid-bg opacity-25 pointer-events-none" />

      {/* Radial cyan glow */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[800px] h-[600px] bg-primary/8 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[400px] h-[300px] bg-accent/6 rounded-full blur-[100px]" />
      </div>

      {/* Top scan line */}
      <div className="absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent z-10" />

      <div className="container relative z-20 mx-auto px-4 md:px-8 text-center pt-24 pb-16 sm:py-20">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex max-w-full items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-lg bg-primary/8 border border-primary/25 mb-8 sm:mb-10"
        >
          <span className="w-2 h-2 rounded-full bg-primary agent-active shrink-0" />
          <span className="mono-label text-[11px] sm:text-xs text-primary tracking-wider sm:tracking-widest uppercase">
            AI · Agentic AI · Data Engineering · Analytics · Software · Training · Consulting
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-extrabold tracking-tight text-foreground leading-[1.08] mb-7 max-w-5xl mx-auto"
        >
          Trusted AI &amp; Software
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary cyan-glow-text">
            Consulting Partner
          </span>
          <br />
          for Indian Businesses
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-lg md:text-xl text-foreground/55 max-w-2xl mx-auto mb-11 leading-relaxed"
        >
          RKS Global AI Consulting delivers scalable software, intelligent data engineering, and AI-driven solutions — built for Indian startups and enterprises that want to lead with data.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <Link href="/contact#inquiry">
            <Button
              size="lg"
              className="w-full sm:w-auto rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-6 sm:px-9 text-base font-bold group cyan-glow"
              data-testid="button-hero-consultation"
            >
              Get Your Free AI Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            className="rounded-lg border-border hover:border-primary/40 hover:bg-primary/5 text-foreground h-14 px-6 sm:px-9 text-base font-semibold"
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-hero-services"
          >
            Explore Our Solutions
          </Button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/80 border border-border hover:border-primary/30 text-foreground/60 text-sm font-medium backdrop-blur-sm transition-colors"
            >
              <Icon className="w-4 h-4 text-primary shrink-0" />
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
