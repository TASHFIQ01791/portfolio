"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ui, type UI } from "@/data/translations";
import type { Lang, Localized } from "@/lib/i18n";
import { createPreferenceStore } from "@/lib/preference-store";

type Theme = "dark" | "light";

// Default: dark theme, English.
// (The inline script in layout.tsx applies the saved theme before first paint.)
const themeStore = createPreferenceStore<Theme>({
  key: "theme",
  values: ["dark", "light"],
  fallback: "dark",
  apply: (v) => {
    document.documentElement.dataset.theme = v;
  },
});

const langStore = createPreferenceStore<Lang>({
  key: "lang",
  values: ["en", "bn"],
  fallback: "en",
  apply: (v) => {
    document.documentElement.lang = v;
  },
});

interface ThemeValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}
interface LangValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** UI dictionary for the active language */
  t: UI;
  /** Pick the active-language value of any Localized<T> content */
  L: <T>(value: Localized<T>) => T;
}

const ThemeContext = createContext<ThemeValue | null>(null);
const LangContext = createContext<LangValue | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getSnapshot,
    themeStore.getServerSnapshot,
  );
  const lang = useSyncExternalStore(
    langStore.subscribe,
    langStore.getSnapshot,
    langStore.getServerSnapshot,
  );

  const L = useCallback(<T,>(value: Localized<T>) => value[lang], [lang]);

  const themeValue = useMemo<ThemeValue>(
    () => ({
      theme,
      setTheme: themeStore.set,
      toggleTheme: () => themeStore.set(theme === "dark" ? "light" : "dark"),
    }),
    [theme],
  );
  const langValue = useMemo<LangValue>(
    () => ({ lang, setLang: langStore.set, t: ui[lang], L }),
    [lang, L],
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <LangContext.Provider value={langValue}>{children}</LangContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <Providers>");
  return ctx;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <Providers>");
  return ctx;
}