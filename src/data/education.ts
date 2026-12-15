import type { Localized } from "@/lib/i18n";
import type { GalleryImage } from "@/types";

export interface EducationItem {
  id: string;
  level: "msc" | "bsc" | "hsc" | "ssc";
  tone: "primary" | "accent" | "violet";
  /** Grid span on large screens (full class names so Tailwind can see them) */
  span: string;
  degree: Localized;
  institution: Localized;
  group?: Localized;
  /** Passing year; leave out while ongoing */
  year?: number;
  ongoing?: boolean;
  grade?: { label: Localized; value: number; scale: number };
  gallery: GalleryImage[];
}

/** Four photo slots per institution: /images/education/<prefix>-campus-01.jpg etc. */
const photos = (prefix: string, place: Localized): GalleryImage[] => [
  {
    src: `/images/education/${prefix}-campus-01.jpg`,
    alt: { en: `${place.en} campus`, bn: `${place.bn}-এর ক্যাম্পাস` },
    caption: { en: "Campus", bn: "ক্যাম্পাস" },
  },
  {
    src: `/images/education/${prefix}-classroom-01.jpg`,
    alt: { en: `${place.en} classroom`, bn: `${place.bn}-এর ক্লাসরুম` },
    caption: { en: "Classroom", bn: "ক্লাসরুম" },
  },
  {
    src: `/images/education/${prefix}-friends-01.jpg`,
    alt: { en: `Friends at ${place.en}`, bn: `${place.bn}-এ বন্ধুদের সঙ্গে` },
    caption: { en: "Friends & moments", bn: "বন্ধুদের সঙ্গে মুহূর্ত" },
  },
  {
    src: `/images/education/${prefix}-academic-01.jpg`,
    alt: { en: `Academic activities at ${place.en}`, bn: `${place.bn}-এর একাডেমিক কার্যক্রম` },
    caption: { en: "Academic activities", bn: "একাডেমিক কার্যক্রম" },
  },
];

const cuet: Localized = {
  en: "Chittagong University of Engineering & Technology (CUET)",
  bn: "চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (চুয়েট)",
};
const premier: Localized = {
  en: "Premier University, Chittagong",
  bn: "প্রিমিয়ার বিশ্ববিদ্যালয়, চট্টগ্রাম",
};
const islamia: Localized = { en: "Islamia College, Chittagong", bn: "ইসলামিয়া কলেজ, চট্টগ্রাম" };
const bakolia: Localized = { en: "Bakolia High School, Chittagong", bn: "বাকলিয়া উচ্চ বিদ্যালয়, চট্টগ্রাম" };

const science: Localized = { en: "Science", bn: "বিজ্ঞান" };

export const education: EducationItem[] = [
  {
    id: "msc-cuet",
    level: "msc",
    tone: "accent",
    span: "lg:col-span-5",
    degree: {
      en: "MSc in Computer Science & Engineering",
      bn: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে এমএসসি",
    },
    institution: cuet,
    ongoing: true,
    gallery: photos("cuet", { en: "CUET", bn: "চুয়েট" }),
  },
  {
    id: "bsc-premier",
    level: "bsc",
    tone: "primary",
    span: "lg:col-span-7",
    degree: {
      en: "BSc in Computer Science & Engineering",
      bn: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে বিএসসি",
    },
    institution: premier,
    year: 2025,
    grade: { label: { en: "CGPA", bn: "সিজিপিএ" }, value: 3.64, scale: 4 },
    gallery: photos("premier-university", { en: "Premier University", bn: "প্রিমিয়ার বিশ্ববিদ্যালয়" }),
  },
  {
    id: "hsc-islamia",
    level: "hsc",
    tone: "violet",
    span: "lg:col-span-6",
    degree: {
      en: "Higher Secondary Certificate (HSC)",
      bn: "উচ্চ মাধ্যমিক সার্টিফিকেট (এইচএসসি)",
    },
    institution: islamia,
    group: science,
    year: 2019,
    grade: { label: { en: "GPA", bn: "জিপিএ" }, value: 3.58, scale: 5 },
    gallery: photos("islamia-college", { en: "Islamia College", bn: "ইসলামিয়া কলেজ" }),
  },
  {
    id: "ssc-bakolia",
    level: "ssc",
    tone: "primary",
    span: "lg:col-span-6",
    degree: {
      en: "Secondary School Certificate (SSC)",
      bn: "মাধ্যমিক স্কুল সার্টিফিকেট (এসএসসি)",
    },
    institution: bakolia,
    group: science,
    year: 2017,
    grade: { label: { en: "GPA", bn: "জিপিএ" }, value: 4.73, scale: 5 },
    gallery: photos("bakolia-high-school", { en: "Bakolia High School", bn: "বাকলিয়া উচ্চ বিদ্যালয়" }),
  },
];