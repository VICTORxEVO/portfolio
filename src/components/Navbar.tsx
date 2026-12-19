"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { getPortfolioContent } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useLocale } from "@/components/LocaleProvider";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const { navItems, profile, ui } = getPortfolioContent(locale);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b bg-canvas"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto flex h-14 max-w-[80rem] items-center justify-between px-6 sm:px-10 xl:pl-20 xl:pr-12">
        {/* Name */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-sans text-base font-semibold tracking-tight text-primary transition-colors hover:text-accent sm:text-[17px]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {profile.name}
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap text-xs font-medium text-secondary transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={ui.nav.switchLanguage}
            title={ui.nav.switchLanguage}
            className="flex h-7 items-center gap-1 rounded border px-2 font-mono text-[11px] font-medium text-secondary transition-colors hover:border-accent hover:text-primary"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            <span className={locale === "en" ? "text-primary font-semibold" : "text-muted"}>
              EN
            </span>
            <span className="text-muted">/</span>
            <span className={locale === "fr" ? "text-primary font-semibold" : "text-muted"}>
              FR
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? ui.nav.switchThemeLight : ui.nav.switchThemeDark
            }
            className="flex h-7 w-7 items-center justify-center rounded border text-secondary transition-colors hover:border-accent hover:text-primary"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={ui.nav.toggleMenu}
            aria-expanded={mobileOpen}
            className="flex h-7 w-7 items-center justify-center rounded border text-secondary transition-colors hover:text-primary md:hidden"
            style={{ borderColor: "var(--border-subtle)" }}
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t bg-canvas px-6 py-3 md:hidden"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-2 text-sm text-secondary transition-colors hover:text-primary"
                >
                  <span className="font-mono text-xs text-muted">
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
