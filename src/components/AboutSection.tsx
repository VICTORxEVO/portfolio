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
      className="scroll-mt-20 border-t py-24"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="01"
        eyebrow={ui.about.eyebrow}
        title={ui.about.title}
      />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        {/* Narrative & Principles */}
        <div className="space-y-6 md:col-span-7">
          <div className="space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Borderless Grouped Skills */}
        <div className="space-y-6 md:col-span-5">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="uppercase tracking-widest text-muted">
              {ui.about.stackHeading}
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
                      className="rounded px-2 py-0.5 font-mono text-xs text-primary"
                      style={{ backgroundColor: "var(--bg-surface)" }}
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
