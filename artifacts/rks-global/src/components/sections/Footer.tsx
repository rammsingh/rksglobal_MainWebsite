import React from "react";
import { Phone, Mail, MapPin, Globe, Linkedin, Twitter } from "lucide-react";
import { Link } from "wouter";
import { RKSBrandLogo } from "@/components/sections/Navbar";

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Artificial Intelligence", href: "/services" },
  { label: "Agentic AI", href: "/services" },
  { label: "Data Migration", href: "/services" },
  { label: "Data Engineering", href: "/services" },
  { label: "Data Analytics", href: "/services" },
  { label: "Reporting & BI", href: "/services" },
  { label: "Software Services & Products", href: "/services" },
  { label: "Training & Development", href: "/services" },
  { label: "IT Consulting & Advisory", href: "/services" },
];

const GLOBAL_PRESENCE = [
  { flag: "IN", country: "India", city: "Greater Noida West", tz: "IST UTC+5:30" },
  { flag: "US", country: "USA", city: "Global Delivery", tz: "EST UTC-5" },
  { flag: "GB", country: "United Kingdom", city: "Global Delivery", tz: "GMT UTC+0" },
  { flag: "AE", country: "UAE", city: "Global Delivery", tz: "GST UTC+4" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden" style={{background:"hsl(215 50% 10%)"}} data-testid="footer">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" style={{"--grid-color":"rgba(255,255,255,0.08)"} as React.CSSProperties} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* Global presence strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-16 p-5 bg-white/5 rounded-2xl border border-white/10">
          {GLOBAL_PRESENCE.map(({ flag, country, city, tz }) => (
            <div key={country} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center shrink-0 mono-label text-sm text-white">
                {flag}
              </div>
              <div>
                <div className="text-white text-sm font-semibold">{country}</div>
                <div className="mono-label text-[10px] text-primary/60">{tz}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-12 gap-12 mb-16">

          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block mb-6">
              <RKSBrandLogo inverted />
            </Link>
            <p className="text-white/50 max-w-sm mb-6 leading-relaxed text-sm">
              India-headquartered AI, Data & Software consulting firm — delivering enterprise-grade solutions to clients across India, USA, UK, and UAE.
            </p>

            <div className="space-y-3 mb-6">
              <a
                href="tel:9990868394"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-primary transition-colors group"
                data-testid="footer-phone"
              >
                <div className="w-8 h-8 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center group-hover:border-primary/40 transition-colors shrink-0">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="mono-label">+91 9990868394</span>
              </a>

              <a
                href="mailto:contact@rksglobal.co.in"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-primary transition-colors group"
                data-testid="footer-email"
              >
                <div className="w-8 h-8 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center group-hover:border-primary/40 transition-colors shrink-0">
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
                <div className="w-8 h-8 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center group-hover:border-primary/40 transition-colors shrink-0">
                  <Globe className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="mono-label">www.rksglobal.co.in</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-white/50">
                <div className="w-8 h-8 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                </div>
                <span>
                  Shop No. 124, 5th Floor, Plot No. C1-A,<br />
                  Sector 16B, Greater Noida West<br />
                  (Noida Extension), UP – 201009, India
                </span>
              </div>
            </div>

            <div className="mono-label text-[11px] text-white/30 bg-white/8 px-3 py-2 rounded-lg border border-white/15 inline-block">
              CIN: U62013UP2025PTC233974
            </div>
          </div>

          {/* Company links */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white/50 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {SERVICE_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white/50 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-border group-hover:bg-primary transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/35 text-sm">
            &copy; {currentYear} RKS Global AI Consulting Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-white/35 text-sm">
            <span className="mono-label text-primary/50">rksglobal.co.in</span>
            <span>·</span>
            <span>India · USA · UK · UAE</span>
            <span>·</span>
            <span>Est. Sept 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
