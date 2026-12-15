"use client";

import { useLang } from "@/components/providers";
import { Section } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { personal } from "@/data/personal";

// TEMPORARY (Step 1): shows the palette, type and buttons. Replaced by the real Hero in Step 2.
const swatches = [
  { name: "Background", token: "--bg" },
  { name: "Surface", token: "--surface" },
  { name: "Line", token: "--line" },
  { name: "Text", token: "--fg" },
  { name: "Lagoon", token: "--primary" },
  { name: "Saffron", token: "--accent" },
  { name: "Indigo mist", token: "--violet" },
];

export function DesignPreview() {
  const { t, L } = useLang();

  return (
    <Section id="home" className="pt-36 lg:pt-44">
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {L(personal.name)}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{L(personal.intro)}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#expertise" className="btn btn-primary">
              {t.actions.exploreWork}
            </a>
            <a href="#contact" className="btn btn-ghost">
              {t.actions.contactMe}
            </a>
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <p className="mb-4 text-sm font-medium text-muted">Design system preview (Step 1)</p>
          <ul className="grid grid-cols-4 gap-3 sm:grid-cols-7 lg:grid-cols-4">
            {swatches.map((s) => (
              <li key={s.token} className="text-center">
                <span
                  className="mx-auto block aspect-square w-full rounded-2xl border border-line"
                  style={{ background: `var(${s.token})` }}
                />
                <span className="mt-1.5 block text-[11px] leading-tight text-subtle">{s.name}</span>
              </li>
            ))}
          </ul>
          <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
            <SafeImage
              src={personal.profileImages[0].src}
              alt={L(personal.profileImages[0].alt)}
              label={personal.profileImages[0].src}
              priority
            />
          </div>
        </div>
      </div>
    </Section>
  );
}