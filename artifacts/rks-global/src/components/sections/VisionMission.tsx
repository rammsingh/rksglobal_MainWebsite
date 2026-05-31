import React from "react";
import { motion } from "framer-motion";
import { Target, Compass } from "lucide-react";

export function VisionMission() {
  return (
    <section className="py-24 bg-background relative overflow-hidden" data-testid="section-vision">
      {/* Decorative noise/gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-card p-10 rounded-3xl border border-white/5 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 border border-primary/20">
              <Compass className="w-7 h-7 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              To be a global leader in Software, Data & AI-driven digital transformation, empowering businesses with intelligence and innovation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card p-10 rounded-3xl border border-white/5 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 border border-accent/20">
              <Target className="w-7 h-7 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Delivering scalable, secure, and intelligent technology solutions that convert data into actionable insights.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}