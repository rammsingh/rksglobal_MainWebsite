import React from "react";
import { Cpu } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background pt-20 pb-10 border-t border-white/10" data-testid="footer">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <Cpu className="w-8 h-8 text-primary" />
              <span className="font-bold text-2xl tracking-tight text-white">RKS Global</span>
            </a>
            <p className="text-white/60 max-w-sm mb-6 leading-relaxed">
              Empowering businesses with intelligence and innovation through enterprise-grade software, data, and AI solutions.
            </p>
            <div className="text-white/40 text-sm font-mono bg-card px-3 py-1.5 rounded-md inline-block border border-white/5">
              CIN: U62013UP2025PTC233974
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-white/60 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/60 hover:text-primary transition-colors">Services</a></li>
              <li><a href="#team" className="text-white/60 hover:text-primary transition-colors">Leadership</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li className="text-white/60">Software Development</li>
              <li className="text-white/60">Data Science & AI</li>
              <li className="text-white/60">Data Engineering</li>
              <li className="text-white/60">Business Intelligence</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/40 text-sm">
            &copy; {currentYear} RKS Global AI Consulting Pvt. Ltd. All rights reserved.
          </div>
          <div className="text-white/40 text-sm">
            Incorporated Sept 2025 | Ghaziabad, UP, India
          </div>
        </div>
      </div>
    </footer>
  );
}