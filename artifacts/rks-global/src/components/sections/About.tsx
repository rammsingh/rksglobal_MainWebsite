import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

// @ts-ignore
import officeExterior from "@assets/Kanchan_3_1780197614458.jpeg";
// @ts-ignore
import officeInterior from "@assets/Ramakant_Desk2_1780197614458.jpeg";

const HIGHLIGHTS = [
  "India-registered Private Limited company",
  "Headquartered in Greater Noida West, UP",
  "End-to-end delivery — strategy to production",
  "Team of engineers, architects & strategists",
];

export function About() {
  return (
    <section id="about" className="py-32 bg-secondary relative overflow-hidden" data-testid="section-about">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-primary agent-active" />
              <span className="mono-label text-xs text-primary uppercase tracking-widest">about.company</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Built in India.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Delivered Globally.
              </span>
            </h3>
            <p className="text-lg text-foreground/55 mb-6 leading-relaxed">
              RKS Global AI Consulting Pvt. Ltd. is a premier technology partner specialising in AI, Agentic AI, Data Engineering, Analytics, and Software Solutions. Founded in September 2025 with a vision to democratise enterprise-grade technology, we bridge the gap between complex data systems and actionable business outcomes.
            </p>
            <p className="text-lg text-foreground/55 mb-10 leading-relaxed">
              Operating from our headquarters in Greater Noida West, Uttar Pradesh, our team of engineers, architects, and strategists are committed to delivering excellence, security, and scalability on every engagement.
            </p>

            <ul className="space-y-3 mb-10">
              {HIGHLIGHTS.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <div className="text-3xl font-extrabold text-foreground mb-1 cyan-glow-text">2025</div>
                <div className="mono-label text-xs text-foreground/40 uppercase tracking-widest">Incorporated</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-foreground mb-1 cyan-glow-text">9+</div>
                <div className="mono-label text-xs text-foreground/40 uppercase tracking-widest">Service Domains</div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden border border-border aspect-[4/3] cyan-glow"
            >
              <img src={officeExterior} alt="RKS Global Office Exterior" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-2xl overflow-hidden border border-border aspect-[21/9]"
            >
              <img src={officeInterior} alt="RKS Global Office Interior" className="w-full h-full object-cover" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
