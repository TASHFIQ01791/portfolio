"use client";

import { useState, type CSSProperties } from "react";
import { Award, Camera, ExternalLink, FileText } from "lucide-react";
import { useLang } from "@/components/providers";
import { CountUp } from "@/components/ui/count-up";
import { Lightbox } from "@/components/ui/lightbox";
import { Reveal } from "@/components/ui/reveal";
import { SafeImage } from "@/components/ui/safe-image";
import { Section, SectionHeading } from "@/components/ui/section";
import { contests, problemsSolved, programmingPlatforms, type Contest } from "@/data/achievements";
import { certificates, type Certificate } from "@/data/certificates";
import type { GalleryImage } from "@/types";

function ContestCard({ contest, onPhotos }: { contest: Contest; onPhotos: () => void }) {
  const { t, L, lang } = useLang();
  const locale = lang === "bn" ? "bn-BD" : "en-US";
  const fmt = (n: number) => n.toLocaleString(locale, { useGrouping: false });

  return (
    <article
      className="expertise-card"
      style={{ "--tone": `var(--${contest.tone})` } as CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted">{fmt(contest.year)}</p>
          <h4 className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight">
            {L(contest.name)}
          </h4>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs text-subtle">{t.achievementsUi.rank}</p>
          <p
            className="font-display text-4xl font-semibold tracking-tight"
            style={{ color: "var(--tone)" }}
          >
            #{fmt(contest.rank)}
          </p>
        </div>
      </div>

      {(contest.team || contest.note) && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {contest.team && (
            <li className="chip">
              {t.achievementsUi.team}: {contest.team}
            </li>
          )}
          {contest.note && <li className="chip">{L(contest.note)}</li>}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={onPhotos}
          className="inline-flex items-center gap-2 font-semibold"
          style={{ color: "var(--tone)" }}
        >
          <Camera className="size-4" aria-hidden />
          {t.achievementsUi.viewPhotos}
        </button>
      </div>
    </article>
  );
}

function CertificateCard({ cert, onOpen }: { cert: Certificate; onOpen: () => void }) {
  const { t, L } = useLang();

  if (cert.placeholder || !cert.file) {
    return (
      <div className="cert-card cert-card-empty">
        <div className="placeholder-pattern grid aspect-[4/3] place-items-center border-b border-dashed border-line">
          <Award className="size-8 text-subtle" aria-hidden />
        </div>
        <div className="p-4">
          <p className="text-xs text-subtle">{L(cert.category)}</p>
          <h4 className="mt-1 font-semibold leading-snug">{L(cert.title)}</h4>
          <p className="mt-2 text-sm text-subtle">{t.achievementsUi.comingSoon}</p>
        </div>
      </div>
    );
  }

  const thumb = (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-surface-2">
      {cert.kind === "pdf" && !cert.thumbnail ? (
        <div className="placeholder-pattern absolute inset-0 grid place-items-center">
          <FileText className="size-9 text-subtle" aria-hidden />
        </div>
      ) : (
        <SafeImage
          src={cert.kind === "pdf" ? cert.thumbnail! : cert.file}
          alt={L(cert.title)}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        />
      )}
      {cert.kind === "pdf" && (
        <span className="chip absolute right-3 top-3 bg-surface">{t.achievementsUi.pdf}</span>
      )}
    </div>
  );
  const caption = (
    <div className="p-4">
      <p className="text-xs text-subtle">{L(cert.category)}</p>
      <h4 className="mt-1 font-semibold leading-snug">{L(cert.title)}</h4>
    </div>
  );

  if (cert.kind === "pdf") {
    return (
      <a
        href={cert.file}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t.achievementsUi.openPdf}: ${L(cert.title)}`}
        className="cert-card"
      >
        {thumb}
        {caption}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${t.achievementsUi.viewCertificate}: ${L(cert.title)}`}
      className="cert-card"
    >
      {thumb}
      {caption}
    </button>
  );
}

export function Achievements() {
  const { t, L } = useLang();
  const [contestOpen, setContestOpen] = useState<{ id: string; index: number } | null>(null);
  const [certOpen, setCertOpen] = useState<number | null>(null);

  // Image certificates that can be shown in the lightbox
  const lightboxCerts = certificates.filter((c) => !c.placeholder && c.file && c.kind !== "pdf");
  const lightboxImages: GalleryImage[] = lightboxCerts.map((c) => ({
    src: c.file!,
    alt: c.title,
    caption: c.title,
  }));

  const openContest = contests.find((c) => c.id === contestOpen?.id);

  return (
    <Section id="achievements">
      <SectionHeading
        id="achievements"
        title={t.sections.achievements.title}
        description={t.sections.achievements.description}
      />

      {/* ---- Contest results ---- */}
      <h3 className="mb-6 font-display text-2xl font-semibold tracking-tight">
        {t.achievementsUi.contests}
      </h3>
      <div className="grid gap-4 lg:grid-cols-6">
        <Reveal className="flex lg:col-span-6">
          <div className="card flex flex-1 flex-col gap-8 p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-6xl font-semibold tracking-tight text-accent sm:text-7xl">
                <CountUp to={problemsSolved} suffix="+" />
              </p>
              <p className="mt-2 text-lg text-muted">{t.achievementsUi.solved}</p>
            </div>

            <div className="md:max-w-md md:flex-1">
              <h4 className="text-sm font-semibold text-muted">{t.achievementsUi.platforms}</h4>
              {programmingPlatforms.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {programmingPlatforms.map((p) =>
                    p.url ? (
                      <li key={p.label}>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost h-10 px-4"
                        >
                          {p.label}
                          <ExternalLink className="size-4" aria-hidden />
                        </a>
                      </li>
                    ) : null,
                  )}
                </ul>
              ) : (
                <p className="mt-3 rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-subtle">
                  {t.achievementsUi.platformsSoon}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        {contests.map((contest, i) => (
          <Reveal key={contest.id} delay={0.05 * i} className="flex lg:col-span-3">
            <ContestCard
              contest={contest}
              onPhotos={() => setContestOpen({ id: contest.id, index: 0 })}
            />
          </Reveal>
        ))}
      </div>

      {/* ---- Certificates ---- */}
      <div className="mt-20">
        <h3 className="font-display text-2xl font-semibold tracking-tight">
          {t.achievementsUi.certificates}
        </h3>
        <p className="mb-6 mt-2 text-muted">{t.achievementsUi.certificatesNote}</p>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <li key={cert.id}>
              <Reveal delay={0.04 * i}>
                <CertificateCard
                  cert={cert}
                  onOpen={() => setCertOpen(lightboxCerts.findIndex((c) => c.id === cert.id))}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        images={openContest?.photos ?? []}
        index={contestOpen && openContest ? contestOpen.index : null}
        onClose={() => setContestOpen(null)}
        onChange={(index) => setContestOpen((s) => (s ? { ...s, index } : s))}
      />
      <Lightbox
        images={lightboxImages}
        index={certOpen}
        onClose={() => setCertOpen(null)}
        onChange={setCertOpen}
      />
    </Section>
  );
}