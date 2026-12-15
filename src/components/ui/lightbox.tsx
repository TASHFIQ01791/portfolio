"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/components/providers";
import { SafeImage } from "@/components/ui/safe-image";
import type { GalleryImage } from "@/types";

interface LightboxProps {
  images: GalleryImage[];
  /** null = closed */
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

const overlayButton =
  "grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20";

const subscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const { t, L } = useLang();
  const isClient = useIsClient();
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const current = index;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && count > 1) onChange((current + 1) % count);
      else if (e.key === "ArrowLeft" && count > 1) onChange((current - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onChange]);

  if (!isClient) return null;

  const image = index !== null ? images[index] : null;

  return createPortal(
    <AnimatePresence>
      {image && index !== null && (
        <motion.div
          role="dialog"
          data-lightbox
          aria-modal="true"
          aria-label={L(image.alt)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className={`${overlayButton} absolute right-4 top-4`}
          >
            <X className="size-5" aria-hidden />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="relative h-[72vh] w-full max-w-5xl">
            <SafeImage
              key={image.src}
              src={image.src}
              alt={L(image.alt)}
              fit="contain"
              sizes="100vw"
            />
          </div>

          {image.caption && (
            <p
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl text-center text-sm text-white/80"
            >
              {L(image.caption)}
            </p>
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index - 1 + count) % count);
                }}
                aria-label={t.lightbox.prev}
                className={`${overlayButton} absolute left-3 top-1/2 -translate-y-1/2`}
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange((index + 1) % count);
                }}
                aria-label={t.lightbox.next}
                className={`${overlayButton} absolute right-3 top-1/2 -translate-y-1/2`}
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}