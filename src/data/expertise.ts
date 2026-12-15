import type { Localized } from "@/lib/i18n";
import type { ProjectCategoryId } from "@/data/projects";

export type ExpertiseIcon = "code" | "cpu" | "palette" | "trophy";
export type ExpertiseTone = "primary" | "accent" | "violet";

export interface ExpertiseItem {
  id: string;
  icon: ExpertiseIcon;
  tone: ExpertiseTone;
  /** Grid span on large screens (kept as full class names so Tailwind can see them) */
  span: string;
  title: Localized;
  description: Localized;
  chips: Localized[];
  /** Where the "View more" button scrolls to */
  href: string;
  /** Optional: pre-selects this category in the Projects filter */
  filter?: ProjectCategoryId;
}

const tag = (s: string): Localized => ({ en: s, bn: s });

export const expertise: ExpertiseItem[] = [
  {
    id: "frontend",
    icon: "code",
    tone: "primary",
    span: "lg:col-span-7",
    title: { en: "Frontend Development", bn: "ফ্রন্টএন্ড ডেভেলপমেন্ট" },
    description: {
      en: "I build responsive web interfaces with modern JavaScript tooling and connect them to REST APIs.",
      bn: "আধুনিক জাভাস্ক্রিপ্ট টুল দিয়ে রেসপন্সিভ ওয়েব ইন্টারফেস তৈরি করি এবং REST API-র সঙ্গে যুক্ত করি।",
    },
    chips: [
      tag("HTML5"),
      tag("CSS3"),
      tag("JavaScript"),
      tag("TypeScript"),
      tag("React.js"),
      tag("Next.js"),
      tag("Tailwind CSS"),
      tag("Bootstrap"),
      { en: "Responsive Web Design", bn: "রেসপন্সিভ ওয়েব ডিজাইন" },
      { en: "REST API Integration", bn: "REST API ইন্টিগ্রেশন" },
      tag("Git & GitHub"),
    ],
    href: "#projects",
  },
  {
    id: "hardware",
    icon: "cpu",
    tone: "violet",
    span: "lg:col-span-5",
    title: { en: "Hardware & IT Support", bn: "হার্ডওয়্যার ও আইটি সাপোর্ট" },
    description: {
      en: "Hands-on computer setup, troubleshooting and lab management from my work at the National Institute of Technology (NIT).",
      bn: "ন্যাশনাল ইনস্টিটিউট অব টেকনোলজিতে (NIT) কাজের সুবাদে কম্পিউটার সেটআপ, ট্রাবলশুটিং ও ল্যাব ম্যানেজমেন্টে হাতে-কলমে অভিজ্ঞতা।",
    },
    chips: [
      { en: "Windows Installation", bn: "উইন্ডোজ ইনস্টলেশন" },
      { en: "Hardware Troubleshooting", bn: "হার্ডওয়্যার ট্রাবলশুটিং" },
      { en: "LAN & Router Configuration", bn: "LAN ও রাউটার কনফিগারেশন" },
      { en: "IP Configuration", bn: "আইপি কনফিগারেশন" },
      { en: "Printer Troubleshooting", bn: "প্রিন্টার ট্রাবলশুটিং" },
      { en: "Computer Lab Management", bn: "কম্পিউটার ল্যাব ম্যানেজমেন্ট" },
      { en: "Programming Lab Setup", bn: "প্রোগ্রামিং ল্যাব সেটআপ" },
    ],
    href: "#projects",
  },
  {
    id: "graphic-design",
    icon: "palette",
    tone: "primary",
    span: "lg:col-span-5",
    title: { en: "Graphic Design", bn: "গ্রাফিক ডিজাইন" },
    description: {
      en: "Posters, banners and social media designs, including regular job circular posters for my JOB FIELD BD WhatsApp Channel.",
      bn: "পোস্টার, ব্যানার ও সোশ্যাল মিডিয়া ডিজাইন; আমার JOB FIELD BD হোয়াটসঅ্যাপ চ্যানেলের জন্য নিয়মিত জব সার্কুলার পোস্টারও এর অন্তর্ভুক্ত।",
    },
    chips: [
      tag("Adobe Photoshop"),
      tag("Adobe Illustrator"),
      tag("Canva"),
      { en: "Poster Design", bn: "পোস্টার ডিজাইন" },
      { en: "Banner Design", bn: "ব্যানার ডিজাইন" },
      { en: "Social Media Design", bn: "সোশ্যাল মিডিয়া ডিজাইন" },
    ],
    href: "#projects",
  },
  {
    id: "competitive-programming",
    icon: "trophy",
    tone: "accent",
    span: "lg:col-span-7",
    title: { en: "Competitive Programming", bn: "কম্পিটিটিভ প্রোগ্রামিং" },
    description: {
      en: "800+ problems solved, ICPC Dhaka Regional participation in 2023 and 2024, and results in IIUC and PU-CSE contests.",
      bn: "৮০০+ সমস্যা সমাধান, ২০২৩ ও ২০২৪ সালে ICPC ঢাকা রিজিওনালে অংশগ্রহণ এবং IIUC ও PU-CSE প্রতিযোগিতায় অর্জিত ফলাফল।",
    },
    chips: [
      { en: "800+ problems solved", bn: "৮০০+ সমস্যা সমাধান" },
      { en: "ICPC Dhaka 2024 · Rank 215", bn: "ICPC ঢাকা ২০২৪ · ২১৫তম" },
      { en: "ICPC Dhaka 2023 · Rank 166", bn: "ICPC ঢাকা ২০২৩ · ১৬৬তম" },
      { en: "IIUC Programming Contest 2023 · Rank 59", bn: "IIUC প্রোগ্রামিং কনটেস্ট ২০২৩ · ৫৯তম" },
      { en: "PU-CSE IT Fest 2024 · Rank 42", bn: "PU-CSE আইটি ফেস্ট ২০২৪ · ৪২তম" },
    ],
    href: "#achievements",
  },
];