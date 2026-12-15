import type { Localized } from "@/lib/i18n";
import { personal } from "@/data/personal";

export type EvidenceType =
  | "project"
  | "certificate"
  | "experience"
  | "image"
  | "github"
  | "external";

export interface Evidence {
  type: EvidenceType;
  label: Localized;
  /** "#projects" scrolls inside the page, "https://…" opens in a new tab. Optional. */
  href?: string;
}

export type SkillCategoryId = "development" | "hardware" | "design" | "office" | "ai";

export interface SkillCategory {
  id: SkillCategoryId;
  tone: "primary" | "accent" | "violet";
  label: Localized;
}

export interface Skill {
  id: string;
  name: Localized;
  category: SkillCategoryId;
  evidence: Evidence[];
}

/** Set to false to hide the "Evidence coming soon" tag on skills without evidence. */
export const showMissingEvidence = true;

export const skillCategories: SkillCategory[] = [
  { id: "development", tone: "primary", label: { en: "Development", bn: "ডেভেলপমেন্ট" } },
  { id: "hardware", tone: "violet", label: { en: "Hardware & IT", bn: "হার্ডওয়্যার ও আইটি" } },
  { id: "design", tone: "accent", label: { en: "Graphic Design", bn: "গ্রাফিক ডিজাইন" } },
  { id: "office", tone: "primary", label: { en: "Productivity & Office", bn: "অফিস ও প্রোডাক্টিভিটি" } },
  { id: "ai", tone: "violet", label: { en: "AI Tools", bn: "এআই টুলস" } },
];

const same = (s: string): Localized => ({ en: s, bn: s });

const skill = (
  id: string,
  category: SkillCategoryId,
  name: string | Localized,
  evidence: Evidence[] = [],
): Skill => ({ id, category, name: typeof name === "string" ? same(name) : name, evidence });

/* ---- Evidence you have actually told me about ---- */
const smartprep: Evidence[] = [
  { type: "project", label: same("SmartPrep"), href: "#projects" },
  {
    type: "github",
    label: same("smartpreparation"),
    href: "https://github.com/TASHFIQ01791/smartpreparation",
  },
];
const nit: Evidence[] = [{ type: "experience", label: same("NIT"), href: "#experience-nit" }];
const brgewa: Evidence[] = [
  { type: "experience", label: same("BRGEWA"), href: "#experience-brgewa" },
];
const jobFieldBd: Evidence[] = [
  { type: "external", label: same("JOB FIELD BD"), href: personal.links.whatsappChannel.url },
];

export const skills: Skill[] = [
  /* Development */
  skill("html", "development", "HTML"),
  skill("css", "development", "CSS"),
  skill("javascript", "development", "JavaScript"),
  skill("typescript", "development", "TypeScript", smartprep),
  skill("react", "development", "React.js"),
  skill("nextjs", "development", "Next.js", smartprep),
  skill("tailwind", "development", "Tailwind CSS", smartprep),
  skill("bootstrap", "development", "Bootstrap"),
  skill("c", "development", "C"),
  skill("cpp", "development", "C++"),
  skill("python", "development", "Python"),
  skill("php", "development", "PHP"),
  skill("mysql", "development", "MySQL"),

  /* Hardware & IT */
  skill("hw-troubleshooting", "hardware", { en: "Computer Hardware Troubleshooting", bn: "কম্পিউটার হার্ডওয়্যার ট্রাবলশুটিং" }, nit),
  skill("windows", "hardware", { en: "Windows Installation & Configuration", bn: "উইন্ডোজ ইনস্টলেশন ও কনফিগারেশন" }, nit),
  skill("software-install", "hardware", { en: "Software Installation", bn: "সফটওয়্যার ইনস্টলেশন" }, nit),
  skill("lan", "hardware", { en: "LAN Networking", bn: "LAN নেটওয়ার্কিং" }, nit),
  skill("router", "hardware", { en: "Router Configuration", bn: "রাউটার কনফিগারেশন" }, nit),
  skill("ip", "hardware", { en: "IP Configuration", bn: "আইপি কনফিগারেশন" }, nit),
  skill("printer", "hardware", { en: "Printer Troubleshooting", bn: "প্রিন্টার ট্রাবলশুটিং" }, nit),
  skill("lab-management", "hardware", { en: "Computer Lab Management", bn: "কম্পিউটার ল্যাব ম্যানেজমেন্ট" }, nit),
  skill("hw-maintenance", "hardware", { en: "Hardware Maintenance", bn: "হার্ডওয়্যার মেইনটেন্যান্স" }, nit),

  /* Graphic Design */
  skill("photoshop", "design", "Adobe Photoshop"),
  skill("illustrator", "design", "Adobe Illustrator"),
  skill("canva", "design", "Canva"),
  skill("social-design", "design", { en: "Social Media Design", bn: "সোশ্যাল মিডিয়া ডিজাইন" }, jobFieldBd),
  skill("poster", "design", { en: "Poster Design", bn: "পোস্টার ডিজাইন" }, jobFieldBd),
  skill("banner", "design", { en: "Banner Design", bn: "ব্যানার ডিজাইন" }, jobFieldBd),

  /* Productivity & Office */
  skill("word", "office", "Microsoft Word", brgewa),
  skill("excel", "office", "Microsoft Excel", brgewa),
  skill("powerpoint", "office", "Microsoft PowerPoint", brgewa),
  skill("data-entry", "office", { en: "Data Entry", bn: "ডেটা এন্ট্রি" }, brgewa),
  skill("bn-typing", "office", { en: "Bengali Typing", bn: "বাংলা টাইপিং" }),
  skill("en-typing", "office", { en: "English Typing (64 WPM)", bn: "ইংরেজি টাইপিং (৬৪ WPM)" }),

  /* AI Tools */
  skill("chatgpt", "ai", "ChatGPT"),
  skill("gemini", "ai", "Gemini"),
  skill("deepseek", "ai", "DeepSeek"),
];