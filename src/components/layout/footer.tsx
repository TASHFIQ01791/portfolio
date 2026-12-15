"use client";

import { ArrowUp } from "lucide-react";
import { useLang } from "@/components/providers";
import { personal } from "@/data/personal";
import { useSyncExternalStore } from "react";
import { useState, useEffect } from "react";

export function Footer() {
  const { t, L, lang } = useLang();
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(
      new Date()
        .getFullYear()
        .toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
          useGrouping: false,
        })
    );
  }, [lang]);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#gallery", label: t.footerUi.gallery },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="flex items-center gap-2.5 font-display text-lg font-semibold">
              <span className="brand-mark" aria-hidden>
                TA
              </span>
              {L(personal.name)}
            </p>
            <p className="mt-3 leading-relaxed text-muted">{t.footerUi.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition-colors hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {L(personal.name)}. {t.footerUi.rights}
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">{t.footerUi.built}</span>
          </p>
          <a href="#home" className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-primary">
            <ArrowUp className="size-4" aria-hidden />
            {t.footerUi.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}