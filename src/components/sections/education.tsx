"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, GraduationCap } from "lucide-react";
import { useLang } from "@/components/providers";
import { CountUp } from "@/components/ui/count-up";
import { ImageGallery } from "@/components/ui/image-gallery";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { education, type EducationItem } from "@/data/education";
import { cn } from "@/lib/cn";

function EducationCard({ item }: { item: EducationItem }) {
  const { t, L, lang } = useLang();
  const [open, setOpen] = useState(false);
  const locale = lang === "bn" ? "bn-BD" : "en-US";
  const panelId = `education-photos-${item.id}`;
  const year = item.year?.toLocaleString(locale, { useGrouping: false });

  return (
    <article
      className="expertise-card"
      style={{ "--tone": `var(--${item.tone})` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="expertise-icon">
          <GraduationCap className="size-6" aria-hidden />
        </span>
        <span className="chip" style={{ color: "var(--tone)" }}>
          {t.educationUi.levels[item.level]}
        </span>
      </div>

      <h3 className="mt-7 font-display text-2xl font-semibold leading-snug tracking-tight">
        {L(item.degree)}
      </h3>
      <p className="mt-2 text-lg font-medium" style={{ color: "var(--tone)" }}>
        {L(item.institution)}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {item.group && (
          <li className="chip">
            {t.educationUi.group}: {L(item.group)}
          </li>
        )}
        {item.ongoing ? (
          <li className="chip inline-flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full" style={{ background: "var(--tone)" }} aria-hidden />
            {t.educationUi.ongoing}
          </li>
        ) : (
          year && (
            <li className="chip">
              {t.educationUi.passingYear}: {year}
            </li>
          )
        )}
      </ul>

      {item.grade && (
        <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
          <span
            className="font-display text-5xl font-semibold tracking-tight"
            style={{ color: "var(--tone)" }}
          >
            <CountUp to={item.grade.value} decimals={2} />
          </span>
          <span className="text-lg text-muted">
            / {item.grade.scale.toLocaleString(locale, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-sm text-subtle">{L(item.grade.label)}</span>
        </p>
      )}

      <div className="mt-auto pt-7">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 font-semibold"
          style={{ color: "var(--tone)" }}
        >
          {open ? t.educationUi.hidePhotos : t.educationUi.showPhotos}
          <ChevronDown
            className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
            aria-hidden
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pt-4">
                <ImageGallery images={item.gallery} className="sm:grid-cols-2" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function EducationSection() {
  const { t } = useLang();

  return (
    <Section id="education">
      <SectionHeading
        id="education"
        title={t.sections.education.title}
        description={t.sections.education.description}
      />

      <div className="grid items-start gap-4 lg:grid-cols-12">
        {education.map((item, i) => (
          <Reveal key={item.id} delay={0.06 * i} className={cn("flex", item.span)}>
            <EducationCard item={item} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}