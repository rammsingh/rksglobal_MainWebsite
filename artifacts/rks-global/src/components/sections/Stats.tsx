import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Layers, MapPin, Clock } from "lucide-react";

const STATS = [
  {
    value: "4",
    unit: "Core",
    label: "Service Domains",
    icon: Layers,
    mono: "SVC_DOMAINS=4",
  },
  {
    value: "100%",
    unit: "",
    label: "Client-First Focus",
    icon: ShieldCheck,
    mono: "CLIENT_FOCUS=TRUE",
  },
  {
    value: "Sept",
    unit: "2025",
    label: "India Incorporated",
    icon: MapPin,
    mono: "CIN=U62013UP2025PTC233974",
  },
  {
    value: "24/7",
    unit: "",
    label: "Dedicated Support",
    icon: Clock,
    mono: "SUPPORT_SLA=24x7",
  },
];

export function Stats() {
  return (
    <section className="relative border-y border-border bg-secondary overflow-hidden" data-testid="section-stats">
      {/* Subtle grid lines */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      {/* Cyan scan line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center py-10 px-6 text-center group"
              data-testid={`stat-item-${i}`}
            >
              <div className="flex items-center gap-1.5 mb-3">
                <stat.icon className="w-4 h-4 text-primary shrink-0" />
                <span className="mono-label text-[10px] text-primary/70 uppercase tracking-widest">
                  {stat.mono}
                </span>
              </div>

              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl md:text-4xl font-extrabold text-white cyan-glow-text group-hover:text-primary transition-colors duration-300">
                  {stat.value}
                </span>
                {stat.unit && (
                  <span className="text-lg font-bold text-primary/80">{stat.unit}</span>
                )}
              </div>

              <div className="text-sm text-white/50 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
