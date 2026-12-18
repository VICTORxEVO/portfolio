"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  Layers,
  MapPin,
} from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";

export function BentoHero() {
  const { locale } = useLocale();
  const { profile, ui } = getPortfolioContent(locale);
  const [copied, setCopied] = useState(false);
  const [timeString, setTimeString] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat(
          locale === "fr" ? "fr-FR" : "en-GB",
          {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: profile.timezone,
            timeZoneName: "short",
            hour12: false,
          }
        ).format(new Date());
        setTimeString(formatted);
      } catch {
        setTimeString(profile.timezone);
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, [locale, profile.timezone]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Primary Editorial Hero Card */}
        <div className="surface-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-7 sm:p-10 lg:col-span-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: "var(--accent)" }}
          />

          <div className="relative z-10">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-secondary"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: profile.availability.available
                    ? "var(--status-live)"
                    : "var(--text-muted)",
                }}
              />
              <span>{profile.availability.label}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {profile.name}
              <span style={{ color: "var(--accent)" }}>.</span>
            </h1>

            <p className="mt-3 font-mono text-sm uppercase tracking-wider text-accent sm:text-base">
              {profile.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
              {profile.tagline}
            </p>
          </div>

          <div className="relative z-10 mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              <span>{ui.hero.viewProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-accent"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent" />
                  <span>{ui.hero.emailCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-muted" />
                  <span>{ui.hero.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 font-mono text-xs text-secondary transition-colors hover:text-primary"
            >
              <FileText className="h-3.5 w-3.5 text-accent" />
              <span>{ui.hero.resume}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Bento Signal Column */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {/* Location & Time Signal */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.hero.baseAndTime}
              </span>
              <MapPin className="h-4 w-4 text-accent" />
            </div>

            <div className="mt-5">
              <p className="text-base font-semibold text-primary">
                {profile.location}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-secondary">
                <Clock className="h-3.5 w-3.5 text-muted" />
                <span>{timeString}</span>
              </div>
            </div>
          </div>

          {/* Current Craft / Focus Signal */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {ui.hero.currentFocus}
              </span>
              <Layers className="h-4 w-4 text-accent" />
            </div>

            <div className="mt-4">
              <p className="text-sm leading-relaxed text-primary">
                {profile.currentFocus}
              </p>
              <div
                className="mt-4 flex items-center justify-between border-t pt-3 font-mono text-xs"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <span className="text-muted">{ui.hero.curriculum}</span>
                <span className="font-semibold text-accent">
                  {profile.yearsOfCraft}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
