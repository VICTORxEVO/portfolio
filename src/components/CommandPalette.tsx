"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Hash,
  Languages,
  Layers3,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { getPortfolioContent, type Project } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useLocale } from "@/components/LocaleProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

interface CommandItem {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  if (!open) return null;

  return (
    <CommandPaletteDialog
      onClose={onClose}
      onSelectProject={onSelectProject}
    />
  );
}

function CommandPaletteDialog({
  onClose,
  onSelectProject,
}: Omit<CommandPaletteProps, "open">) {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const { navItems, profile, projects, ui } = getPortfolioContent(locale);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = navItems.map((item) => ({
      id: `nav-${item.id}`,
      group: "Navigate",
      label: `${ui.commandPalette.jumpTo} ${item.label}`,
      hint: item.index,
      keywords: `${item.label} section navigate aller`,
      onSelect: () => {
        onClose();
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: "Projects",
      label: project.title,
      hint: ui.projects.categoryLabels[project.category],
      keywords: `${project.title} ${project.category} ${project.tech.join(" ")}`,
      onSelect: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Actions",
        label: copied
          ? ui.commandPalette.emailCopied
          : `${ui.commandPalette.copyEmail} (${profile.email})`,
        hint: "Email",
        keywords: "copy email contact mail copier",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "action-toggle-locale",
        group: "Actions",
        label: ui.commandPalette.switchLanguage,
        hint: locale === "en" ? "FR" : "EN",
        keywords: "language locale english french français anglais",
        onSelect: () => {
          toggleLocale();
          onClose();
        },
      },
      {
        id: "action-toggle-theme",
        group: "Actions",
        label:
          theme === "dark"
            ? ui.commandPalette.switchToLight
            : ui.commandPalette.switchToDark,
        hint: "Theme",
        keywords: "theme dark light mode appearance thème sombre clair",
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      ...profile.socials
        .filter((s) => !s.href.startsWith("mailto:"))
        .map((social) => ({
          id: `social-${social.label}`,
          group: "Actions" as const,
          label: `${ui.commandPalette.openSocial} ${social.label}`,
          hint: social.handle,
          keywords: `${social.label} ${social.handle} social profile`,
          onSelect: () => {
            window.open(social.href, "_blank", "noopener,noreferrer");
            onClose();
          },
        })),
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [
    copied,
    locale,
    navItems,
    onClose,
    onSelectProject,
    profile.email,
    profile.socials,
    projects,
    theme,
    toggleLocale,
    toggleTheme,
    ui.commandPalette,
    ui.projects.categoryLabels,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filtered, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close command palette"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
      />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-strong)",
        }}
      >
        {/* Search Input */}
        <div
          className="flex items-center gap-3 border-b px-4 py-3.5"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <Search className="h-4 w-4 shrink-0 text-accent" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={ui.commandPalette.placeholder}
            className="w-full bg-transparent text-sm text-primary placeholder:text-muted focus:outline-none"
          />
          <kbd
            className="rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
            }}
          >
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs text-muted">
              {ui.commandPalette.noResults} &ldquo;{query}&rdquo;
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? "var(--accent-soft)"
                          : "transparent",
                        color: isSelected
                          ? "var(--text-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <span className="flex items-center gap-2.5">
                        {item.group === "Navigate" && (
                          <Hash className="h-3.5 w-3.5 text-accent" />
                        )}
                        {item.group === "Projects" && (
                          <Layers3 className="h-3.5 w-3.5 text-accent" />
                        )}
                        {item.id === "action-copy-email" &&
                          (copied ? (
                            <Check className="h-3.5 w-3.5 text-accent" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-accent" />
                          ))}
                        {item.id === "action-toggle-locale" && (
                          <Languages className="h-3.5 w-3.5 text-accent" />
                        )}
                        {item.id === "action-toggle-theme" &&
                          (theme === "dark" ? (
                            <Sun className="h-3.5 w-3.5 text-accent" />
                          ) : (
                            <Moon className="h-3.5 w-3.5 text-accent" />
                          ))}
                        {item.id.startsWith("social-") && (
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                        )}
                        <span>{item.label}</span>
                      </span>

                      {item.hint && (
                        <span className="font-mono text-[11px] text-muted">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hint */}
        <div
          className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[11px] text-muted"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <span>{ui.commandPalette.footerHint}</span>
          <span>Yassir Sbai Jouilil</span>
        </div>
      </div>
    </div>
  );
}
