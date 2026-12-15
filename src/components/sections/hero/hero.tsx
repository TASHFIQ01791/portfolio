"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { MapPin } from "lucide-react";
import { useLang } from "@/components/providers";
import { PhotoCollage } from "@/components/sections/hero/photo-collage";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import { personal } from "@/data/personal";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();

  // Links with an empty URL are hidden automatically.
  const socials = [
    { key: "github", label: t.hero.github, href: personal.links.github.url, Icon: GithubIcon },
    { key: "linkedin", label: t.hero.linkedin, href: personal.links.linkedin.url, Icon: LinkedinIcon },
    { key: "whatsapp", label: t.hero.whatsapp, href: personal.contact.whatsappChatUrl, Icon: WhatsappIcon },
  ].filter((s) => s.href);

  return (
    <Section
      id="home"
      className="pt-32 pb-16 lg:flex lg:min-h-svh lg:items-center lg:pt-28 lg:pb-16"
    >
      <div className="dot-grid" aria-hidden />

      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <motion.div variants={container} initial={reduce ? "show" : "hidden"} animate="show">
          <motion.p variants={item} className="text-lg text-muted">
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            id="home-title"
            variants={item}
            className="mt-2 font-display text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl"
          >
            {L(personal.name)}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-3 flex items-center gap-2 text-[15px] text-subtle"
          >
            <MapPin className="size-4 text-primary" aria-hidden />
            {L(personal.location)}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {L(personal.intro)}
          </motion.p>

          <motion.ul variants={item} className="mt-7 flex max-w-xl flex-wrap gap-2">
            {personal.roles.map((role) => (
              <li
                key={role.en}
                className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted"
              >
                {L(role)}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#expertise" className="btn btn-primary">
              {t.actions.exploreWork}
            </a>
            <a href="#contact" className="btn btn-ghost">
              {t.actions.contactMe}
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex items-center gap-2.5">
            {socials.map(({ key, label, href, Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="icon-btn size-11 border-line bg-surface/50 hover:text-primary"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <PhotoCollage />
      </div>
    </Section>
  );
}