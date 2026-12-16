"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export type Theme = "light" | "dark";

type Preferences = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  glossaryVisible: boolean;
  setGlossaryVisible: (visible: boolean) => void;
  hydrated: boolean;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme, themeHydrated] = useLocalStorage<Theme>(
    "financebro:theme",
    "light",
  );
  const [glossaryVisible, setGlossaryVisible, glossaryHydrated] =
    useLocalStorage<boolean>("financebro:glossary", true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.glossary = String(glossaryVisible);
  }, [glossaryVisible]);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    [setTheme],
  );

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      glossaryVisible,
      setGlossaryVisible,
      hydrated: themeHydrated && glossaryHydrated,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      glossaryVisible,
      setGlossaryVisible,
      themeHydrated,
      glossaryHydrated,
    ],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): Preferences {
  const value = useContext(PreferencesContext);
  if (!value) {
    throw new Error("usePreferences must be used inside <PreferencesProvider>");
  }
  return value;
}
