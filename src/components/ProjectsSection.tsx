"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  getPortfolioContent,
  projectTimelineOrder,
  type Project,
} from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";
import { SectionHeader } from "@/components/SectionHeader";

// Gentle wave across the 156px path column (~±22px horizontal bend)
const WAVE = [0.5, 0.36, 0.64, 0.38, 0.62];

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { locale } = useLocale();
  const { projects, ui } = getPortfolioContent(locale);
  const ordered = [...projects].sort(
    (a, b) =>
      projectTimelineOrder.indexOf(a.id) - projectTimelineOrder.indexOf(b.id)
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mobileDotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const panel = panelRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!panel || !svg || !path) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let totalLen = 0;
    let samples: { y: number; frac: number }[] = [];
    let dotThresholds: number[] = [];
    let mobileRange = { startY: 0, endY: 1 };
    let isDesktop = true;
    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = 0;
    let initialized = false;

    const interpolateFrac = (targetY: number) => {
      if (samples.length < 2) return 0;
      if (targetY <= samples[0].y) return 0;
      const lastSample = samples[samples.length - 1];
      if (targetY >= lastSample.y) return 1;
      for (let k = 0; k < samples.length - 1; k++) {
        const a = samples[k];
        const b = samples[k + 1];
        if (targetY >= a.y && targetY <= b.y) {
          const span = b.y - a.y;
          const t = span > 0 ? (targetY - a.y) / span : 0;
          return a.frac + (b.frac - a.frac) * t;
        }
      }
      return 1;
    };

    const measureAndBuildPath = () => {
      const box = panel.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(h));
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

      const pts = dotRefs.current
        .filter((el): el is HTMLSpanElement => !!el && el.offsetParent !== null)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - box.left,
            y: r.top + r.height / 2 - box.top,
          };
        });

      if (pts.length >= 2) {
        isDesktop = true;
        const first = pts[0];
        const second = pts[1];
        const last = pts[pts.length - 1];
        const prev = pts[pts.length - 2];

        const ys = Math.max(12, first.y - 76);
        const xs = first.x + (first.x - second.x) * 0.55;
        const ye = Math.min(h - 12, last.y + 76);
        const xe = last.x + (last.x - prev.x) * 0.55;

        let d = `M ${xs} ${ys} C ${xs} ${(ys + first.y) / 2}, ${first.x} ${(ys + first.y) / 2}, ${first.x} ${first.y}`;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const my = (a.y + b.y) / 2;
          d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
        }
        d += ` C ${last.x} ${(last.y + ye) / 2}, ${xe} ${(last.y + ye) / 2}, ${xe} ${ye}`;
        path.setAttribute("d", d);

        totalLen = path.getTotalLength();
        const N = 64;
        samples = Array.from({ length: N + 1 }, (_, k) => {
          const frac = k / N;
          const pt = path.getPointAtLength(frac * totalLen);
          return { y: pt.y, frac };
        });

        dotThresholds = pts.map((pt) => interpolateFrac(pt.y));
      } else {
        isDesktop = false;
        totalLen = 0;
        samples = [];
        path.setAttribute("d", "");

        const mPts = mobileDotRefs.current
          .filter((el): el is HTMLSpanElement => !!el && el.offsetParent !== null)
          .map((el) => {
            const r = el.getBoundingClientRect();
            return r.top + r.height / 2 - box.top;
          });

        const startY = Math.max(0, (mPts[0] ?? 40) - 24);
        const endY = Math.min(h, (mPts[mPts.length - 1] ?? h - 40) + 24);
        mobileRange = { startY, endY };
        const span = Math.max(1, endY - startY);
        dotThresholds = mPts.map((y) =>
          Math.min(1, Math.max(0, (y - startY) / span))
        );
      }
    };

    const computeTargetProgress = () => {
      if (reducedMotion) return 1;
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8
      ) {
        return 1;
      }

      const box = panel.getBoundingClientRect();
      const cursorY = window.innerHeight * 0.74 - box.top;

      if (isDesktop && samples.length > 1) {
        return interpolateFrac(cursorY);
      }

      const span = Math.max(1, mobileRange.endY - mobileRange.startY);
      return Math.min(1, Math.max(0, (cursorY - mobileRange.startY) / span));
    };

    const applyProgress = (p: number) => {
      if (isDesktop && totalLen > 0) {
        path.style.strokeDasharray = String(totalLen);
        path.style.strokeDashoffset = String(totalLen * (1 - p));
        path.style.opacity = p <= 0.002 ? "0" : "1";
      }

      if (mobileLineRef.current) {
        mobileLineRef.current.style.transform = `scaleY(${p})`;
        mobileLineRef.current.style.opacity = p <= 0.002 ? "0" : "1";
      }

      for (let i = 0; i < rowRefs.current.length; i++) {
        const row = rowRefs.current[i];
        if (!row) continue;
        const thresh = dotThresholds[i] ?? 0;
        const wasActive = row.getAttribute("data-active") === "true";
        let nextActive = wasActive;
        if (reducedMotion || p >= thresh - 0.012) {
          nextActive = true;
        } else if (p < thresh - 0.045) {
          nextActive = false;
        }
        if (nextActive !== wasActive) {
          row.setAttribute("data-active", nextActive ? "true" : "false");
        }
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.001 || reducedMotion) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = 0;
        return;
      }
      currentProgress += diff * 0.24;
      applyProgress(currentProgress);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetProgress = computeTargetProgress();
      if (!initialized) {
        initialized = true;
        currentProgress = targetProgress;
        applyProgress(currentProgress);
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const refreshAll = () => {
      measureAndBuildPath();
      targetProgress = computeTargetProgress();
      if (!initialized) {
        initialized = true;
        currentProgress = targetProgress;
      }
      applyProgress(currentProgress);
      if (Math.abs(targetProgress - currentProgress) >= 0.001 && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(refreshAll);
    ro.observe(panel);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refreshAll);
    document.fonts?.ready.then(refreshAll).catch(() => {});

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refreshAll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [locale, ordered.length]);

  return (
    <section
      id="projects"
      aria-label={ui.projects.eyebrow}
      className="scroll-mt-20 border-t py-24"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <SectionHeader
        index="02"
        eyebrow={ui.projects.eyebrow}
        title={ui.projects.title}
        description={ui.projects.description}
      />

      <div
        ref={panelRef}
        className="projects-paper relative overflow-hidden rounded-2xl border px-5 py-16 sm:px-9 md:px-14 md:py-24"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {/* Desktop curve */}
        <svg
          ref={svgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{ overflow: "visible" }}
        >
          <path
            ref={pathRef}
            fill="none"
            stroke="var(--paper-ink)"
            strokeWidth={3}
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10">
          {/* Mobile straight line: centered inside the 32px dot column (14.5 + 1.5 = 16px) */}
          <div
            ref={mobileLineRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -bottom-6 left-[14.5px] w-[3px] origin-top md:hidden"
            style={{ backgroundColor: "var(--paper-ink)" }}
          />

          <ol className="space-y-16 md:space-y-24">
            {ordered.map((project, i) => {
              const title = project.timelineTitle ?? project.title;
              const summary = project.timelineSummary ?? project.summary;
              const tags = project.timelineTech ?? project.tech;

              return (
                <li
                  key={project.id}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  data-active="true"
                  className="project-timeline-row grid grid-cols-[32px_minmax(0,1fr)] gap-x-4 md:min-h-[140px] md:grid-cols-[minmax(0,0.95fr)_156px_minmax(0,1.15fr)] md:items-center md:gap-x-8"
                >
                  {/* Mobile dot */}
                  <div className="col-start-1 row-start-1 flex justify-center pt-2 md:hidden">
                    <span
                      ref={(el) => {
                        mobileDotRefs.current[i] = el;
                      }}
                      className="h-4 w-4"
                    >
                      <span
                        className="project-timeline-dot block h-full w-full rounded-full"
                        style={{ backgroundColor: "var(--paper-ink)" }}
                      />
                    </span>
                  </div>

                  {/* Title (left of dot on desktop) */}
                  <div className="project-timeline-title col-start-2 row-start-1 md:col-start-1 md:text-right">
                    <h3
                      className="text-2xl font-semibold leading-tight tracking-tight md:text-[1.75rem] lg:text-[2rem]"
                      style={{ color: "var(--paper-title)" }}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-opacity hover:opacity-80 md:text-right"
                      >
                        {title}
                      </button>
                    </h3>
                  </div>

                  {/* Desktop dot cell */}
                  <div className="relative col-start-2 row-start-1 hidden self-stretch md:block">
                    <span
                      ref={(el) => {
                        dotRefs.current[i] = el;
                      }}
                      className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `${WAVE[i % WAVE.length] * 100}%`,
                      }}
                    >
                      <span
                        className="project-timeline-dot block h-full w-full rounded-full"
                        style={{ backgroundColor: "var(--paper-ink)" }}
                      />
                    </span>
                  </div>

                  {/* Content (right of dot) */}
                  <div className="project-timeline-body col-start-2 row-start-2 mt-2.5 md:col-start-3 md:row-start-1 md:mt-0">
                    <p
                      className="text-[15px] leading-relaxed md:text-base"
                      style={{ color: "var(--paper-text)" }}
                    >
                      {summary}
                    </p>

                    <ul className="mt-3.5 flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <li
                          key={t}
                          className="rounded px-2 py-0.5 font-mono text-xs"
                          style={{
                            backgroundColor: "var(--paper-tag-bg)",
                            color: "var(--paper-muted)",
                          }}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex items-center gap-5 font-mono text-[13px] md:text-sm">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="underline decoration-1 underline-offset-4 transition-opacity hover:opacity-80"
                        style={{ color: "var(--paper-ink)" }}
                      >
                        {ui.projects.caseStudy}
                      </button>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} source code`}
                          className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                          style={{ color: "var(--paper-muted)" }}
                        >
                          GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live site`}
                          className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                          style={{ color: "var(--paper-muted)" }}
                        >
                          {ui.projects.live}{" "}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
