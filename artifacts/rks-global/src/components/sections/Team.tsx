import React from "react";
import { motion } from "framer-motion";

// @ts-ignore
import ramakantPhoto from "@assets/Ramakant_Desk3_1780197614458.jpeg";
// @ts-ignore
import kanchanPhoto from "@assets/Kanchan_1_1780197614457.jpeg";

const TEAM = [
  {
    name: "Ramakant Singh",
    role: "CMD",
    roleLabel: "Chairman & Managing Director",
    tag: "LEAD_01",
    image: ramakantPhoto,
    description: "Driving the strategic vision and operational excellence of RKS Global, leading the charge in building scalable AI, data, and software architectures.",
  },
  {
    name: "Kanchan Kumari",
    role: "DIR",
    roleLabel: "Director",
    tag: "LEAD_02",
    image: kanchanPhoto,
    description: "Overseeing corporate strategy, culture, and growth — ensuring the company's core values translate into client success and continuous innovation.",
  },
];

export function Team() {
  return (
    <section id="team" className="py-32 bg-secondary relative overflow-hidden" data-testid="section-team">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-primary agent-active" />
            <span className="mono-label text-xs text-primary uppercase tracking-widest">leadership.team</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Guided by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Conviction</span>
          </h3>
          <p className="text-lg text-white/55">
            A leadership team committed to delivering exceptional value through technology, rooted in real-world engineering and business acumen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TEAM.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              data-testid={`team-card-${index}`}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-colors duration-300 group"
            >
              <div className="aspect-[4/5] relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                {/* Tag */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-background/80 backdrop-blur-sm border border-border rounded-lg px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary agent-active" />
                  <span className="mono-label text-[10px] text-primary uppercase tracking-widest">{member.tag}</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="mono-label text-xs text-primary/70 uppercase tracking-widest mb-1">{member.role} — {member.roleLabel}</div>
                  <h4 className="text-2xl font-bold text-white mb-3">{member.name}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
