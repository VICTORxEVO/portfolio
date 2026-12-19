"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";
import { SectionHeader } from "@/components/SectionHeader";

export function ContactSection() {
  const { locale } = useLocale();
  const { profile, ui } = getPortfolioContent(locale);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-label={ui.contact.eyebrow}
      className="scroll-mt-20 border-t pt-24 pb-16"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="04"
        eyebrow={ui.contact.eyebrow}
        title={ui.contact.title}
        description={ui.contact.description}
      />

      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              {ui.contact.directEmail}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1.5 block text-xl font-semibold tracking-tight text-primary transition-colors hover:text-accent sm:text-2xl"
            >
              {profile.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{ui.contact.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{ui.contact.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 font-mono text-xs text-primary transition-colors hover:border-accent"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <span>{ui.contact.openMail}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
            </a>
          </div>
        </div>

        {/* Clean Inline Social Links */}
        <div
          className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t pt-6 font-mono text-xs"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="group inline-flex items-center gap-1.5 text-secondary transition-colors hover:text-primary"
            >
              <span className="font-medium text-primary transition-colors group-hover:text-accent">
                {social.label}
              </span>
              <span className="text-muted">({social.handle})</span>
              <ArrowUpRight className="h-3 w-3 text-muted transition-colors group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-24 pt-8 pb-4 text-center">
        <p className="font-mono text-xs tracking-[0.14em] text-muted">
          {ui.contact.copyright}
        </p>
      </footer>
    </section>
  );
}
