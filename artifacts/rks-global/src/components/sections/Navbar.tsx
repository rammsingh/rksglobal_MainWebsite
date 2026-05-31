import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/case-studies" },
  { name: "Contact", href: "/contact" },
];

function RKSLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RKS Global AI Consulting logo — brain and globe">
      {/* Background rounded square */}
      <rect x="1" y="1" width="54" height="54" rx="10" fill="hsl(183 100% 50% / 0.12)" stroke="hsl(183 100% 50%)" strokeWidth="1.5"/>

      {/* ── BRAIN — left half ── */}
      {/* Outer brain crown */}
      <path d="M28 7 C22 6 14 9 10 14 C6 18 5 25 7 30"
            stroke="hsl(183 100% 50%)" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      {/* Upper gyrus */}
      <path d="M28 13 C22 11 14 15 11 21 C9 25 11 28 15 28 C20 28 25 25 28 23"
            stroke="hsl(183 100% 50%)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Fold connector upper */}
      <path d="M10 25 C9 28 9 31 10 34"
            stroke="hsl(183 100% 50% / 0.55)" strokeWidth="1" strokeLinecap="round" fill="none"/>
      {/* Middle gyrus */}
      <path d="M28 28 C22 26 12 29 9 34 C7 38 9 42 13 42 C18 42 24 39 28 37"
            stroke="hsl(183 100% 50%)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Fold connector lower */}
      <path d="M9 38 C9 42 11 46 14 48"
            stroke="hsl(183 100% 50% / 0.55)" strokeWidth="1" strokeLinecap="round" fill="none"/>
      {/* Lower gyrus */}
      <path d="M28 41 C22 39 14 42 11 47 C10 50 13 53 18 53 C22 53 26 51 28 49"
            stroke="hsl(183 100% 50%)" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Bottom outer arc */}
      <path d="M7 31 C6 37 7 44 12 49"
            stroke="hsl(183 100% 50% / 0.5)" strokeWidth="1" strokeLinecap="round" fill="none"/>

      {/* ── GLOBE — right half ── */}
      {/* Outer globe arc */}
      <path d="M28 7 C34 6 42 9 46 14 C50 19 51 25 49 31 C48 35 45 39 41 42 C37 45 33 48 28 49"
            stroke="hsl(183 100% 50%)" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      {/* Equator */}
      <line x1="28" y1="28" x2="51" y2="28" stroke="hsl(183 100% 50% / 0.85)" strokeWidth="1.2"/>
      {/* Upper latitude */}
      <path d="M28 18 C35 18 44 19 49 22" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="1" strokeLinecap="round" fill="none"/>
      {/* Lower latitude */}
      <path d="M28 38 C35 38 44 37 49 34" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="1" strokeLinecap="round" fill="none"/>
      {/* Inner longitude arc */}
      <path d="M28 7 C34 17 34 39 28 49" stroke="hsl(183 100% 50% / 0.65)" strokeWidth="1" fill="none"/>
      {/* Outer longitude arc */}
      <path d="M28 7 C45 17 45 39 28 49" stroke="hsl(183 100% 50% / 0.5)" strokeWidth="1" fill="none"/>

      {/* ── CENTER DIVIDER ── */}
      <line x1="28" y1="4" x2="28" y2="52" stroke="hsl(183 100% 50%)" strokeWidth="1.3"/>
    </svg>
  );
}

export function RKSBrandLogo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <RKSLogo size={collapsed ? 36 : 42} />
      <div className="flex flex-col leading-none">
        <span className="font-extrabold text-xl tracking-tight text-white leading-none">RKS</span>
        <span className="font-bold text-[11px] tracking-[0.18em] text-primary uppercase leading-none mt-0.5">
          GLOBAL AI
        </span>
      </div>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border py-2"
          : "bg-transparent py-4"
      }`}
      data-testid="navbar"
    >
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      )}

      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link href="/" className="z-50 group" data-testid="nav-logo">
          <RKSBrandLogo collapsed={isScrolled} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                location === link.href
                  ? "text-primary"
                  : "text-white/60 hover:text-white"
              }`}
              data-testid={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-3 ml-1">
            <a
              href="tel:9990868394"
              className="mono-label text-xs text-primary/70 hover:text-primary transition-colors hidden lg:block"
              data-testid="nav-phone"
            >
              +91 9990868394
            </a>
            <Link href="/contact">
              <Button
                className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 cyan-glow"
                data-testid="nav-cta"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background/97 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-7">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative z-10 mb-4">
            <RKSBrandLogo />
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-2xl font-bold transition-colors relative z-10 ${
                location === link.href ? "text-primary" : "text-white hover:text-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:9990868394"
            className="mono-label text-sm text-primary relative z-10"
          >
            +91 9990868394
          </a>
          <Link href="/contact" className="relative z-10">
            <Button
              size="lg"
              className="rounded-lg bg-primary text-primary-foreground font-bold mt-2 cyan-glow"
            >
              Get Started
            </Button>
          </Link>
          <span className="mono-label text-xs text-primary/40 absolute bottom-8 z-10">
            rksglobal.co.in
          </span>
        </div>
      )}
    </header>
  );
}
