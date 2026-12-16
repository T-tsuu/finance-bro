"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/DictionaryProvider";
import { useDict } from "@/lib/i18n/DictionaryProvider";
import { localePath } from "@/lib/i18n/types";
import { ThemeToggle, LocaleSwitcher } from "./Controls";

export function AppHeader({ glossarySlot }: { glossarySlot?: ReactNode }) {
  const { locale } = useI18n();
  const dict = useDict();
  const [open, setOpen] = useState(false);

  const links = [
    { href: localePath(locale, "dashboard"), label: dict.nav.dashboard },
    { href: localePath(locale, "dashboard/tools"), label: dict.nav.tools },
    { href: localePath(locale, "dashboard/lessons"), label: dict.nav.lessons },
    { href: localePath(locale, "dashboard/settings"), label: dict.nav.settings },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href={localePath(locale)}
          className="flex items-center gap-2.5"
          aria-label={dict.common.appName}
        >
          <span className="grid size-8 place-items-center rounded-xl bg-ink-strong text-sm font-bold text-surface">
            F
          </span>
          <span className="text-lg font-bold tracking-tight text-ink-strong">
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

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted lg:flex">
            <span className="size-1.5 rounded-full bg-[#3ba55d]" />
            {dict.nav.allSystems}
          </span>
          {glossarySlot}
          <ThemeToggle />
          <LocaleSwitcher />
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
      </div>

      {open && (
        <nav className="border-t border-line bg-surface px-5 py-4 md:hidden" aria-label="Mobile">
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
      )}
    </header>
  );
}
