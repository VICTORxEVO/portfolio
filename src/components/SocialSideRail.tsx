"use client";

import { useEffect, useRef } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useLocale } from "@/components/LocaleProvider";

export function SocialSideRail() {
  const { locale } = useLocale();
  const { ui } = getPortfolioContent(locale);
  const backToTopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = backToTopRef.current;
    if (!button) return;

    const update = () => {
      button.setAttribute(
        "data-visible",
        window.scrollY > 240 ? "true" : "false"
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <aside
      aria-label="Quick links"
      className="fixed bottom-0 left-5 z-30 hidden flex-col items-center xl:left-7 xl:flex"
    >
      {/* Back to top (reveals after scrolling down) */}
      <button
        ref={backToTopRef}
        type="button"
        data-visible="false"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={ui.nav.backToTop}
        className="group pointer-events-none mb-20 flex translate-y-3 flex-col items-center gap-2.5 font-mono text-sm font-medium tracking-[0.16em] text-accent opacity-0 transition-all duration-300 hover:opacity-80 data-[visible=true]:pointer-events-auto data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100"
      >
        <ArrowUp
          className="h-6 w-6 transition-transform duration-200 group-hover:-translate-y-0.5"
          strokeWidth={2.2}
        />
        <span style={{ writingMode: "vertical-rl" }}>{ui.nav.backToTop}</span>
      </button>

      {/* Stacked monochrome social icons */}
      <ul className="flex flex-col items-center gap-6">
        <li>
          <a
            href="https://github.com/VICTORxEVO"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="block text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/ysbai-jo/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="block text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:text-accent"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
        </li>

        <li>
          <a
            href="mailto:ysbai-jo.pro@outlook.com"
            aria-label="Email"
            className="block text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:text-accent"
          >
            <Mail className="h-7 w-7" strokeWidth={1.9} />
          </a>
        </li>
      </ul>

      {/* Vertical hairline down to bottom edge of viewport */}
      <div
        aria-hidden="true"
        className="mt-7 h-24 w-[2px]"
        style={{ backgroundColor: "var(--border-strong)" }}
      />
    </aside>
  );
}
