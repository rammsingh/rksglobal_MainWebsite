import React from "react";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { RKSBrandLogo } from "@/components/sections/Navbar";

const COMPANY_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Leadership", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_LINKS = [
  "Artificial Intelligence",
  "Agentic AI",
  "Data Migration",
  "Data Engineering",
  "Data Analytics",
  "Reporting & BI",
  "Software Services & Products",
  "Training & Development",
  "IT Consulting & Advisory",
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background border-t border-border pt-20 pb-10 overflow-hidden" data-testid="footer">
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          {/* Brand column */}
          <div className="md:col-span-2">
            <a href="#hero" className="inline-block mb-6">
              <RKSBrandLogo />
            </a>
            <p className="text-white/50 max-w-sm mb-6 leading-relaxed text-sm">
              Empowering Indian businesses with enterprise-grade software, intelligent data engineering, and AI-driven solutions that convert data into competitive advantage.
            </p>

            {/* Contact details */}
            <div className="space-y-3 mb-6">
              <a
                href="tel:9990868394"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-primary transition-colors group"
                data-testid="footer-phone"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-border flex items-center justify-center group-hover:border-primary/30 transition-colors shrink-0">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="mono-label">+91 9990868394</span>
              </a>

              <a
                href="mailto:contact@rksglobal.co.in"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-primary transition-colors group"
                data-testid="footer-email"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-border flex items-center justify-center group-hover:border-primary/30 transition-colors shrink-0">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                </div>
                contact@rksglobal.co.in
              </a>

              <a
                href="https://rksglobal.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-primary transition-colors group"
                data-testid="footer-website"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-border flex items-center justify-center group-hover:border-primary/30 transition-colors shrink-0">
                  <Globe className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="mono-label">www.rksglobal.co.in</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-white/50">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-border flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>
                  Shop No. 124, 5th Floor, Plot No. C1-A,<br />
                  Sector 16B, Greater Noida West<br />
                  (Noida Extension), UP – 201009, India
                </span>
              </div>
            </div>

            {/* CIN badge */}
            <div className="mono-label text-[11px] text-white/30 bg-secondary px-3 py-2 rounded-lg border border-border inline-block">
              CIN: U62013UP2025PTC233974
            </div>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-white/50 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-colors" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s} className="text-white/50 text-sm flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-border" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/35 text-sm">
            &copy; {currentYear} RKS Global AI Consulting Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-white/35 text-sm">
            <span className="mono-label text-primary/50">rksglobal.co.in</span>
            <span>·</span>
            <span>Incorporated Sept 2025</span>
            <span>·</span>
            <span>Ghaziabad, UP, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
