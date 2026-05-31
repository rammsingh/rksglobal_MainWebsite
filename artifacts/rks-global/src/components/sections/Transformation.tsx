import React from "react";
import { motion } from "framer-motion";
import transformationBg from "@/assets/digital-transformation.png";

export function Transformation() {
  return (
    <section className="py-32 bg-background relative overflow-hidden" data-testid="section-transformation">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] border border-white/10">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
              <img 
                src={transformationBg} 
                alt="Digital Transformation Infrastructure" 
                className="w-full h-full object-cover"
              />
              {/* Decorative elements */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 z-20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-lg">Infrastructure Ready</div>
                    <div className="text-white/60 text-sm">Scalable architectures for modern data</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="text-sm font-bold tracking-wider text-accent uppercase mb-4">Digital Transformation</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Future-proofing your technology stack.
            </h3>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              We don't just build software; we architect the foundation for your future. By modernizing legacy systems, deploying intelligent data pipelines, and integrating machine learning, we ensure your business remains agile and competitive in a data-first world.
            </p>
            
            <ul className="space-y-4">
              {[
                "Secure, compliant cloud migrations",
                "High-performance ETL pipelines",
                "Real-time analytics and BI dashboards",
                "Custom AI model training and deployment"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                  <span className="text-white/80 text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}