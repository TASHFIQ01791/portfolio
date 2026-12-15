"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Code, Cpu, Palette, Trophy, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/providers";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { expertise, type ExpertiseIcon } from "@/data/expertise";
import { requestProjectFilter } from "@/lib/project-filter";
import { cn } from "@/lib/cn";

const icons: Record<ExpertiseIcon, LucideIcon> = {
  code: Code,
  cpu: Cpu,
  palette: Palette,
  trophy: Trophy,
};

export function Expertise() {
  const { t, L } = useLang();

  return (
    <Section id="expertise">
      <SectionHeading
        id="expertise"
        title={t.sections.expertise.title}
        description={t.sections.expertise.description}
      />

      <div className="grid gap-4 lg:grid-cols-12">
        {expertise.map((item, i) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.id} delay={0.06 * i} className={cn("flex", item.span)}>
              <article
                className="expertise-card"
                style={{ "--tone": `var(--${item.tone})` } as CSSProperties}
              >
                <span className="expertise-icon">
                  <Icon className="size-6" aria-hidden />
                </span>

                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {L(item.title)}
                </h3>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">
                  {L(item.description)}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.chips.map((chip) => (
                    <li key={chip.en} className="chip">
                      {L(chip)}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href={item.href}
                    onClick={() => item.filter && requestProjectFilter(item.filter)}
                    className="tone-link"
                    aria-label={`${t.actions.viewMore}: ${L(item.title)}`}
                  >
                    {t.actions.viewMore}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}