"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/DictionaryProvider";
import { useDict } from "@/lib/i18n/DictionaryProvider";
import { localePath } from "@/lib/i18n/types";
import { BrandMark } from "./BrandMark";
import { LocaleSwitcher, SettingsButton, ThemeToggle } from "./Controls";

export function AppHeader() {
  const { locale } = useI18n();
  const dict = useDict();
  const [open, setOpen] = useState(false);

  // Settings lives in the right-hand control cluster, not in the middle nav.
  const links = [
    { href: localePath(locale, "dashboard"), label: dict.nav.dashboard },
    { href: localePath(locale, "dashboard/tools"), label: dict.nav.tools },
    { href: localePath(locale, "dashboard/lessons"), label: dict.nav.lessons },
  ];

  return (
    <header className="sticky top-4 z-40 mx-auto mt-4 w-[calc(100%-1.5rem)] max-w-6xl">
      <div className="flex h-14 items-center justify-between gap-4 rounded-full border border-line bg-surface/85 px-4 shadow-[var(--shadow-standard)] backdrop-blur-xl sm:px-6">
        <Link
          href={localePath(locale)}
          className="flex items-center gap-2.5 text-ink-strong"
          aria-label={dict.common.appName}
        >
          <BrandMark />
          <span className="text-lg font-bold tracking-tight">
            {dict.common.appName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors duration-300 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div data-testid="desktop-controls" className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <LocaleSwitcher />
          <SettingsButton />
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="mt-3 rounded-2xl border border-line bg-surface/90 p-3 shadow-[var(--shadow-standard)] backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
          <div
            data-testid="mobile-controls"
            className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3"
          >
            <ThemeToggle />
            <LocaleSwitcher />
            <SettingsButton />
          </div>
        </div>
      )}
    </header>
  );
}
