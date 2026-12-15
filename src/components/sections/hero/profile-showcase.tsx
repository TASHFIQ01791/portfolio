"use client";

import { useEffect, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Code,
  Cpu,
  Network,
  Palette,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/providers";
import { SafeImage } from "@/components/ui/safe-image";
import { personal } from "@/data/personal";
import { cn } from "@/lib/cn";

interface FloatingItem {
  Icon: LucideIcon;
  position: string;
  depth: number; // how far it shifts with the mouse
  duration: number; // float cycle in seconds
  tone: string;
  hideOnMobile?: boolean;
}

const floating: FloatingItem[] = [
  { Icon: Code, position: "-left-3 top-[10%] sm:-left-8", depth: 22, duration: 6, tone: "text-primary" },
  { Icon: Cpu, position: "-right-3 top-[26%] sm:-right-8", depth: -26, duration: 7.5, tone: "text-accent" },
  { Icon: Palette, position: "-left-2 bottom-[24%] sm:-left-10", depth: 30, duration: 8, tone: "text-violet", hideOnMobile: true },
  { Icon: Terminal, position: "-right-2 bottom-[8%] sm:-right-6", depth: -18, duration: 6.5, tone: "text-primary" },
  { Icon: Network, position: "-top-4 right-[18%]", depth: 14, duration: 9, tone: "text-violet", hideOnMobile: true },
];

function FloatingIcon({
  item,
  x,
  y,
  float,
}: {
  item: FloatingItem;
  x: MotionValue<number>;
  y: MotionValue<number>;
  float: boolean;
}) {
  const dx = useTransform(x, [-0.5, 0.5], [-item.depth, item.depth]);
  const dy = useTransform(y, [-0.5, 0.5], [-item.depth, item.depth]);
  const { Icon } = item;

  return (
    <motion.div
      aria-hidden
      style={{ x: dx, y: dy }}
      className={cn("absolute z-10", item.position, item.hideOnMobile && "hidden sm:block")}
    >
      <motion.div
        animate={float ? { y: [0, -10, 0] } : undefined}
        transition={{ duration: item.duration, repeat: Infinity, ease: "easeInOut" }}
        className="glass grid size-12 place-items-center rounded-2xl shadow-[var(--shadow)]"
      >
        <Icon className={cn("size-5", item.tone)} />
      </motion.div>
    </motion.div>
  );
}

export function ProfileShowcase() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const images = personal.profileImages;
  const count = images.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // mouse position inside the showcase, from -0.5 to 0.5
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 16, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 110, damping: 16, mass: 0.4 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    if (count < 2 || paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 5000);
    return () => clearInterval(id);
  }, [count, paused, reduce]);

  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const resetPointer = () => {
    mx.set(0);
    my.set(0);
  };

  const current = images[index];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
    >
      {/* soft glowing orb behind the photo */}
      <div
        aria-hidden
        className="orb-drift absolute inset-[6%] -z-10 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, var(--primary), var(--violet) 60%, transparent 74%)",
        }}
      />

      <motion.div style={{ rotateX, rotateY }} className="relative">
        {/* frame: a single bright arc travels around the border */}
        <div
          className="group relative aspect-[4/5] overflow-hidden rounded-[2.5rem] p-[2px]"
          style={{ background: "var(--line)" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            aria-hidden
            className="ring-spin absolute -inset-[50%]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0 55%, var(--primary) 70%, var(--violet) 85%, var(--accent) 95%, transparent 100%)",
            }}
          />

          <div className="relative size-full overflow-hidden rounded-[calc(2.5rem-2px)] bg-surface">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <SafeImage
                  src={current.src}
                  alt={L(current.alt)}
                  sizes="(min-width: 1024px) 460px, 90vw"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/45 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.hero.prevPhoto}
                  className="glass absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.hero.nextPhoto}
                  className="glass absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
                <div className="glass absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full px-2.5 py-2">
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${t.hero.showPhoto} ${i + 1}`}
                      aria-current={i === index}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === index ? "w-6 bg-primary" : "w-1.5 bg-fg/30 hover:bg-fg/60",
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {floating.map((item) => (
        <FloatingIcon key={item.position} item={item} x={sx} y={sy} float={!reduce} />
      ))}
    </motion.div>
  );
}