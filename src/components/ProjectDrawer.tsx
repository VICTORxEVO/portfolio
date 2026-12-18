"use client";

import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, FolderGit2, X } from "lucide-react";
import { getPortfolioContent, type Project } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { locale } = useLocale();
  const { ui } = getPortfolioContent(locale);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={ui.drawer.close}
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <div
        className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l p-6 shadow-2xl sm:p-8"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-strong)",
        }}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span
              className="rounded-md border px-2 py-0.5 uppercase"
              style={{
                backgroundColor: "var(--accent-soft)",
                borderColor: "var(--accent-border)",
                color: "var(--accent)",
              }}
            >
              {ui.projects.categoryLabels[project.category]}
            </span>
            <span className="text-muted">{project.year}</span>
            <span className="text-muted">·</span>
            <span className="text-secondary">{project.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={ui.drawer.close}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-secondary transition-colors hover:border-accent hover:text-primary"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Heading */}
        <h3
          id="drawer-project-title"
          className="mt-5 text-2xl font-bold tracking-tight text-primary sm:text-3xl"
        >
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          {project.tagline}
        </p>

        {/* Metrics */}
        <div
          className="mt-6 grid grid-cols-3 gap-3 rounded-xl border p-4"
          style={{
            backgroundColor: "var(--bg-canvas)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-sm font-bold text-accent">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs text-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="mt-7 space-y-6 text-sm leading-relaxed text-secondary">
          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
              {ui.drawer.overview}
            </h4>
            <p>{project.description}</p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
              {ui.drawer.architecture}
            </h4>
            <p>{project.architecture}</p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
              {ui.drawer.highlights}
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">
              {ui.drawer.stack}
            </h4>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border px-2.5 py-1 font-mono text-xs text-primary"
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
        </div>

        {/* Footer Links */}
        <div
          className="mt-auto flex flex-wrap items-center gap-3 border-t pt-6"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
              }}
            >
              <span>{ui.drawer.visitLive}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:border-accent"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <FolderGit2 className="h-4 w-4 text-accent" />
              <span>{ui.drawer.viewSource}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
