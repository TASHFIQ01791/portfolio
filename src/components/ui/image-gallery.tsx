"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { useLang } from "@/components/providers";
import { Lightbox } from "@/components/ui/lightbox";
import { SafeImage } from "@/components/ui/safe-image";
import { cn } from "@/lib/cn";
import type { GalleryImage } from "@/types";

export function ImageGallery({
  images,
  className,
  showCaptions = true,
}: {
  images: GalleryImage[];
  className?: string;
  showCaptions?: boolean;
}) {
  const { t, L } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4", className)}>
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${t.lightbox.open}: ${L(img.alt)}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-surface-2"
              >
                <SafeImage
                  src={img.src}
                  alt={L(img.alt)}
                  sizes="(min-width: 640px) 22vw, 45vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="size-3.5" />
                </span>
              </button>
              {showCaptions && img.caption && (
                <figcaption className="mt-2 text-xs leading-snug text-muted">
                  {L(img.caption)}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  );
}