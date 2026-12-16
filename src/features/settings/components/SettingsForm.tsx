"use client";

import { Moon, RotateCcw, Sun } from "lucide-react";
import { Card } from "@/components/Card";
import { LocaleSwitcher } from "@/components/Controls";
import { usePreferences, type Theme } from "@/components/PreferencesProvider";
import { useDict } from "@/lib/i18n/DictionaryProvider";

export function SettingsForm() {
  const { theme, setTheme, glossaryVisible, setGlossaryVisible } = usePreferences();
  const dict = useDict();

  function reset() {
    setTheme("light");
    setGlossaryVisible(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <h1 className="font-display text-4xl text-ink-strong sm:text-5xl">
          {dict.settings.title}
        </h1>
        <p className="mt-5 text-lg text-muted">{dict.settings.subtitle}</p>
      </div>

      <div className="flex flex-col gap-5">
        <Card className="p-6 sm:p-8">
          <h2 className="mb-6 text-lg font-semibold text-ink">
            {dict.settings.appearance}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-ink">{dict.settings.theme}</p>
              <p className="mt-1 text-xs text-muted">{dict.settings.themeDescription}</p>
              <div className="mt-4 flex gap-3" role="group" aria-label={dict.settings.theme}>
                {(["light", "dark"] as Theme[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    aria-pressed={theme === option}
                    className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-all duration-300 ${
                      theme === option
                        ? "border-ink-strong bg-ink-strong text-surface"
                        : "border-line bg-surface text-muted hover:text-ink"
                    }`}
                  >
                    {option === "light" ? <Sun size={16} /> : <Moon size={16} />}
                    {option === "light" ? dict.common.light : dict.common.dark}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{dict.settings.language}</p>
              <p className="mt-1 text-xs text-muted">
                {dict.settings.languageDescription}
              </p>
              <div className="mt-4">
                <LocaleSwitcher />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-lg">
              <h2 className="text-lg font-semibold text-ink">
                {dict.settings.glossaryWidget}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {dict.settings.glossaryDescription}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={glossaryVisible}
              aria-label={dict.settings.glossaryWidget}
              onClick={() => setGlossaryVisible(!glossaryVisible)}
              className={`relative h-8 w-14 shrink-0 rounded-full border transition-colors duration-300 ${
                glossaryVisible ? "border-ink-strong bg-ink-strong" : "border-line bg-surface-muted"
              }`}
            >
              <span
                className={`absolute top-1 size-5 rounded-full bg-surface transition-all duration-300 ${
                  glossaryVisible ? "start-7" : "start-1"
                }`}
              />
            </button>
          </div>
        </Card>

        <Card className="p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-ink">
            {dict.settings.reduceMotion}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {dict.settings.reduceMotionDescription}
          </p>
          <p className="mt-6 text-xs text-faint">{dict.settings.storageNote}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <RotateCcw size={15} /> {dict.settings.reset}
          </button>
        </Card>
      </div>
    </div>
  );
}
