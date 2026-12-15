"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Activity, Check, ExternalLink, FileText, GraduationCap, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/providers";
import { ImageGallery } from "@/components/ui/image-gallery";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { experiences, type Experience } from "@/data/experiences";

const icons: Record<Experience["icon"], LucideIcon> = {
  teaching: GraduationCap,
  office: FileText,
  hospital: Activity,
};

export function ExperienceSection() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  // The coloured line fills as you scroll through the timeline.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <Section id="experience">
      <SectionHeading
        id="experience"
        title={t.sections.experience.title}
        description={t.sections.experience.description}
      />

      <div ref={trackRef} className="relative">
        <div aria-hidden className="absolute bottom-2 left-4 top-2 w-px bg-line sm:left-5" />
        <motion.div
          aria-hidden
          style={{ scaleY: reduce ? 1 : scaleY }}
          className="absolute bottom-2 left-4 top-2 w-px origin-top bg-linear-to-b from-primary via-violet to-accent sm:left-5"
        />

        <ol className="space-y-8 pl-12 sm:pl-16">
          {experiences.map((exp) => {
            const Icon = icons[exp.icon];
            return (
              <li
                key={exp.id}
                id={`experience-${exp.id}`}
                className="relative scroll-mt-28"
                style={{ "--tone": `var(--${exp.tone})` } as CSSProperties}
              >
                <span
                  aria-hidden
                  className="absolute -left-12 top-6 grid size-8 place-items-center rounded-full border border-line bg-surface ring-4 ring-bg sm:-left-16 sm:size-10"
                  style={{ color: "var(--tone)" }}
                >
                  <Icon className="size-4 sm:size-[18px]" />
                </span>

                <Reveal>
                  <article className="card p-6 sm:p-8">
                    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                          {L(exp.role)}
                        </h3>
                        <p className="mt-1 text-lg font-medium" style={{ color: "var(--tone)" }}>
                          {L(exp.org)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {exp.current && (
                          <span className="chip inline-flex items-center gap-2 text-primary">
                            <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden />
                            {t.experienceUi.current}
                          </span>
                        )}
                        <span className="chip">
                          {exp.period ? L(exp.period) : t.experienceUi.pendingPeriod}
                        </span>
                      </div>
                    </header>

                    {exp.pending || exp.responsibilities.length === 0 ? (
                      <p className="mt-6 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-subtle">
                        {t.experienceUi.pendingDetails}
                      </p>
                    ) : (
                      <div className="mt-6">
                        <h4 className="text-sm font-semibold text-muted">
                          {t.experienceUi.responsibilities}
                        </h4>
                        <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                          {exp.responsibilities.map((r) => (
                            <li key={r.en} className="flex gap-2.5 text-[15px] leading-relaxed">
                              <Check
                                className="mt-1 size-4 shrink-0"
                                style={{ color: "var(--tone)" }}
                                aria-hidden
                              />
                              <span>{L(r)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.gallery.length > 0 && (
                      <div className="mt-8">
                        <h4 className="mb-3 text-sm font-semibold text-muted">
                          {t.experienceUi.gallery}
                        </h4>
                        <ImageGallery images={exp.gallery} />
                      </div>
                    )}

                    {exp.reference && (
                      <a
                        href={exp.reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tone-link mt-6 text-sm"
                      >
                        {L(exp.reference.label)}
                        <ExternalLink className="size-4" aria-hidden />
                      </a>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}