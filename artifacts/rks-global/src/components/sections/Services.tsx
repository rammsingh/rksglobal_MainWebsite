import React from "react";
import { motion } from "framer-motion";
import { Code2, BrainCircuit, Database, LineChart } from "lucide-react";

const SERVICES = [
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Software Development & Services",
    description: "Enterprise-grade apps, SaaS platforms, automation tools, cloud-native solutions.",
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-500/10",
    text: "text-blue-400"
  },
  {
    icon: <BrainCircuit className="w-8 h-8" />,
    title: "Data Science, AI & ML Solutions",
    description: "Data engineering, analytics, ML model deployment, intelligent process automation.",
    color: "from-cyan-500 to-blue-500",
    bg: "bg-cyan-500/10",
    text: "text-cyan-400"
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Data Engineering & Cloud Migration",
    description: "Data architecture, cloud transformation, ETL pipelines, BI infrastructure.",
    color: "from-indigo-500 to-purple-500",
    bg: "bg-indigo-500/10",
    text: "text-indigo-400"
  },
  {
    icon: <LineChart className="w-8 h-8" />,
    title: "Business Intelligence & Analytics",
    description: "Reporting, dashboards, insights platforms, data-driven decision systems.",
    color: "from-teal-500 to-cyan-500",
    bg: "bg-teal-500/10",
    text: "text-teal-400"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Services() {
  return (
    <section id="services" className="py-32 bg-secondary relative" data-testid="section-services">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-4">Core Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Expertise built for the enterprise.</h3>
          <p className="text-lg text-white/60">
            We deliver end-to-end technology solutions that drive efficiency, scalability, and intelligence across your organization.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {SERVICES.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-card border border-white/5 rounded-3xl p-8 hover:border-primary/30 transition-colors group relative overflow-hidden"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${service.bg} ${service.text}`}>
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-3">{service.title}</h4>
              <p className="text-white/60 text-lg leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}