import type { Localized } from "@/lib/i18n";
import { personal } from "@/data/personal";
import type { GalleryImage } from "@/types";

export type ProjectCategoryId =
  | "frontend"
  | "web"
  | "hardware"
  | "design"
  | "research"
  | "academic";

export type ProjectLinkKind = "github" | "demo" | "publication" | "channel";

export interface ProjectLink {
  kind: ProjectLinkKind;
  /** "" = not available yet; the UI shows a "coming soon" pill instead of a link */
  url: string;
}

export interface ProjectFact {
  label: Localized;
  value: Localized;
}

export interface Project {
  id: string;
  /** A project can appear under more than one filter */
  categories: ProjectCategoryId[];
  title: Localized;
  /** null = not provided yet */
  description: Localized | null;
  /** Overrides the "Technologies used" heading (e.g. "Methods" for research) */
  techLabel?: Localized;
  tech: string[];
  /** null = not provided yet */
  contribution: Localized | null;
  features: Localized[];
  facts: ProjectFact[];
  thumbnail: GalleryImage;
  gallery: GalleryImage[];
  links: ProjectLink[];
}

const same = (s: string): Localized => ({ en: s, bn: s });

const photo = (src: string, en: string, bn: string): GalleryImage => ({
  src,
  alt: { en, bn },
  caption: { en, bn },
});

