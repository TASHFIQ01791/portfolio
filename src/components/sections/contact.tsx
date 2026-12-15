"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Megaphone, Phone } from "lucide-react";
import { useLang } from "@/components/providers";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { personal } from "@/data/personal";
import { cn } from "@/lib/cn";

type Tone = "primary" | "accent" | "violet";

function CopyButton({ value, label }: { value: string; label: string }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="glass absolute right-4 top-4 z-10 inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors hover:text-primary"
    >
      {done ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
      <span aria-live="polite">{done ? t.contactUi.copied : t.contactUi.copy}</span>
    </button>
  );
}

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  tone: Tone;
  span: string;
  value?: string;
  text?: string;
  href?: string;
  cta?: string;
  featured?: boolean;
  /** Shown instead of a link when the URL isn't available yet */
  pending?: string;
  copy?: { value: string; label: string };
}

function ContactCard({
  icon,
  title,
  tone,
  span,
  value,
  text,
  href,
  cta,
  featured,
  pending,
  copy,
}: ContactCardProps) {
  const style = { "--tone": `var(--${tone})` } as CSSProperties;
  const external = href?.startsWith("http");

  const body = (
    <>
      <span className="expertise-icon">{icon}</span>
      <h3
        className={cn(
          "mt-6 font-display font-semibold tracking-tight",
          featured ? "text-3xl sm:text-4xl" : "text-xl",
        )}
      >
        {title}
      </h3>
      {value && <p className="mt-2 break-all text-lg font-medium">{value}</p>}
      {text && <p className="mt-2 max-w-md leading-relaxed text-muted">{text}</p>}
      {pending && <p className="evidence-pill evidence-pill-missing mt-4 w-fit">{pending}</p>}
      {href && cta && (
        <span
          className={cn(
            featured ? "btn btn-primary mt-8 w-fit" : "tone-link mt-auto pt-6",
          )}
        >
          {cta}
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      )}
    </>
  );

  return (
    <Reveal className={cn("relative flex", span)}>
      {href ? (
        <a
          href={href}
          className="expertise-card"
          style={style}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {body}
        </a>
      ) : (
        <div className="expertise-card" style={style}>
          {body}
        </div>
      )}
      {copy && <CopyButton value={copy.value} label={copy.label} />}
    </Reveal>
  );
}

export function Contact() {
  const { t, L } = useLang();
  const { contact, links } = personal;

  const whatsappHref = `${contact.whatsappChatUrl}?text=${encodeURIComponent(t.contactUi.whatsappMessage)}`;
  const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(t.contactUi.emailSubject)}`;
  const icon = "size-6";

  return (
    <Section id="contact">
      <SectionHeading
        id="contact"
        title={t.sections.contact.title}
        description={t.sections.contact.description}
      />

      <div className="grid gap-4 lg:grid-cols-6">
        <ContactCard
          featured
          tone="primary"
          span="lg:col-span-4"
          icon={<WhatsappIcon className={icon} />}
          title={t.contactUi.whatsappTitle}
          text={t.contactUi.whatsappText}
          href={whatsappHref}
          cta={t.contactUi.whatsappCta}
        />
        <ContactCard
          tone="accent"
          span="lg:col-span-2"
          icon={<Mail className={icon} aria-hidden />}
          title={t.contactUi.emailTitle}
          value={contact.email}
          href={emailHref}
          cta={t.contactUi.open}
          copy={{ value: contact.email, label: t.contactUi.copyEmail }}
        />
        <ContactCard
          tone="violet"
          span="lg:col-span-2"
          icon={<Phone className={icon} aria-hidden />}
          title={t.contactUi.phoneTitle}
          value={contact.phone}
          href={`tel:${contact.phone}`}
          cta={t.contactUi.open}
          copy={{ value: contact.phone, label: t.contactUi.copyPhone }}
        />
        <ContactCard
          tone="primary"
          span="lg:col-span-2"
          icon={<GithubIcon className={icon} />}
          title={t.contactUi.githubTitle}
          value={links.github.label}
          href={links.github.url}
          cta={t.contactUi.open}
        />
        <ContactCard
          tone="violet"
          span="lg:col-span-2"
          icon={<LinkedinIcon className={icon} />}
          title={t.contactUi.linkedinTitle}
          value={links.linkedin.label}
          href={links.linkedin.url || undefined}
          cta={t.contactUi.open}
          pending={links.linkedin.url ? undefined : t.contactUi.linkSoon}
        />
        <ContactCard
          tone="accent"
          span="lg:col-span-3"
          icon={<Megaphone className={icon} aria-hidden />}
          title={t.contactUi.channelTitle}
          value={links.whatsappChannel.label}
          text={t.contactUi.channelText}
          href={links.whatsappChannel.url}
          cta={t.contactUi.open}
        />
        <ContactCard
          tone="primary"
          span="lg:col-span-3"
          icon={<MapPin className={icon} aria-hidden />}
          title={t.contactUi.locationTitle}
          value={L(personal.location)}
        />
      </div>
    </Section>
  );
}