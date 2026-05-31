import React from "react";
import { Phone, Mail } from "lucide-react";
import { Link } from "wouter";
import { RKSBrandLogo } from "@/components/sections/Navbar";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/case-studies" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 overflow-hidden" style={{ background: "hsl(215 50% 10%)" }} data-testid="footer">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <RKSBrandLogo inverted collapsed />
          </Link>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={label} href={href} className="text-white/50 hover:text-white transition-colors text-sm">
                {label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
            <a href="tel:9990868394" className="hover:text-white transition-colors flex items-center gap-1.5" data-testid="footer-phone">
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span className="mono-label">+91 9990868394</span>
            </a>
            <a href="mailto:contact@rksglobal.co.in" className="hover:text-white transition-colors flex items-center gap-1.5" data-testid="footer-email">
              <Mail className="w-3.5 h-3.5 text-primary" />
              contact@rksglobal.co.in
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/30">
          <span>&copy; {currentYear} RKS Global AI Consulting Pvt. Ltd. All rights reserved.</span>
          <span className="mono-label">CIN: U62013UP2025PTC233974 &nbsp;·&nbsp; India · USA · UK · UAE</span>
        </div>
      </div>
    </footer>
  );
}
