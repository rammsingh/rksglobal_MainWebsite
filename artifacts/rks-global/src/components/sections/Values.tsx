import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, Shield, Users, Trophy, Heart, TrendingUp } from "lucide-react";

const VALUES = [
  { name: "Innovation", icon: <Lightbulb className="w-6 h-6" /> },
  { name: "Integrity", icon: <Shield className="w-6 h-6" /> },
  { name: "Collaboration", icon: <Users className="w-6 h-6" /> },
  { name: "Excellence", icon: <Trophy className="w-6 h-6" /> },
  { name: "Customer Success", icon: <Heart className="w-6 h-6" /> },
  { name: "Learning & Growth", icon: <TrendingUp className="w-6 h-6" /> },
];

export function Values() {
  return (
    <section className="py-24 bg-background relative border-y border-white/5" data-testid="section-values">
      <div className="container mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">Core Values</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {VALUES.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                {value.icon}
              </div>
              <span className="text-white/80 font-medium">{value.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}