import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden" data-testid="section-contact">
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto bg-card border border-white/10 rounded-3xl p-8 md:p-16">
          <div className="grid md:grid-cols-2 gap-16">
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Let's build the future together.</h2>
              <p className="text-white/60 mb-10 text-lg">
                Ready to transform your business with scalable software and intelligent data solutions? Reach out to our team.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm mb-1 uppercase tracking-wider font-bold">Call Us</div>
                    <div className="text-white text-xl font-medium">9990868394</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm mb-1 uppercase tracking-wider font-bold">Email</div>
                    <div className="text-white text-xl font-medium">contact@rksglobal.co.in</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm mb-1 uppercase tracking-wider font-bold">Headquarters</div>
                    <div className="text-white text-lg leading-relaxed">
                      Shop No. 124, 5th Floor, Plot No. C1-A,<br />
                      Sector 16B, Greater Noida West<br />
                      (Noida Extension), UP – 201009, India
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-background rounded-2xl p-8 border border-white/5">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-input border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-input border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Message</label>
                  <textarea 
                    className="w-full bg-input border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors h-32 resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <Button className="w-full py-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold">
                  Send Message
                </Button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}