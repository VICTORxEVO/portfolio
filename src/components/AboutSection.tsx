"use client";

import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";
import { SectionHeader } from "@/components/SectionHeader";

export function AboutSection() {
  const { locale } = useLocale();
  const { profile, skillGroups, ui } = getPortfolioContent(locale);

  return (
    <section
      id="about"
      aria-label={ui.about.eyebrow}
      className="scroll-mt-24 border-t py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="01"
        eyebrow={ui.about.eyebrow}
        title={ui.about.title}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Narrative & Principles */}
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-4 text-base leading-relaxed text-secondary">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {profile.principles.map((principle) => (
              <div
                key={principle.title}
                className="surface-card rounded-xl p-4"
              >
                <h3 className="text-sm font-semibold text-primary">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Grouped Skills Matrix */}
        <div className="surface-card rounded-2xl p-6 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              {ui.about.stackHeading}
            </span>
            <span className="font-mono text-[11px] text-accent">
              {ui.about.stackBadge}
            </span>
          </div>

          <div className="space-y-5">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border px-2.5 py-1 font-mono text-xs text-primary"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
