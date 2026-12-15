"use client";

import { Briefcase, GraduationCap, Goal } from "lucide-react";
import { useLang } from "@/components/providers";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { about, type StatTone } from "@/data/about";


const toneText: Record<StatTone, string> = {
  primary: "text-primary",
  accent: "text-accent",
  violet: "text-violet",
};

export function About() {
  const { t, L } = useLang();

  return (
    <Section id="about">
      <SectionHeading
        id="about"
        title={t.sections.about.title}
        description={t.sections.about.description}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="flex lg:col-span-2">
          <div className="card flex-1 p-7 sm:p-10">
            <p className="text-xl leading-relaxed text-fg sm:text-2xl sm:leading-relaxed">
              {L(about.bio)}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex">
          <div className="card flex-1 p-7 sm:p-8">
            <h3 className="font-display text-lg font-semibold">{L(about.currentlyTitle)}</h3>
            <ul className="mt-6 space-y-6">
              {about.currently.map((item) => {
                const Icon = item.icon === "education" ? GraduationCap : Briefcase;
                return (
                  <li key={item.title.en} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/12 text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold leading-snug">{L(item.title)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{L(item.detail)}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        {about.stats.map((stat, i) => (
          <Reveal key={stat.label.en} delay={0.05 * i} className="flex">
            <div className="card flex flex-1 items-center gap-4 px-7 py-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/12 text-accent">
                <Goal className="size-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-muted">{L(about.hobbiesTitle)}</h3>
                <p className="mt-0.5 text-lg">{L(about.hobbies[0].text)}</p>
              </div>
            </div>
          </Reveal>

        ))}
      </div>
    </Section>
  );
}