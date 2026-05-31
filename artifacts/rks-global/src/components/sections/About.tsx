import React from "react";
import { motion } from "framer-motion";

// @ts-ignore
import officeExterior from "@assets/Kanchan_3_1780197614458.jpeg";
// @ts-ignore
import officeInterior from "@assets/Ramakant_Desk2_1780197614458.jpeg";

export function About() {
  return (
    <section id="about" className="py-32 bg-secondary" data-testid="section-about">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-4">About the Company</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Built in India. Delivered Globally.</h3>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              RKS Global AI Consulting Pvt. Ltd. is a premier technology partner specializing in Software, Data, and AI solutions. Founded with a vision to democratize enterprise-grade technology, we bridge the gap between complex data systems and actionable business outcomes.
            </p>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Operating out of our headquarters in Ghaziabad, Uttar Pradesh, our team of dedicated engineers, architects, and strategists are committed to delivering excellence, security, and scalability in every project.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-bold text-white mb-1">2025</div>
                <div className="text-white/50 text-sm uppercase tracking-wider font-bold">Incorporated</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-white/50 text-sm uppercase tracking-wider font-bold">Commitment</div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden border border-white/10 aspect-video md:aspect-[4/3]"
            >
              <img src={officeExterior} alt="RKS Global Office Exterior" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl overflow-hidden border border-white/10 aspect-video md:aspect-[21/9]"
            >
              <img src={officeInterior} alt="RKS Global Office Interior" className="w-full h-full object-cover" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}