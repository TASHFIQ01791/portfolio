"use client";

import { useLang } from "@/components/providers";
import { Section, SectionHeading } from "@/components/ui/section";
import type { NavId } from "@/data/navigation";

/** Temporary stand-in. Each one is replaced by a real section in the next steps. */
export function PlaceholderSection({ id }: { id: Exclude<NavId, "home"> }) {
  const { t } = useLang();
  const copy = t.sections[id];

  return (
    <Section id={id}>
      <SectionHeading id={id} title={copy.title} description={copy.description} />
      <div className="placeholder-pattern grid h-44 place-items-center rounded-3xl border border-dashed border-line text-sm text-subtle">
        {t.common.comingSoon}
      </div>
    </Section>
  );
}