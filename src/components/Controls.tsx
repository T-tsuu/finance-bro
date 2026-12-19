"use client";

import { Moon, Sun, Languages, Settings } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/DictionaryProvider";
import { localeNames, localePath, locales } from "@/lib/i18n/types";
import { usePreferences } from "./PreferencesProvider";
import { useDict } from "@/lib/i18n/DictionaryProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = usePreferences();
  const dict = useDict();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dict.nav.toggleTheme}
      title={dict.nav.toggleTheme}
      className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-ink"
    >
      {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function SettingsButton() {
  const { locale } = useI18n();
  const dict = useDict();
  return (
    <Link
      href={localePath(locale, "dashboard/settings")}
      aria-label={dict.nav.settings}
      title={dict.nav.settings}
      className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-ink"
    >
      <Settings size={17} />
    </Link>
  );
}

export function LocaleSwitcher() {
  const { locale } = useI18n();
  const dict = useDict();
  const router = useRouter();

  return (
    <label className="relative flex items-center">
      <span className="sr-only">{dict.nav.changeLanguage}</span>
      <Languages
        size={17}
        className="pointer-events-none absolute start-3 text-muted"
      />
      <select
        value={locale}
        aria-label={dict.nav.changeLanguage}
        onChange={(event) => {
          const next = event.target.value;
          const parts = window.location.pathname.split("/").filter(Boolean);
          const rest = parts.slice(1).join("/");
          router.push(localePath(next as (typeof locales)[number], rest));
        }}
        className="h-10 appearance-none rounded-full border border-line bg-surface ps-9 pe-8 text-sm font-medium text-ink outline-none transition-colors duration-300 hover:border-faint"
      >
        {locales.map((code) => (
          <option key={code} value={code}>
            {localeNames[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
