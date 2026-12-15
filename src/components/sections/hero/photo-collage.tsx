"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers";
import { Lightbox } from "@/components/ui/lightbox";
import { SafeImage } from "@/components/ui/safe-image";
import { personal } from "@/data/personal";

/**
 * "fly":  each photo travels from one block to the next.
 * "fade": a photo disappears from one block and fades in at another.
 */
const MODE: "fly" | "fade" = "fly";

/** How long photos rest in their blocks before moving (milliseconds). */
const CYCLE_MS = 4500;

const flyEase: [number, number, number, number] = [0.65, 0, 0.35, 1];

// The four blocks, as percentages of the collage box.
// Block 1 is the large one; photos travel through all four.
const slots = [
  { left: "6%", top: "3%", width: "62%", height: "64.6%", rotate: 0, z: 10 },
  { left: "60%", top: "9%", width: "40%", height: "33.3%", rotate: 3, z: 20 },
  { left: "0%", top: "62%", width: "44%", height: "27.5%", rotate: -3, z: 30 },
  { left: "63%", top: "58%", width: "34%", height: "37.8%", rotate: 2.5, z: 25 },
] as const;

export function PhotoCollage() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [hovered, setHovered] = useState(false);

  const images = personal.profileImages.slice(0, slots.length);
  const canCycle = !reduce && images.length > 1;

  // Moves every photo to the next block. Pauses on hover and while a photo is open.
  useEffect(() => {
    if (!canCycle || hovered || open !== null) return;
    const id = setInterval(() => setStep((s) => s + 1), CYCLE_MS);
    return () => clearInterval(id);
  }, [canCycle, hovered, open]);

  return (
    <>
      <div
        className="relative mx-auto aspect-[5/6] w-full max-w-[520px]"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* a soft outline behind the main block for depth */}
        <div
          aria-hidden
          className="absolute rounded-[2rem] border border-primary/30"
          style={{
            left: "1%",
            top: "8%",
            width: "62%",
            aspectRatio: "4 / 5",
            transform: "rotate(-5deg)",
          }}
        />

        <AnimatePresence>
          {images.map((img, i) => {
            const slotIndex = (i + step) % slots.length;
            const slot = slots[slotIndex];
            const geometry = {
              left: slot.left,
              top: slot.top,
              width: slot.width,
              height: slot.height,
            };
            const fly = MODE === "fly";

            return (
              <motion.div
                // fly: the same element keeps moving. fade: a new element appears in the new block.
                key={fly ? img.src : `${img.src}-${slotIndex}`}
                className="absolute"
                style={fly ? { zIndex: slot.z } : { ...geometry, zIndex: slot.z, rotate: slot.rotate }}
                initial={
                  reduce
                    ? false
                    : fly
                      ? { ...geometry, rotate: slot.rotate - 6, opacity: 0, scale: 0.9 }
                      : { opacity: 0, scale: 0.92, y: 18 }
                }
                animate={
                  fly
                    ? { ...geometry, rotate: slot.rotate, opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={fly ? undefined : { opacity: 0, scale: 0.94 }}
                transition={
                  fly
                    ? { duration: step === 0 ? 0.8 : 1.2, ease: flyEase, delay: step === 0 ? 0.2 + i * 0.12 : i * 0.07 }
                    : { duration: 0.7, ease: "easeOut", delay: i * 0.1 }
                }
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`${t.lightbox.open}: ${L(img.alt)}`}
                  className="relative block size-full overflow-hidden rounded-3xl border-[5px] border-surface bg-surface-2 shadow-[var(--shadow)] ring-1 ring-line"
                >
                  <SafeImage
                    src={img.src}
                    alt={L(img.alt)}
                    sizes="(min-width: 1024px) 340px, 65vw"
                    priority={i === 0}
                    label=""
                  />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  );
}