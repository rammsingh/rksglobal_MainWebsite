import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import transformationBg from "@/assets/digital-transformation.png";

const FEATURES = [
  "Secure, compliant cloud migrations",
  "High-performance ETL & data pipelines",
  "Real-time analytics and BI dashboards",
  "Custom Agentic AI deployment",
];

export function Transformation() {
  return (
    <section className="py-32 bg-background relative overflow-hidden" data-testid="section-transformation">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-border cyan-glow">
              <div className="absolute inset-0 bg-primary/15 mix-blend-overlay z-10" />
              <img
                src={transformationBg}
                alt="Digital Transformation Infrastructure"
                className="w-full h-full object-cover"
              />
              {/* Floating card */}
              <div className="absolute bottom-5 left-5 right-5 bg-background/90 backdrop-blur-md border border-border rounded-xl p-5 z-20">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
                    <div className="w-3 h-3 rounded-full bg-primary agent-active" />
                  </div>
                  <div>
                    <div className="text-foreground font-bold">Infrastructure Ready</div>
                    <div className="mono-label text-[11px] text-primary/60 mt-0.5">STATUS: SCALABLE · CLOUD_NATIVE=TRUE</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2 h-2 rounded-full bg-accent agent-active" />
              <span className="mono-label text-xs text-accent uppercase tracking-widest">digital.transformation</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Future-proofing your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                technology stack.
              </span>
            </h3>
            <p className="text-lg text-foreground/55 mb-10 leading-relaxed">
              We don't just build software — we architect the foundation for your future. By modernising legacy systems, deploying intelligent data pipelines, and integrating Agentic AI, we ensure your business remains agile and competitive in a data-first world.
            </p>

            <ul className="space-y-4">
              {FEATURES.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-foreground/75 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
