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
      className="scroll-mt-24 border-t py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="03"
        eyebrow={ui.education.eyebrow}
        title={ui.education.title}
        description={ui.education.description}
      />

      <div className="relative pl-6 sm:pl-8">
        {/* Vertical Hairline Track */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-[1px]"
          style={{ backgroundColor: "var(--border-strong)" }}
        />

        <ol className="space-y-8">
          {experience.map((item) => (
            <li key={item.id} className="relative">
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-8"
                style={{
                  backgroundColor: item.current
                    ? "var(--accent)"
                    : "var(--bg-canvas)",
                  borderColor: item.current
                    ? "var(--accent)"
                    : "var(--border-strong)",
                  boxShadow: item.current
                    ? "0 0 0 4px var(--accent-soft)"
                    : "none",
                }}
              />

              <div className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-primary">
                      {item.role}
                      <span className="text-muted"> · </span>
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                        >
                          <span>{item.company}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-accent">{item.company}</span>
                      )}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-muted">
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
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px] text-secondary"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
