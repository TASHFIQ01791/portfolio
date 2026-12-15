import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/reveal";

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  description,
  className,
}: {
  id: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", className)}>
      <span className="section-bar" aria-hidden />
      <h2
        id={`${id}-title`}
        className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>}
    </Reveal>
  );
}