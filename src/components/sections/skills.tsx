"use client";

import { useState, type ComponentType, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Award,
  Briefcase,
  ExternalLink,
  FolderKanban,
  ImageIcon,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/providers";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  showMissingEvidence,
  skillCategories,
  skills,
  type Evidence,
  type EvidenceType,
  type SkillCategoryId,
} from "@/data/skills";

type IconType = LucideIcon | ComponentType<{ className?: string }>;

const evidenceIcons: Record<EvidenceType, IconType> = {
  project: FolderKanban,
  certificate: Award,
  experience: Briefcase,
  image: ImageIcon,
  github: GithubIcon,
  external: ExternalLink,
};

function EvidencePill({ ev }: { ev: Evidence }) {
  const { t, L } = useLang();
  const Icon = evidenceIcons[ev.type];
  const typeLabel = t.skillsUi.evidence[ev.type];
  const content = (
    <>
      <Icon className="size-3.5 shrink-0" />
      <span className="truncate">{L(ev.label)}</span>
    </>
  );

  if (!ev.href) {
    return (
      <span className="evidence-pill" title={typeLabel}>
        {content}
      </span>
    );
  }
  const external = ev.href.startsWith("http");
  return (
    <a
      href={ev.href}
      className="evidence-pill"
      title={typeLabel}
      aria-label={`${typeLabel}: ${L(ev.label)}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

export function Skills() {
  const { t, L, lang } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<"all" | SkillCategoryId>("all");

  const visible = active === "all" ? skills : skills.filter((s) => s.category === active);
  const number = (n: number) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  const tabs = [
    { id: "all" as const, label: t.skillsUi.all, count: skills.length },
    ...skillCategories.map((c) => ({
      id: c.id,
      label: L(c.label),
      count: skills.filter((s) => s.category === c.id).length,
    })),
  ];

  return (
    <Section id="skills">
      <SectionHeading
        id="skills"
        title={t.sections.skills.title}
        description={t.sections.skills.description}
      />

      <Reveal>
        <div role="group" aria-label={t.skillsUi.filterLabel} className="mb-8 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="filter-tab"
              aria-pressed={active === tab.id}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
              <span className="text-xs opacity-70">{number(tab.count)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((skill) => {
            const cat = skillCategories.find((c) => c.id === skill.category)!;
            return (
              <motion.li
                key={skill.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <article
                  className="skill-card"
                  style={{ "--tone": `var(--${cat.tone})` } as CSSProperties}
                >
                  <div>
                    <h3 className="font-semibold leading-snug">{L(skill.name)}</h3>
                    <p className="mt-1 text-xs text-subtle">{L(cat.label)}</p>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {skill.evidence.length > 0 ? (
                      skill.evidence.map((ev) => <EvidencePill key={ev.type + ev.label.en} ev={ev} />)
                    ) : showMissingEvidence ? (
                      <span className="evidence-pill evidence-pill-missing">
                        {t.skillsUi.evidenceSoon}
                      </span>
                    ) : null}
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </Section>
  );
}