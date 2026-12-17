"use client";

import { useState } from "react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useShortcutLabel } from "@/components/ShortcutKey";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shortcut = useShortcutLabel();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-glass)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        {/* Monogram + Name */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-primary"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md border font-mono text-xs font-bold tracking-wider transition-colors group-hover:border-accent"
            style={{
              backgroundColor: "var(--accent-soft)",
              borderColor: "var(--accent-border)",
              color: "var(--accent)",
            }}
          >
            {profile.monogram}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-secondary transition-colors hover:text-primary"
            >
              <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
                {item.index}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs text-secondary transition-colors hover:border-accent hover:text-primary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <Command className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="hidden rounded bg-elevated px-1.5 py-0.5 text-[10px] text-muted md:inline">
              {shortcut}
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex h-8 w-8 items-center justify-center rounded-md border text-secondary transition-colors hover:border-accent hover:text-primary"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-md border text-secondary transition-colors hover:text-primary md:hidden"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-5 py-4 md:hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-secondary transition-colors hover:bg-elevated hover:text-primary"
                >
                  <span className="font-mono text-xs text-accent">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
