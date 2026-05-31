import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Shield, Users, Trophy, Heart, TrendingUp } from "lucide-react";

const VALUES = [
  { name: "Innovation", icon: Lightbulb, code: "VAL_01" },
  { name: "Integrity", icon: Shield, code: "VAL_02" },
  { name: "Collaboration", icon: Users, code: "VAL_03" },
  { name: "Excellence", icon: Trophy, code: "VAL_04" },
  { name: "Customer Success", icon: Heart, code: "VAL_05" },
  { name: "Learning & Growth", icon: TrendingUp, code: "VAL_06" },
];

export function Values() {
  return (
    <section className="py-24 bg-background relative overflow-hidden border-y border-border" data-testid="section-values">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-accent agent-active" />
            <span className="mono-label text-xs text-accent uppercase tracking-widest">core.values</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Principles that drive every{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">decision.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {VALUES.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col items-center gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
              data-testid={`value-card-${index}`}
            >
              <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center text-primary group-hover:border-primary/40 group-hover:bg-primary/10 transition-all duration-300">
                <value.icon className="w-5 h-5" />
              </div>
              <span className="text-foreground/80 font-semibold text-sm text-center">{value.name}</span>
              <span className="mono-label text-[10px] text-foreground/25">{value.code}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
