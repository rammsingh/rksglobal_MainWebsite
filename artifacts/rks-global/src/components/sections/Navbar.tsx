import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { name: "Home", href: "/home" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Work", href: "/case-studies" },
  { name: "Products", href: "/home#products" },
  { name: "Contact", href: "/contact" },
];

export function RKSBrandLogo({ collapsed = false, inverted = false }: { collapsed?: boolean; inverted?: boolean }) {
  const size = collapsed ? 36 : 42;
  const frameColor = inverted ? "#FFFFFF" : "#0F2744";
  const accentColor = inverted ? "#60A5FA" : "#0A66C2";

  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="RKS Global AI Consulting icon"
        className="shrink-0 transition-all duration-300"
      >
        {/* Left Hemisphere: AI Circuit Brain */}
        <path
          d="M22.5 7.5C18.8 7.5 16.2 9.4 15.2 11.4C12.3 11.8 10 14.3 10 17.3C8 18.7 7 21.1 7 23.8C7 26.7 8.4 29.2 10.6 30.6C10.5 33.8 12.8 36.7 16 37.3C17.2 39.2 19.6 40.5 22.5 40.5V7.5Z"
          stroke={frameColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Neural Circuit Traces */}
        <path
          d="M22.5 15.5H17.5L15.2 13.8"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.5 24H13.5"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M22.5 32.5H17.5L15.2 34.2"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14.2" cy="13.2" r="1.8" fill={accentColor} />
        <circle cx="12.2" cy="24" r="1.8" fill={accentColor} />
        <circle cx="14.2" cy="34.8" r="1.8" fill={accentColor} />

        {/* Right Hemisphere: Meridian Globe */}
        <path
          d="M25.5 7.5C34.6 7.5 41 14.9 41 24C41 33.1 34.6 40.5 25.5 40.5V7.5Z"
          stroke={frameColor}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 7.5C31.2 11.4 33.5 17.3 33.5 24C33.5 30.7 31.2 36.6 25.5 40.5"
          stroke={accentColor}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M25.5 16H38.6"
          stroke={frameColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M25.5 24H40.8"
          stroke={accentColor}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M25.5 32H38.6"
          stroke={frameColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-extrabold text-xl tracking-tight leading-none ${inverted ? "text-white" : "text-foreground"}`}>RKS</span>
        <span className={`font-bold text-[11px] tracking-[0.18em] uppercase leading-none mt-0.5 ${inverted ? "text-blue-300" : "text-primary"}`}>GLOBAL AI</span>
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
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActiveLink = (href: string) => {
    if (href === "/home#products") {
      return location === "/home" && typeof window !== "undefined" && window.location.hash === "#products";
    }
    if (href === "/home") {
      return location === "/home" && (typeof window === "undefined" || window.location.hash !== "#products");
    }
    return location === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm py-2"
          : "bg-white/70 backdrop-blur-sm border-b border-black/5 py-4"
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
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                isActiveLink(link.href)
                  ? "text-primary"
                  : "text-foreground/60 hover:text-foreground"
              }`}
              data-testid={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-3 ml-1">
            <Link href="/contact#inquiry">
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
          className="lg:hidden z-50 text-foreground p-2.5"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="nav-mobile-toggle"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 h-[100dvh] bg-background z-40 flex flex-col items-center justify-start gap-4 overflow-y-auto pt-24 pb-8">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="relative z-10 mb-2">
            <RKSBrandLogo />
          </div>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-11 flex items-center text-2xl font-bold transition-colors relative z-10 ${
                isActiveLink(link.href) ? "text-primary" : "text-foreground hover:text-primary"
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
          <Link href="/contact#inquiry" className="relative z-10" onClick={() => setMobileMenuOpen(false)}>
            <Button
              size="lg"
              className="rounded-lg bg-primary text-primary-foreground font-bold mt-2 cyan-glow"
            >
              Get Started
            </Button>
          </Link>
          <span className="mono-label text-xs text-primary/40 z-10">
            rksglobal.co.in
          </span>
        </div>
      )}
    </header>
  );
}
