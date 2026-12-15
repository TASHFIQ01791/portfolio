"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { useLang } from "@/components/providers";
import { Lightbox } from "@/components/ui/lightbox";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  galleryCategoryIds,
  galleryItems,
  type GalleryCategoryId,
  type GalleryRatio,
} from "@/data/gallery";

const ratioClass: Record<GalleryRatio, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};

export function GallerySection() {
  const { t, L, lang } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<"all" | GalleryCategoryId>("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (active === "all" ? galleryItems : galleryItems.filter((i) => i.category === active)),
    [active],
  );
  const images = useMemo(() => visible.map((i) => i.image), [visible]);
  const number = (n: number) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  const tabs = [
    { id: "all" as const, label: t.galleryUi.all, count: galleryItems.length },
    ...galleryCategoryIds.map((id) => ({
      id,
      label: t.galleryUi.categories[id],
      count: galleryItems.filter((i) => i.category === id).length,
    })),
  ];

  return (
    <Section id="gallery">
      <SectionHeading
        id="gallery"
        title={t.sections.gallery.title}
        description={t.sections.gallery.description}
      />

      <Reveal>
        <div
          role="group"
          aria-label={t.galleryUi.filterLabel}
          className="mb-8 flex flex-wrap gap-2"
        >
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

      {visible.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line px-6 py-12 text-center text-subtle">
          {t.galleryUi.empty}
        </p>
      ) : (
        <motion.ul
          key={active}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="columns-2 gap-3 md:columns-3 lg:columns-4"
        >
          {visible.map((item, i) => (
            <li key={item.id} className="mb-3 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${t.lightbox.open}: ${L(item.image.alt)}`}
                className={`group relative block w-full overflow-hidden rounded-2xl border border-line bg-surface-2 ${ratioClass[item.ratio]}`}
              >
                <SafeImage
                  src={item.image.src}
                  alt={L(item.image.alt)}
                  sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="size-3.5" />
                </span>
                {item.image.caption && (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 pt-10 text-left text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
                    {L(item.image.caption)}
                  </span>
                )}
              </button>
            </li>
          ))}
        </motion.ul>
      )}

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Section>
  );
}