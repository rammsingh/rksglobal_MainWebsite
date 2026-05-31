import React from "react";
import { motion } from "framer-motion";
import { Target, Compass } from "lucide-react";

export function VisionMission() {
  return (
    <section className="py-24 bg-background relative overflow-hidden" data-testid="section-vision">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="bg-card p-6 md:p-10 rounded-2xl border border-border hover:border-primary/40 relative group overflow-hidden transition-colors duration-300"
          >
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                <Compass className="w-6 h-6 text-primary" />
              </div>
              <span className="mono-label text-xs text-primary uppercase tracking-widest">vision.statement</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4 relative z-10">Our Vision</h2>
            <p className="text-foreground/60 text-lg leading-relaxed relative z-10">
              To be a global leader in Software, Data &amp; AI-driven digital transformation, empowering businesses with intelligence and innovation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-card p-6 md:p-10 rounded-2xl border border-border hover:border-accent/40 relative group overflow-hidden transition-colors duration-300"
          >
            <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/6 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <span className="mono-label text-xs text-accent uppercase tracking-widest">mission.statement</span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4 relative z-10">Our Mission</h2>
            <p className="text-foreground/60 text-lg leading-relaxed relative z-10">
              Delivering scalable, secure, and intelligent technology solutions that convert data into actionable insights.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
