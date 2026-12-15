"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useLang } from "@/components/providers";
import { LangToggle, ThemeToggle } from "@/components/ui/toggles";
import { navIds } from "@/data/navigation";
import { personal } from "@/data/personal";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/cn";

export function Navbar() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const active = useScrollSpy(navIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Thin progress line at the top that fills as you scroll the page.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-bg/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <motion.div
        aria-hidden
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-linear-to-r from-primary to-accent"
      />

      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3"
      >
        {t.actions.skipToContent}
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a href="#home" className="flex items-center gap-3" aria-label={L(personal.name)}>
          <span className="brand-mark" aria-hidden>
            TA
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight sm:inline xl:hidden">
            {L(personal.name)}
          </span>
        </a>

        <ul className="hidden items-center xl:flex">
          {navIds.map((id) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative flex h-16 items-center px-3 text-sm font-medium transition-colors",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {t.nav[id]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LangToggle />
          <ThemeToggle />
          <a
            href={personal.cvUrl}
            download
            className="btn btn-primary hidden h-10 px-4 sm:inline-flex"
          >
            <Download className="size-4" aria-hidden />
            {t.actions.downloadCv}
          </a>
          <button
            type="button"
            className="icon-btn xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.actions.closeMenu : t.actions.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-line xl:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {navIds.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? "true" : undefined}
                      className={cn(
                        "flex items-center rounded-xl border-l-2 px-4 py-3 text-[15px] font-medium transition-colors",
                        active === id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-transparent text-muted hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      {t.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={personal.cvUrl} download className="btn btn-primary mt-4 w-full sm:hidden">
                <Download className="size-4" aria-hidden />
                {t.actions.downloadCv}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}