export const projects: Project[] = [
  /* 1 — SmartPrep */
  {
    id: "smartprep",
    categories: ["web", "frontend"],
    title: same("SmartPrep"),
    description: {
      en: "A personal study and quiz web application for organising subjects and folders, keeping a question bank and practising with quizzes.",
      bn: "বিষয় ও ফোল্ডার গুছিয়ে রাখা, প্রশ্নব্যাংক তৈরি এবং কুইজে অনুশীলনের জন্য একটি ব্যক্তিগত স্টাডি ও কুইজ ওয়েব অ্যাপ্লিকেশন।",
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    contribution: null,
    features: [
      { en: "Subject management", bn: "বিষয় ব্যবস্থাপনা" },
      { en: "Folder management", bn: "ফোল্ডার ব্যবস্থাপনা" },
      { en: "Question bank", bn: "প্রশ্নব্যাংক" },
      { en: "Quiz system", bn: "কুইজ সিস্টেম" },
      { en: "User authentication", bn: "ইউজার অথেনটিকেশন" },
      { en: "Study organisation", bn: "স্টাডি অর্গানাইজেশন" },
    ],
    facts: [],
    thumbnail: photo("/images/projects/smartprep-01.jpeg", "SmartPrep home screen", "SmartPrep-এর হোম স্ক্রিন"),
    gallery: [
      photo("/images/projects/smartprep-02.jpg", "SmartPrep question bank", "SmartPrep প্রশ্নব্যাংক"),
      photo("/images/projects/smartprep-03.jpg", "SmartPrep quiz screen", "SmartPrep কুইজ স্ক্রিন"),
    ],
    links: [
      { kind: "github", url: "https://github.com/TASHFIQ01791/smartpreparation" },
      { kind: "demo", url: "" },
    ],
  },

  /* 2 — Online Bidding System (details pending) */
  {
    id: "online-bidding",
    categories: ["web"],
    title: { en: "Online Bidding System", bn: "অনলাইন বিডিং সিস্টেম" },
        description: {
      en: "An online bidding platform where users can explore products, place bids, and participate in auctions.",
      bn: "একটি অনলাইন বিডিং প্ল্যাটফর্ম, যেখানে ব্যবহারকারীরা পণ্য দেখে বিড ও নিলামে অংশ নিতে পারেন।",
    },
     tech: ["Laravel", "MySQL", "HTML", "CSS","JavaScript"],
    contribution: null,
    features: [],
    facts: [],
    thumbnail: photo("/images/projects/bidding.png", "Online Bidding System screenshot", "অনলাইন বিডিং সিস্টেমের স্ক্রিনশট"),
    gallery: [
      photo("/images/projects/online-bidding-02.jpg", "Online Bidding System screenshot", "অনলাইন বিডিং সিস্টেমের স্ক্রিনশট"),
    ],
    links: [
      { kind: "github", url: "" },
      { kind: "demo", url: "" },
    ],
  },

  /* 3 — Research */
  {
    id: "bangla-emotion-research",
    categories: ["research", "academic"],
    title: same("A Systematic Review of Bangla Text Emotion Detection Using PRISMA Framework"),
    description: {
      en: "A systematic review of Bangla text emotion detection with machine learning approaches, following the PRISMA framework. The work covers a dataset of 29,290 comments across six emotion categories, TF-IDF feature extraction, SMOTE and classical machine learning models combined in a soft voting ensemble.",
      bn: "PRISMA ফ্রেমওয়ার্ক অনুসরণ করে মেশিন লার্নিং পদ্ধতিতে বাংলা টেক্সট ইমোশন ডিটেকশনের একটি সিস্টেমেটিক রিভিউ। কাজটিতে ছয়টি আবেগ-শ্রেণির ২৯,২৯০টি মন্তব্যের ডেটাসেট, TF-IDF ফিচার এক্সট্রাকশন, SMOTE এবং সফট ভোটিং এনসেম্বলে যুক্ত ক্লাসিক্যাল মেশিন লার্নিং মডেল ব্যবহৃত হয়েছে।",
    },
    techLabel: { en: "Methods", bn: "পদ্ধতি" },
    tech: ["PRISMA", "TF-IDF", "SMOTE", "Soft Voting Ensemble"],
    contribution: null,
    features: [],
    facts: [
      { label: { en: "Dataset", bn: "ডেটাসেট" }, value: { en: "29,290 comments", bn: "২৯,২৯০টি মন্তব্য" } },
      { label: { en: "Unique comments", bn: "ইউনিক মন্তব্য" }, value: { en: "28,058", bn: "২৮,০৫৮" } },
      { label: { en: "Emotion categories", bn: "আবেগের শ্রেণি" }, value: { en: "Six", bn: "ছয়টি" } },
      { label: { en: "Best reported accuracy", bn: "সর্বোচ্চ রিপোর্টকৃত নির্ভুলতা" }, value: { en: "89.319%", bn: "৮৯.৩১৯%" } },
    ],
    thumbnail: photo("/images/projects/research.png", "Research paper preview", "গবেষণাপত্রের প্রিভিউ"),
    gallery: [
      photo("/images/projects/prisma.png", "Research methodology", "গবেষণা পদ্ধতি"),
      photo("/images/projects/result.png", "Results and graphs", "ফলাফল ও গ্রাফ"),
    ],
    links: [{ kind: "publication", url: "https://www.overleaf.com/read/ckrkmmdnzrdh#dfd71d" }],
  },

  /* 4 — NIT */

  /* 5 — BRGEWA */
  {
    id: "",
    categories: ["hardware"],
    title: {
      en: "Learning",
      bn: "Learning",
    },
    description: null,
    tech: ["CCNA"],
    contribution: null,
    features: [
      { en: "Vlan", bn: "Vlan" },
    ],
    facts: [],
    thumbnail: photo("/images/projects/learnign.png", "Learning", "Learning"),
    gallery: [
      photo("/images/projects/cabling.jpeg", "Cabling", "ক্যাবলিং"),
      photo("/images/projects/work-sample-01.jpg", "IPV6", "IPV6"),
    ],
    links: [],
  },

  /* 6 — LABAID (details pending) */

  /* 7 — Graphic Design */
  {
    id: "graphic-design-portfolio",
    categories: ["design"],
    title: { en: "Graphic Design Portfolio", bn: "গ্রাফিক ডিজাইন পোর্টফোলিও" },
    description: {
      en: "Posters, banners and other graphics I design for JOB FIELD BD, the WhatsApp channel where I regularly publish job circular posters.",
      bn: "JOB FIELD BD-এর জন্য আমার তৈরি পোস্টার, ব্যানার ও অন্যান্য গ্রাফিক্স। এই হোয়াটসঅ্যাপ চ্যানেলে আমি নিয়মিত জব সার্কুলার পোস্টার প্রকাশ করি।",
    },
    tech: [],
    contribution: null,
    features: [],
    facts: [],
    thumbnail: photo("/images/graphic-design/jobfield.jpeg", "Job circular poster", "জব সার্কুলার পোস্টার"),
    gallery: [
      photo("/images/graphic-design/graphics5.jpeg", "Promotional banner", "প্রমোশনাল ব্যানার"),
      photo("/images/graphic-design/graphics9.jpeg", "ID Card ", "আইডি কার্ড"),
      photo("/images/graphic-design/graphics 11.jpeg", "Social media post", "সোশ্যাল মিডিয়া পোস্ট"),
    ],
    links: [{ kind: "channel", url: personal.links.whatsappChannel.url }],
  },
];