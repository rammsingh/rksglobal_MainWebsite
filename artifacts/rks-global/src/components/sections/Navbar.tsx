import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Leadership", href: "#team" },
  { name: "Contact", href: "#contact" },
];

function RKSLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RKS Global AI Consulting logo icon">
      {/* Outer circle */}
      <circle cx="22" cy="22" r="21" stroke="hsl(183 100% 50%)" strokeWidth="1.5" fill="hsl(183 100% 50% / 0.08)" />
      {/* Globe latitude lines */}
      <ellipse cx="22" cy="22" rx="14" ry="14" stroke="hsl(183 100% 50% / 0.5)" strokeWidth="1" fill="none" />
      <ellipse cx="22" cy="22" rx="14" ry="6" stroke="hsl(183 100% 50% / 0.4)" strokeWidth="1" fill="none" />
      <line x1="8" y1="22" x2="36" y2="22" stroke="hsl(183 100% 50% / 0.4)" strokeWidth="1" />
      <line x1="22" y1="8" x2="22" y2="36" stroke="hsl(183 100% 50% / 0.4)" strokeWidth="1" />
      {/* Neural nodes */}
      <circle cx="22" cy="14" r="2" fill="hsl(183 100% 50%)" />
      <circle cx="14" cy="22" r="2" fill="hsl(183 100% 50%)" />
      <circle cx="30" cy="22" r="2" fill="hsl(183 100% 50%)" />
      <circle cx="22" cy="30" r="2" fill="hsl(183 100% 50%)" />
      {/* Center node */}
      <circle cx="22" cy="22" r="2.5" fill="hsl(166 100% 50%)" />
      {/* Neural connectors */}
      <line x1="22" y1="14" x2="14" y2="22" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="0.8" />
      <line x1="22" y1="14" x2="30" y2="22" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="0.8" />
      <line x1="14" y1="22" x2="22" y2="30" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="0.8" />
      <line x1="30" y1="22" x2="22" y2="30" stroke="hsl(183 100% 50% / 0.6)" strokeWidth="0.8" />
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

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/88 backdrop-blur-xl border-b border-border py-2"
          : "bg-transparent py-4"
      }`}
      data-testid="navbar"
    >
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      )}

      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, "#hero")}
          className="z-50 group"
          data-testid="nav-logo"
        >
          <RKSBrandLogo collapsed={isScrolled} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="text-sm font-medium text-white/60 hover:text-primary transition-colors duration-200"
              data-testid={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 ml-2">
            <a
              href="tel:9990868394"
              className="mono-label text-xs text-primary/70 hover:text-primary transition-colors hidden lg:block"
              data-testid="nav-phone"
            >
              +91 9990868394
            </a>
            <Button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 cyan-glow"
              data-testid="nav-cta"
            >
              Get Started
            </Button>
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
        <div className="fixed inset-0 bg-background/97 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative z-10 mb-4">
            <RKSBrandLogo />
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="text-2xl font-bold text-white hover:text-primary transition-colors relative z-10"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:9990868394"
            className="mono-label text-sm text-primary relative z-10"
          >
            +91 9990868394
          </a>
          <Button
            onClick={() => {
              setMobileMenuOpen(false);
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            size="lg"
            className="rounded-lg bg-primary text-primary-foreground font-bold mt-2 cyan-glow relative z-10"
          >
            Get Started
          </Button>
          <span className="mono-label text-xs text-primary/40 absolute bottom-8 z-10">
            rksglobal.co.in
          </span>
        </div>
      )}
    </header>
  );
}
