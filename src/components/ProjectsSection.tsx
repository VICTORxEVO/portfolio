"use client";

import { useState } from "react";
import { ArrowUpRight, FolderGit2, Layers3 } from "lucide-react";
import {
  getPortfolioContent,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";
import { SectionHeader } from "@/components/SectionHeader";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { locale } = useLocale();
  const { projects, ui } = getPortfolioContent(locale);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-label={ui.projects.eyebrow}
      className="scroll-mt-24 border-t py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          index="02"
          eyebrow={ui.projects.eyebrow}
          title={ui.projects.title}
          description={ui.projects.description}
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex shrink-0 flex-wrap gap-1.5 rounded-xl border p-1"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className="whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-xs transition-colors"
                style={{
                  backgroundColor: isActive
                    ? "var(--accent-soft)"
                    : "transparent",
                  color: isActive ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {ui.projects.categoryLabels[category]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="surface-card surface-card-interactive group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            <div>
              {/* Top Meta Row */}
              <div className="mb-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span
                    className="rounded-md border px-2 py-0.5"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    {ui.projects.categoryLabels[project.category]}
                  </span>
                  <span className="text-muted">{project.year}</span>
                </div>

                <span className="font-mono text-[11px] text-muted">
                  {project.status}
                </span>
              </div>

              {/* Title + Summary */}
              <h3 className="text-xl font-semibold tracking-tight text-primary transition-colors group-hover:text-accent">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left focus-visible:outline-none"
                >
                  {project.title}
                </button>
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                {project.summary}
              </p>

              {/* Key Metrics Strip */}
              <div
                className="mt-5 grid grid-cols-3 gap-2 rounded-xl border p-3"
                style={{
                  backgroundColor: "var(--bg-canvas)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-xs font-semibold text-primary">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Tech + Actions */}
            <div className="mt-6">
              <ul className="flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border px-2 py-0.5 font-mono text-[11px] text-secondary"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-elevated)",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div
                className="mt-5 flex items-center justify-between border-t pt-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent transition-opacity hover:opacity-80"
                >
                  <Layers3 className="h-3.5 w-3.5" />
                  <span>{ui.projects.caseStudy}</span>
                </button>

                <div className="flex items-center gap-3">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} source code`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-primary"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>{ui.projects.code}</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live site`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-secondary transition-colors hover:text-primary"
                    >
                      <span>{ui.projects.live}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
