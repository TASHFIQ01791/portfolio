import type { Localized } from "@/lib/i18n";

export interface Certificate {
  id: string;
  title: Localized;
  category: Localized;
  /** Path inside /public. Leave out while you don't have the file. */
  file?: string;
  /** "image" opens in the lightbox, "pdf" opens in a new tab */
  kind?: "image" | "pdf";
  /** Optional preview image for a PDF */
  thumbnail?: string;
  /** true = you don't have it yet; shows a "coming soon" card */
  placeholder?: boolean;
}

export const certificates: Certificate[] = [
  {
    id: "nsda-level-3-graphics-design",
    title: {
      en: "NSDA Level 3 – Graphics Design for Freelancing",
      bn: "NSDA লেভেল ৩ – ফ্রিল্যান্সিংয়ের জন্য গ্রাফিক্স ডিজাইন",
    },
    category: { en: "Professional training", bn: "পেশাগত প্রশিক্ষণ" },
    file: "/images/certificates/nsda-level-3-graphics-design.jpeg",
    kind: "image",
  },
  {
    id: "competitive-programming",
    title: { en: "Competitive Programming Certificates | PUC-2024", bn: "কম্পিটিটিভ প্রোগ্রামিং সার্টিফিকেট | PUC-2024" },
    category: { en: "Competitive programming", bn: "কম্পিটিটিভ প্রোগ্রামিং" },
    file: "/images/certificates/PUC Conterst.jpeg",
    kind: "image",
  },
  {
    id: "icpc-participation",
    title: { en: "ICPC Participation Certificates", bn: "কম্পিটিটিভ প্রোগ্রামিং সার্টিফিকেট | ICPC-2024" },
    category: { en: "Competitive programming", bn: "কম্পিটিটিভ প্রোগ্রামিং | ICPC-2024" },
    file: "/images/certificates/ICPC 2024.jpeg",
    kind: "image",
  },
  {
    id: "programming-contest",
    title: { en: "Programming Contest Certificates | ICPC-2023", bn: "প্রোগ্রামিং কনটেস্ট সার্টিফিকেট | ICPC-2023" },
    category: { en: "Competitive programming", bn: "কম্পিটিটিভ প্রোগ্রামিং" },
    file: "/images/certificates/ICPC 2023.jpeg",
    kind: "image",
  },
  {
    id: "academic",
    title: { en: "Academic Certificates | BSC", bn: "একাডেমিক সার্টিফিকেট | BSC" },
    category: { en: "Academic", bn: "একাডেমিক" },
    file: "/images/certificates/bsc.jpeg",
    kind: "image",
  },
  {
    id: "other-training",
    title: { en: "Academic Certificates | HSC", bn: "একাডেমিক সার্টিফিকেট | HSC" },
    category: { en: "Academic", bn: "একাডেমিক" },
    file: "/images/certificates/hsc.jpeg",
    kind: "image",
  },
  {
    id: "other-training",
    title: { en: "Academic Certificates | SSC", bn: "একাডেমিক সার্টিফিকেট | SSC" },
    category: { en: "Academic", bn: "একাডেমিক" },
    file: "/images/certificates/ssc.jpg",
    kind: "image",
  },
  {
    id: "other-training",
    title: { en: "Academic Certificates | JSC", bn: "একাডেমিক সার্টিফিকেট | JSC" },
    category: { en: "Academic", bn: "একাডেমিক" },
    file: "/images/certificates/jsc.jpeg",
    kind: "image",
  },
];