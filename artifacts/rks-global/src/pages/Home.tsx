import React from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { VisionMission } from "@/components/sections/VisionMission";
import { Services } from "@/components/sections/Services";
import { Transformation } from "@/components/sections/Transformation";
import { About } from "@/components/sections/About";
import { Values } from "@/components/sections/Values";
import { Team } from "@/components/sections/Team";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <VisionMission />
        <Services />
        <Transformation />
        <About />
        <Values />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
