"use client";

import { Moon, Sun } from "lucide-react";
import { useLang, useTheme } from "@/components/providers";
import { cn } from "@/lib/cn";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.actions.switchToLight : t.actions.switchToDark}
      className="icon-btn relative"
    >
      <Sun
        aria-hidden
        className={cn(
          "absolute size-[18px] transition duration-300",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0",
        )}
      />
      <Moon
        aria-hidden
        className={cn(
          "absolute size-[18px] transition duration-300",
          isDark ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      />
    </button>
  );
}

export function LangToggle() {
  const { lang, setLang, t } = useLang();
  const options = [
    { value: "bn", label: "বাং", name: "বাংলা" },
    { value: "en", label: "EN", name: "English" },
  ] as const;

  return (
    <div role="group" aria-label={t.actions.switchLanguage} className="lang-switch">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          aria-label={o.name}
          onClick={() => setLang(o.value)}
          data-active={lang === o.value}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}