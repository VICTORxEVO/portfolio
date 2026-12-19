"use client";

import { useEffect, useState } from "react";
import { getPortfolioContent, type Project } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LocaleProvider, useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { SocialSideRail } from "@/components/SocialSideRail";
import { BentoHero } from "@/components/BentoHero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { CommandPalette } from "@/components/CommandPalette";

function PortfolioContent() {
  const { locale } = useLocale();
  const { projects, ui } = getPortfolioContent(locale);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [paletteOpen, setPaletteOpen] = useState(false);

  const selectedProject: Project | null = selectedProjectId
    ? (projects.find((p) => p.id === selectedProjectId) ?? null)
    : null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        {ui.skipToContent}
      </a>

      <Navbar />
      <SocialSideRail />

      <main
        id="main-content"
        className="mx-auto max-w-[80rem] px-6 sm:px-10 xl:pl-20 xl:pr-12"
      >
        <BentoHero />
        <AboutSection />
        <ProjectsSection
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <ExperienceTimeline />
        <ContactSection />
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(project) => setSelectedProjectId(project.id)}
      />
    </div>
  );
}

export function PortfolioShell() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <PortfolioContent />
      </LocaleProvider>
    </ThemeProvider>
  );
}
