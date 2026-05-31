import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, MapPin, Clock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroBg from "@/assets/hero-bg.png";

const TRUST_BADGES = [
  { icon: ShieldCheck, label: "India Incorporated" },
  { icon: Building2, label: "Ghaziabad HQ" },
  { icon: MapPin, label: "UP Registered" },
  { icon: Clock, label: "24/7 Support" },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" data-testid="section-hero">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/75 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background z-10" />
        <img
          src={heroBg}
          alt="AI Data Visualization"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      {/* Radial glow */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-20 mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Custom AI Development &amp; Digital Solutions for Indian Businesses
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 max-w-5xl mx-auto"
        >
          Trusted AI &amp; Software Consulting
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
            Partner for Indian Businesses
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="text-lg md:text-xl text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          RKS Global AI Consulting delivers scalable software, intelligent data engineering, and AI-driven solutions that convert raw data into competitive advantage — built for Indian startups and enterprises.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Button
            size="lg"
            className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-base font-semibold group"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-hero-consultation"
          >
            Get Your Free AI Consultation
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-white/20 hover:bg-white/5 text-white h-14 px-8 text-base font-semibold"
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-hero-services"
          >
            Explore Our Solutions
          </Button>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-3"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium backdrop-blur-sm"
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
