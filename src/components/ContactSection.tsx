"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile, type SocialLink } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { useShortcutLabel } from "@/components/ShortcutKey";

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  switch (icon) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "mail":
      return <Mail className="h-4 w-4" />;
  }
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const shortcut = useShortcutLabel();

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
      aria-label="Contact"
      className="scroll-mt-24 border-t py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="04"
        eyebrow="Contact"
        title="Let's build something together"
        description="Hiring a Full-Stack or Backend intern for 4 to 6 months, or just want to connect? My inbox is open."
      />

      <div className="surface-card rounded-2xl p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block text-lg font-bold tracking-tight text-primary transition-colors [overflow-wrap:anywhere] hover:text-accent sm:text-3xl"
            >
              {profile.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-accent"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <span>Open Mail App</span>
              <ArrowUpRight className="h-4 w-4 text-accent" />
            </a>
          </div>
        </div>

        <div
          className="mt-8 grid grid-cols-1 gap-3 border-t pt-7 sm:grid-cols-3"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
              className="group flex items-center justify-between rounded-xl border px-4 py-3 transition-colors hover:border-accent"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-muted transition-colors group-hover:text-accent">
                  <SocialIcon icon={social.icon} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-primary">
                    {social.label}
                  </p>
                  <p className="font-mono text-[11px] text-muted">
                    {social.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          ))}
        </div>
      </div>

      {/* Footer Colophon */}
      <footer
        className="mt-16 flex flex-col items-start justify-between gap-3 border-t pt-8 font-mono text-xs text-muted sm:flex-row sm:items-center"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <p>
          © 2026 {profile.name}. Crafted with Next.js &amp; TypeScript.
        </p>
        <p className="hidden items-center gap-2 md:flex">
          <span>Quick navigation:</span>
          <kbd
            className="rounded border px-1.5 py-0.5 text-[11px] text-secondary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {shortcut}
          </kbd>
        </p>
      </footer>
    </section>
  );
}
