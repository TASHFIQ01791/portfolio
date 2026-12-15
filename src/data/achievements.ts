import type { Localized } from "@/lib/i18n";
import type { ExternalLink, GalleryImage } from "@/types";

export interface Contest {
  id: string;
  year: number;
  tone: "primary" | "accent" | "violet";
  name: Localized;
  rank: number;
  team?: string;
  note?: Localized;
  /** Team photo, on-site moments, etc. */
  photos: GalleryImage[];
}

const photo = (src: string, en: string, bn: string): GalleryImage => ({
  src,
  alt: { en, bn },
  caption: { en, bn },
});

export const problemsSolved = 800;

/**
 * Add your programming profile links here when you have them, for example:
 * { label: "Your handle on the platform", url: "https://…" }
 * While this list is empty the site shows a "coming soon" note.
 */
export const programmingPlatforms: ExternalLink[] = [];

export const contests: Contest[] = [
  {
    id: "icpc-dhaka-2024",
    year: 2024,
    tone: "accent",
    name: { en: "ICPC Asia Dhaka Regional 2024", bn: "ICPC এশিয়া ঢাকা রিজিওনাল ২০২৪" },
    rank: 215,
    team: "PUC_semicolon",
    note: { en: "Onsite participation", bn: "অনসাইট অংশগ্রহণ" },
    photos: [
      photo("/images/achievements/acheivement1.jpeg", "ICPC 2024 team photo", "ICPC ২০২৪ টিমের ছবি"),
      photo("/images/achievements/icpc-2024-onsite-01.jpg", "ICPC 2024 onsite moment", "ICPC ২০২৪ অনসাইট মুহূর্ত"),
    ],
  },
  {
    id: "icpc-dhaka-2023",
    year: 2023,
    tone: "primary",
    name: { en: "ICPC Dhaka Regional 2023", bn: "ICPC ঢাকা রিজিওনাল ২০২৩" },
    rank: 166,
    team: "PUC_Hacking_Trio",
    photos: [
      photo("/images/achievements/acheivement2.jpeg", "ICPC 2023 team photo", "ICPC ২০২৩ টিমের ছবি"),
    ],
  },
  {
    id: "iiuc-2023",
    year: 2023,
    tone: "violet",
    name: { en: "IIUC Programming Contest 2023", bn: "IIUC প্রোগ্রামিং কনটেস্ট ২০২৩" },
    rank: 59,
    photos: [
      photo("/images/achievements/acievement6.jpeg", "IIUC Programming Contest 2023", "IIUC প্রোগ্রামিং কনটেস্ট ২০২৩"),
    ],
  },
  {
    id: "pucse-it-fest-2024",
    year: 2024,
    tone: "primary",
    name: { en: "PU-CSE IT Fest 2024", bn: "PU-CSE আইটি ফেস্ট ২০২৪" },
    rank: 42,
    photos: [
      photo("/images/achievements/achievement3.jpeg", "PU-CSE IT Fest 2024", "PU-CSE আইটি ফেস্ট ২০২৪"),
    ],
  },
];