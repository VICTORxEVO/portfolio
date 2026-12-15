"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "lucide-react";
import { profile, type SocialLink } from "@/data/portfolio";
import { SectionHeader } from "@/components/SectionHeader";

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  switch (icon) {
    case "github":
      return <Github className="h-4 w-4" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "twitter":
      return <Twitter className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" />;
  }
}

export function ContactSection() {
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
      aria-label="Contact"
      className="scroll-mt-24 border-t py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="04"
        eyebrow="Contact"
        title="Let's build something together"
        description="Whether you're hiring for an engineering team, planning a product, or just want to connect, my inbox is open."
      />

      <div className="surface-card rounded-2xl p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block text-2xl font-bold tracking-tight text-primary transition-colors hover:text-accent sm:text-3xl"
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
                color: "#0b0b0d",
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
          className="mt-8 grid grid-cols-1 gap-3 border-t pt-7 sm:grid-cols-2 lg:grid-cols-4"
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
          © {new Date().getFullYear()} {profile.name}. Crafted with Next.js &amp;
          TypeScript.
        </p>
        <p className="flex items-center gap-2">
          <span>Quick navigation:</span>
          <kbd
            className="rounded border px-1.5 py-0.5 text-[11px] text-secondary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            ⌘K
          </kbd>
        </p>
      </footer>
    </section>
  );
}
