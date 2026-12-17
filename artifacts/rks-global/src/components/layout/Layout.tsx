import React, { useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    let frame = 0;
    const scrollToDestination = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = window.location.hash.slice(1);
        const element = target ? document.getElementById(target) : null;
        if (element) {
          element.scrollIntoView({ block: "start" });
        } else {
          window.scrollTo({ top: 0 });
        }
      });
    };
    scrollToDestination();
    const events = ["hashchange", "pushState", "replaceState"];
    events.forEach((event) => window.addEventListener(event, scrollToDestination));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((event) => window.removeEventListener(event, scrollToDestination));
    };
  }, [location]);
  return null;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/30 overflow-x-clip">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
