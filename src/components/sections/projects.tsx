"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useLang } from "@/components/providers";
import { ProjectModal } from "@/components/sections/project-modal";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section, SectionHeading } from "@/components/ui/section";
import { projects, type Project, type ProjectCategoryId } from "@/data/projects";
import { PROJECT_FILTER_EVENT } from "@/lib/project-filter";

const categoryOrder: ProjectCategoryId[] = [
  "frontend",
  "web",
  "hardware",
  "design",
  "research",
  "academic",
];

const MAX_TECH_ON_CARD = 4;

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t, L } = useLang();
  const shown = project.tech.slice(0, MAX_TECH_ON_CARD);
  const extra = project.tech.length - shown.length;

  const github = project.links.find((l) => l.kind === "github" && l.url);
  const demo = project.links.find((l) => l.kind === "demo" && l.url);

  return (
    <article className="project-card group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t.actions.viewDetails}: ${L(project.title)}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-2"
      >
        <SafeImage
          src={project.thumbnail.src}
          alt={L(project.thumbnail.alt)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-subtle">
          {project.categories.map((c) => t.projectsUi.filters[c]).join(" · ")}
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight">
          {L(project.title)}
        </h3>

        {project.description ? (
          <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{L(project.description)}</p>
        ) : (
          <p className="mt-3 text-sm text-subtle">{t.projectsUi.detailsBadge}</p>
        )}

        {shown.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {shown.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
            {extra > 0 && (
              <li className="chip">
                +{extra} {t.projectsUi.moreTech}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button type="button" onClick={onOpen} className="btn btn-ghost h-10 px-4">
            {t.actions.viewDetails}
            <ArrowUpRight className="size-4" aria-hidden />
          </button>

          <div className="flex items-center gap-1">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.projectsUi.links.github}: ${L(project.title)}`}
                className="icon-btn"
              >
                <GithubIcon className="size-[18px]" />
              </a>
            )}
            {demo && (
              <a
                href={demo.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.projectsUi.links.demo}: ${L(project.title)}`}
                className="icon-btn"
              >
                <ExternalLink className="size-[18px]" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<"all" | ProjectCategoryId>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  // Lets other sections (e.g. Expertise "View more") pre-select a category.
  useEffect(() => {
    const onFilter = (e: Event) => {
      const category = (e as CustomEvent<ProjectCategoryId>).detail;
      if (categoryOrder.includes(category)) setActive(category);
    };
    window.addEventListener(PROJECT_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(PROJECT_FILTER_EVENT, onFilter);
  }, []);

  const visible =
    active === "all" ? projects : projects.filter((p) => p.categories.includes(active));
  const openProject = projects.find((p) => p.id === openId) ?? null;
  const close = useCallback(() => setOpenId(null), []);
  const number = (n: number) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

  const tabs = [
    { id: "all" as const, count: projects.length },
    ...categoryOrder.map((id) => ({
      id,
      count: projects.filter((p) => p.categories.includes(id)).length,
    })),
  ];

  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        title={t.sections.projects.title}
        description={t.sections.projects.description}
      />

      <Reveal>
        <div
          role="group"
          aria-label={t.projectsUi.filterLabel}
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
              {t.projectsUi.filters[tab.id]}
              <span className="text-xs opacity-70">{number(tab.count)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {visible.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-line px-6 py-12 text-center text-subtle">
          {t.projectsUi.empty}
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                <ProjectCard project={project} onOpen={() => setOpenId(project.id)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <ProjectModal project={openProject} onClose={close} />
    </Section>
  );
}