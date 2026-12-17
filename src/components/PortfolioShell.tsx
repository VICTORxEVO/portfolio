"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AmbientGlow } from "@/components/AmbientGlow";
import { Navbar } from "@/components/Navbar";
import { ScrollIndexRail } from "@/components/ScrollIndexRail";
import { BentoHero } from "@/components/BentoHero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { CommandPalette } from "@/components/CommandPalette";

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        // Only one overlay at a time: the palette replaces an open project drawer.
        setSelectedProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="bg-editorial-grid relative min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to content
        </a>

        <AmbientGlow />
        <Navbar
          onOpenCommandPalette={() => {
            setSelectedProject(null);
            setPaletteOpen(true);
          }}
        />
        <ScrollIndexRail />

        <main
          id="main-content"
          className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8"
        >
          <BentoHero />
          <AboutSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ExperienceTimeline />
          <ContactSection />
        </main>

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </ThemeProvider>
  );
}
