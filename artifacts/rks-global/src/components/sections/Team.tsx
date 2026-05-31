import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Cpu, TrendingUp } from "lucide-react";

// @ts-ignore
import ramakantPhoto from "@assets/Ramakant_Desk3_1780197614458.jpeg";
// @ts-ignore
import kanchanPhoto from "@assets/Kanchan_1_1780197614457.jpeg";

const FOUNDER_EXPERTISE = [
  "Data Architecture",
  "Microsoft Fabric",
  "Power BI",
  "Azure Data Factory",
  "Databricks",
  "Lakehouse Design",
  "ETL / ELT Pipelines",
  "Reporting Modernization",
  "Azure Synapse",
  "Cloud Migration",
  "Python & PySpark",
  "Team Leadership",
];

const FOUNDER_IMPACT = [
  { value: "17+", label: "Years Experience" },
  { value: "500+", label: "Enterprise Users Served" },
  { value: "99%", label: "Perf. Improvement Achieved" },
  { value: "90%", label: "Report Footprint Reduction" },
];

const FOUNDER_EDUCATION = [
  {
    degree: "M.Tech — Big Data & Blockchain",
    institute: "Indian Institute of Technology (IIT) Patna",
    year: "2025–2027 (Pursuing)",
  },
  {
    degree: "M.Sc. — Information Technology",
    institute: "Karnataka State Open University",
    year: "2007",
  },
  {
    degree: "B.Sc. — Mathematics",
    institute: "Veer Kunwar Singh University",
    year: "2003",
  },
];

const FOUNDER_CERTIFICATIONS = [
  {
    name: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft",
    year: "2023",
  },
];

export function Team() {
  return (
    <section id="team" className="py-32 bg-secondary relative overflow-hidden" data-testid="section-team">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Section header */}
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
            A leadership team committed to delivering exceptional value through technology, rooted in real-world engineering and decades of global delivery experience.
          </p>
        </motion.div>

        {/* ── FOUNDER PROFILE — RAMAKANT SINGH ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border hover:border-primary/40 rounded-2xl overflow-hidden mb-8 group transition-colors duration-300 relative"
          data-testid="team-card-founder"
        >
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          {/* Top accent line */}
          <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-transparent" />

          <div className="grid lg:grid-cols-5 gap-0">
            {/* Photo column */}
            <div className="lg:col-span-2 relative">
              <div className="aspect-[4/5] lg:aspect-auto lg:h-full min-h-[360px] relative overflow-hidden">
                <img
                  src={ramakantPhoto}
                  alt="Ramakant Singh — Founder & CMD"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-background" />

                {/* Tag overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-background/85 backdrop-blur-sm border border-primary/30 rounded-lg px-3 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary agent-active" />
                  <span className="mono-label text-[10px] text-primary uppercase tracking-widest">LEAD_01 · FOUNDER</span>
                </div>
              </div>
            </div>

            {/* Profile content */}
            <div className="lg:col-span-3 p-8 md:p-10 relative z-10">
              {/* Name & title */}
              <div className="mb-7">
                <div className="mono-label text-xs text-primary/70 uppercase tracking-widest mb-1.5">
                  CMD — Chairman & Managing Director
                </div>
                <h4 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                  Ramakant Singh
                </h4>
                <p className="text-white/60 leading-relaxed">
                  Senior Data & Analytics Architect with <span className="text-primary font-semibold">17+ years</span> of experience designing and modernising enterprise-scale data, BI, and analytics platforms for global organisations. Specialised in cloud-native architecture, reporting modernisation, and large-scale Lakehouse platform design. Recognised for delivering measurable impact — from 99% report performance improvements to enabling self-service analytics for 500+ enterprise users.
                </p>
              </div>

              {/* Impact stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 p-5 bg-background/50 rounded-xl border border-border">
                {FOUNDER_IMPACT.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="text-xl font-extrabold text-primary cyan-glow-text">{value}</div>
                    <div className="mono-label text-[10px] text-white/40 uppercase tracking-widest mt-0.5 leading-tight">{label}</div>
                  </div>
                ))}
              </div>

              {/* Expertise tags */}
              <div className="mb-8">
                <div className="mono-label text-[10px] text-white/30 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Cpu className="w-3 h-3" /> Core Expertise
                </div>
                <div className="flex flex-wrap gap-2">
                  {FOUNDER_EXPERTISE.map((tag) => (
                    <span
                      key={tag}
                      className="mono-label text-[11px] text-primary/80 bg-primary/8 border border-primary/20 px-3 py-1 rounded-lg hover:border-primary/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Education & Certifications */}
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Education */}
                <div>
                  <div className="mono-label text-[10px] text-white/30 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <GraduationCap className="w-3 h-3" /> Education
                  </div>
                  <div className="space-y-3">
                    {FOUNDER_EDUCATION.map(({ degree, institute, year }) => (
                      <div key={degree} className="border-l-2 border-primary/30 pl-3">
                        <div className="text-white text-sm font-semibold leading-snug">{degree}</div>
                        <div className="text-white/45 text-xs">{institute}</div>
                        <div className="mono-label text-[10px] text-primary/50">{year}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <div className="mono-label text-[10px] text-white/30 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Award className="w-3 h-3" /> Certifications
                  </div>
                  <div className="space-y-3">
                    {FOUNDER_CERTIFICATIONS.map(({ name, issuer, year }) => (
                      <div key={name} className="border-l-2 border-accent/30 pl-3">
                        <div className="text-white text-sm font-semibold leading-snug">{name}</div>
                        <div className="text-white/45 text-xs">{issuer}</div>
                        <div className="mono-label text-[10px] text-accent/50">{year}</div>
                      </div>
                    ))}
                  </div>

                  {/* LinkedIn */}
                  <div className="mt-5">
                    <a
                      href="https://www.linkedin.com/in/ramakant-singh-0369b819"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mono-label text-xs text-primary/70 hover:text-primary transition-colors border border-border hover:border-primary/40 px-3 py-2 rounded-lg"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      linkedin.com/in/ramakant-singh
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── DIRECTOR — KANCHAN KUMARI ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card border border-border hover:border-accent/40 rounded-2xl overflow-hidden group transition-colors duration-300 relative max-w-xl"
          data-testid="team-card-director"
        >
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          <div className="h-1 w-full bg-gradient-to-r from-accent via-primary to-transparent" />

          <div className="flex flex-col sm:flex-row">
            <div className="sm:w-48 shrink-0">
              <div className="aspect-square sm:aspect-auto sm:h-full min-h-[180px] relative overflow-hidden">
                <img
                  src={kanchanPhoto}
                  alt="Kanchan Kumari — Director"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-background/60" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-background/85 backdrop-blur-sm border border-accent/30 rounded-lg px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent agent-active" />
                  <span className="mono-label text-[10px] text-accent uppercase tracking-widest">LEAD_02</span>
                </div>
              </div>
            </div>

            <div className="p-7 relative z-10">
              <div className="mono-label text-xs text-accent/70 uppercase tracking-widest mb-1.5">Director</div>
              <h4 className="text-2xl font-extrabold text-white mb-3">Kanchan Kumari</h4>
              <p className="text-white/55 text-sm leading-relaxed">
                Overseeing corporate strategy, governance, and organisational growth — ensuring that the company's core values translate into client success, continuous innovation, and a culture of excellence across every engagement.
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
