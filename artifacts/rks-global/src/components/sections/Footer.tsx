import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { RKSBrandLogo } from "@/components/sections/Navbar";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/contact";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/case-studies" },
  { label: "RKS Digital Vault", href: "/digital-vault" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Agentic AI & Automation", href: "/services" },
  { label: "Data Engineering", href: "/services" },
  { label: "Analytics & BI", href: "/services" },
  { label: "Machine Learning & AI", href: "/services" },
  { label: "Cloud & DevOps", href: "/services" },
  { label: "Software Development", href: "/services" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: "hsl(215 50% 8%)" }} data-testid="footer">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Main footer body */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1 — Brand */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/">
              <RKSBrandLogo inverted />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              India-based AI, Data Engineering, and Software consulting firm delivering enterprise-grade technology solutions to businesses across India, USA, UK, and UAE.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["India", "USA", "UK", "UAE"].map((market) => (
                <span key={market} className="mono-label text-[10px] text-primary/70 border border-primary/20 bg-primary/5 px-2 py-0.5 rounded">
                  {market}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div className="space-y-5">
            <h4 className="mono-label text-xs text-primary uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div className="space-y-5">
            <h4 className="mono-label text-xs text-primary uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className="space-y-5">
            <h4 className="mono-label text-xs text-primary uppercase tracking-widest">Get in Touch</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:9990868394" className="hover:text-white transition-colors flex items-start gap-3 group" data-testid="footer-phone">
                  <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="mono-label text-sm text-white/50 group-hover:text-white transition-colors">+91 9990868394</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-start gap-3 group" data-testid="footer-whatsapp">
                  <MessageCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="mono-label text-sm text-white/50 group-hover:text-white transition-colors">WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href="mailto:contact@rksglobal.co.in" className="hover:text-white transition-colors flex items-start gap-3 group" data-testid="footer-email">
                  <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-white/50 group-hover:text-white transition-colors">contact@rksglobal.co.in</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-white/40 leading-relaxed">
                    Office No. 124, 5th Floor,<br />
                    Gaur World Smart Street,<br />
                    Near Gaur Murti Chowk,<br />
                    Greater Noida West,<br />
                    Uttar Pradesh – 201009, India
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/30">
          <span>&copy; {currentYear} RKS Global AI Consulting Pvt. Ltd. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/legal" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <span className="text-white/10">|</span>
            <Link href="/legal" className="hover:text-white/60 transition-colors">Terms &amp; Conditions</Link>
            <span className="text-white/10 hidden sm:inline">|</span>
            <span className="mono-label hidden sm:inline">CIN: U62013UP2025PTC233974</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
