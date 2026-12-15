"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/providers";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { personal } from "@/data/personal";

const FIRST_SHOW_MS = 10_000; // first appearance after the page opens
const VISIBLE_MS = 20_000; // stays for 20 seconds
const HIDDEN_MS = 20_000; // then hidden for 20 seconds
const REPEAT_MS = VISIBLE_MS + HIDDEN_MS;

export function FloatingWhatsapp() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let repeat: ReturnType<typeof setInterval> | undefined;
    const first = setTimeout(() => {
      setVisible(true);
      repeat = setInterval(() => setVisible(true), REPEAT_MS);
    }, FIRST_SHOW_MS);
    return () => {
      clearTimeout(first);
      if (repeat) clearInterval(repeat);
    };
  }, []);

  // Hides after 7 seconds, but never while the mouse is on it.
  useEffect(() => {
    if (!visible || hovered) return;
    const id = setTimeout(() => setVisible(false), VISIBLE_MS);
    return () => clearTimeout(id);
  }, [visible, hovered]);

  const href = `${personal.contact.whatsappChatUrl}?text=${encodeURIComponent(t.contactUi.whatsappMessage)}`;

  return (
    <div
      className="pointer-events-none fixed z-[55]"
      style={{
        right: "max(1.25rem, env(safe-area-inset-right))",
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
      }}
    >
      <AnimatePresence>
        {visible && (
          <motion.a
            key="whatsapp"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.contactUi.whatsappTitle}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: -200 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: 200 }}
            transition={{ type: "spring", stiffness: 180, damping: 16 }}
            className="pointer-events-auto flex items-center gap-3"
          >
            <span className="glass hidden rounded-full px-4 py-2 text-sm font-medium shadow-[var(--shadow)] sm:block">
              {t.contactUi.whatsappTitle}
            </span>
            <span className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg">
              <span
                aria-hidden
                className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50"
              />
              <WhatsappIcon className="relative size-7" />
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}