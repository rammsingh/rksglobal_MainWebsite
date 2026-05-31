import React from "react";
import { motion } from "framer-motion";

// @ts-ignore
import ramakantPhoto from "@assets/Ramakant_Desk3_1780197614458.jpeg";
// @ts-ignore
import kanchanPhoto from "@assets/Kanchan_1_1780197614457.jpeg";

const TEAM = [
  {
    name: "Ramakant Singh",
    role: "CMD (Chairman & Managing Director)",
    image: ramakantPhoto,
    description: "Driving the strategic vision and operational excellence of RKS Global, leading the charge in building scalable data and software architectures."
  },
  {
    name: "Kanchan Kumari",
    role: "Director",
    image: kanchanPhoto,
    description: "Overseeing corporate strategy, culture, and growth, ensuring that the company's core values translate into client success and continuous innovation."
  }
];

export function Team() {
  return (
    <section id="team" className="py-32 bg-secondary" data-testid="section-team">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold tracking-wider text-primary uppercase mb-4">Leadership</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Guided by Conviction</h3>
          <p className="text-lg text-white/60">
            A leadership team committed to delivering exceptional value through technology, rooted in real-world engineering and business acumen.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {TEAM.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card rounded-3xl overflow-hidden border border-white/5"
            >
              <div className="aspect-[4/5] relative">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h4 className="text-3xl font-bold text-white mb-1">{member.name}</h4>
                  <div className="text-primary font-semibold mb-4">{member.role}</div>
                  <p className="text-white/70 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}