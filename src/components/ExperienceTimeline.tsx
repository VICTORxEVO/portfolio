"use client";

import { ArrowUpRight } from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";
import { SectionHeader } from "@/components/SectionHeader";

export function ExperienceTimeline() {
  const { locale } = useLocale();
  const { experience, ui } = getPortfolioContent(locale);

  return (
    <section
      id="experience"
      aria-label={ui.education.eyebrow}
      className="scroll-mt-20 border-t py-24"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="03"
        eyebrow={ui.education.eyebrow}
        title={ui.education.title}
        description={ui.education.description}
      />

      <div className="relative pl-6">
        {/* Minimal 1px Vertical Timeline Track */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[5px] w-[1px]"
          style={{ backgroundColor: "var(--border-strong)" }}
        />

        <ol className="space-y-12">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              {/* Simple Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-1.5 h-2.5 w-2.5 rounded-full border"
                style={{
                  backgroundColor: item.current
                    ? "var(--text-primary)"
                    : "var(--bg-canvas)",
                  borderColor: item.current
                    ? "var(--text-primary)"
                    : "var(--border-strong)",
                }}
              />

              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-base font-semibold tracking-tight text-primary sm:text-lg">
                  {item.role}
                  <span className="text-muted"> · </span>
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary transition-colors hover:text-accent"
                    >
                      <span>{item.company}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-primary">{item.company}</span>
                  )}
                </h3>

                <div className="flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs text-muted">
                  <span>{item.period}</span>
                  <span>·</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-secondary">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--text-muted)" }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded px-2 py-0.5 font-mono text-[11px] text-secondary"
                    style={{ backgroundColor: "var(--bg-surface)" }}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
