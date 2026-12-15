"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/portfolio";

export function ScrollIndexRail() {
  const [activeId, setActiveId] = useState<string>("about");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0) {
        setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Section index"
      className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-5 xl:flex"
    >
      <div
        className="relative h-28 w-[2px] overflow-hidden rounded-full"
        style={{ backgroundColor: "var(--border-subtle)" }}
      >
        <div
          className="w-full rounded-full transition-all duration-150"
          style={{
            height: `${Math.max(12, progress * 100)}%`,
            backgroundColor: "var(--accent)",
          }}
        />
      </div>

      <ul className="flex flex-col gap-3">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest transition-colors"
                style={{
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                }}
              >
                <span
                  className="inline-block h-[1px] transition-all duration-200"
                  style={{
                    width: isActive ? "20px" : "10px",
                    backgroundColor: isActive
                      ? "var(--accent)"
                      : "var(--border-strong)",
                  }}
                />
                <span className="transition-colors group-hover:text-primary">
                  {item.index}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
