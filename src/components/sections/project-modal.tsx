"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Check, ExternalLink, X } from "lucide-react";
import { useLang } from "@/components/providers";
import { GithubIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { ImageGallery } from "@/components/ui/image-gallery";
import { SafeImage } from "@/components/ui/safe-image";
import type { Project, ProjectLinkKind } from "@/data/projects";

const linkIcons = {
  github: GithubIcon,
  demo: ExternalLink,
  publication: BookOpen,
  channel: WhatsappIcon,
} satisfies Record<ProjectLinkKind, unknown>;

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { t, L } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      // If an image is open in the lightbox, Esc should only close that.
      if (e.key === "Escape" && !document.querySelector("[data-lightbox]")) onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="card relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-b-none sm:rounded-3xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.projectsUi.close}
              className="glass absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full"
            >
              <X className="size-5" aria-hidden />
            </button>

            <div className="overflow-y-auto overscroll-contain">
              <div className="relative aspect-[16/8] w-full bg-surface-2">
                <SafeImage
                  src={project.thumbnail.src}
                  alt={L(project.thumbnail.alt)}
                  sizes="(min-width: 896px) 896px, 100vw"
                />
              </div>

              <div className="space-y-8 p-6 sm:p-10">
                <header>
                  <p className="text-sm text-muted">
                    {project.categories.map((c) => t.projectsUi.filters[c]).join(" · ")}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-4xl"
                  >
                    {L(project.title)}
                  </h3>
                </header>

                {project.description ? (
                  <p className="text-lg leading-relaxed text-muted">{L(project.description)}</p>
                ) : (
                  <p className="rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-subtle">
                    {t.projectsUi.detailsSoon}
                  </p>
                )}

                {project.links.length > 0 && (
                  <ul className="flex flex-wrap gap-2.5">
                    {project.links.map((link) => {
                      const Icon = linkIcons[link.kind];
                      const label = t.projectsUi.links[link.kind];
                      return (
                        <li key={link.kind}>
                          {link.url ? (
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-ghost h-10 px-4"
                            >
                              <Icon className="size-4" />
                              {label}
                            </a>
                          ) : (
                            <span className="evidence-pill evidence-pill-missing h-10 px-4">
                              <Icon className="size-4" />
                              {label} · {t.projectsUi.links.soon}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="grid gap-8 sm:grid-cols-2">
                  {project.features.length > 0 && (
                    <section>
                      <h4 className="text-sm font-semibold text-muted">{t.projectsUi.features}</h4>
                      <ul className="mt-3 space-y-2.5">
                        {project.features.map((f) => (
                          <li key={f.en} className="flex gap-2.5 leading-relaxed">
                            <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
                            <span>{L(f)}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.facts.length > 0 && (
                    <section>
                      <h4 className="text-sm font-semibold text-muted">{t.projectsUi.keyFacts}</h4>
                      <dl className="mt-3 divide-y divide-line rounded-2xl border border-line">
                        {project.facts.map((fact) => (
                          <div key={fact.label.en} className="flex justify-between gap-4 px-4 py-3">
                            <dt className="text-sm text-muted">{L(fact.label)}</dt>
                            <dd className="text-right font-semibold">{L(fact.value)}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}

                  {project.tech.length > 0 && (
                    <section>
                      <h4 className="text-sm font-semibold text-muted">
                        {project.techLabel ? L(project.techLabel) : t.projectsUi.techUsed}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section>
                    <h4 className="text-sm font-semibold text-muted">
                      {t.projectsUi.contribution}
                    </h4>
                    {project.contribution ? (
                      <p className="mt-3 leading-relaxed">{L(project.contribution)}</p>
                    ) : (
                      <p className="mt-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-subtle">
                        {t.projectsUi.contributionSoon}
                      </p>
                    )}
                  </section>
                </div>

                {project.gallery.length > 0 && (
                  <section>
                    <h4 className="mb-3 text-sm font-semibold text-muted">
                      {t.projectsUi.gallery}
                    </h4>
                    <ImageGallery images={project.gallery} className="sm:grid-cols-3" />
                  </section>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}