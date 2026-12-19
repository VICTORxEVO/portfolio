"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";

export function BentoHero() {
  const { locale } = useLocale();
  const { profile, ui } = getPortfolioContent(locale);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="pt-20 pb-24 sm:pt-28 sm:pb-28"
    >
      {/* Subtle Availability Line */}
      <div className="mb-6 flex items-center gap-2.5 font-mono text-xs text-secondary">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{
            backgroundColor: profile.availability.available
              ? "var(--status-live)"
              : "var(--text-muted)",
          }}
        />
        <span>{profile.availability.label}</span>
      </div>

      {/* Name & Punchy Intro Line */}
      <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
        {profile.name}
      </h1>

      <p className="mt-3 font-mono text-sm text-accent sm:text-base">
        {profile.role}
      </p>

      {/* Short Bio */}
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
        {profile.tagline}
      </p>

      {/* Location Metadata */}
      <p className="mt-5 font-mono text-xs text-muted">
        {profile.location}
      </p>

      {/* Clean Actions */}
      <div className="mt-9 flex flex-wrap items-center gap-5">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
          }}
        >
          <span>{ui.hero.getInTouch}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-accent"
          style={{ textDecorationColor: "var(--border-strong)" }}
        >
          <span>{ui.hero.viewProjects}</span>
        </a>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-primary"
        >
          <span>{ui.hero.resume}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
