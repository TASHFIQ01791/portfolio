import type { Localized } from "@/lib/i18n";
import type { GalleryImage } from "@/types";

export interface Experience {
  id: string;
  icon: "teaching" | "office" | "hospital";
  tone: "primary" | "accent" | "violet";
  org: Localized;
  role: Localized;
  /** null = not provided yet */
  period: Localized | null;
  current?: boolean;
  /** true = details not provided yet, shows a friendly "coming soon" note */
  pending?: boolean;
  responsibilities: Localized[];
  gallery: GalleryImage[];
  reference?: { label: Localized; url: string };
}

export const experiences: Experience[] = [
  {
    id: "nit",
    icon: "teaching",
    tone: "primary",
    org: {
      en: "National Institute of Technology (NIT)",
      bn: "ন্যাশনাল ইনস্টিটিউট অব টেকনোলজি (NIT)",
    },
    role: {
      en: "Junior Instructor (Computer Science & Technology)",
      bn: "জুনিয়র ইন্সট্রাক্টর (কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি)",
    },
    period: { en: "November 2025 – Present", bn: "নভেম্বর ২০২৫ – বর্তমান" },
    current: true,
    responsibilities: [
      { en: "Conducting programming and practical classes", bn: "প্রোগ্রামিং ও প্র্যাকটিক্যাল ক্লাস পরিচালনা" },
      { en: "Teaching Computer Science and Technology-related subjects", bn: "কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি-সংক্রান্ত বিষয় পড়ানো" },
      { en: "Preparing class sheets and examination questions", bn: "ক্লাস শিট ও পরীক্ষার প্রশ্ন প্রস্তুত করা" },
      { en: "Guiding students in programming and practical projects", bn: "প্রোগ্রামিং ও প্র্যাকটিক্যাল প্রজেক্টে শিক্ষার্থীদের গাইড করা" },
      { en: "Mentoring 17 students for Innovation Fair and project activities", bn: "ইনোভেশন ফেয়ার ও প্রজেক্ট কার্যক্রমে ১৭ জন শিক্ষার্থীকে মেন্টর করা" },
      { en: "Managing computer laboratories", bn: "কম্পিউটার ল্যাবরেটরি পরিচালনা" },
      { en: "Installing Windows, software and development tools", bn: "উইন্ডোজ, সফটওয়্যার ও ডেভেলপমেন্ট টুল ইনস্টল করা" },
      { en: "Troubleshooting hardware and software issues", bn: "হার্ডওয়্যার ও সফটওয়্যার সমস্যার সমাধান" },
      { en: "Supporting students during programming and practical sessions", bn: "প্রোগ্রামিং ও প্র্যাকটিক্যাল সেশনে শিক্ষার্থীদের সহায়তা করা" },
    ],
    gallery: [
      {
        src: "/images/nit/nit.jpeg",
        alt: { en: "NIT Innovation Fair 2025", bn: "NIT ইনোভেশন ফেয়ার ২০২৫" },
        caption: { en: "NIT Innovation Fair 2025", bn: "NIT ইনোভেশন ফেয়ার ২০২৫" },
      },
      {
        src: "/images/nit/award.jpeg",
        alt: { en: "NIT Award", bn: "সম্মাননা" },
        caption: { en: "Award", bn: "সম্মাননা" },
      },
      {
        src: "/images/nit/iftar party.jpeg",
        alt: { en: "Iftar Party", bn: "ইফতার পার্টি" },
        caption: { en: "Iftar Party", bn: "ইফতার পার্টি" },
      },
      {
        src: "/images/nit/innovationSetup.jpeg",
        alt: { en: "Student project activities", bn: "NIT ইনোভেশন ফেয়ার ২০২৫" },
        caption: { en: "Student project activities", bn: "শিক্ষার্থীদের প্রজেক্ট কার্যক্রম" },
      },
    ],
    reference: {
      label: { en: "Faculty reference at NIT", bn: "NIT-তে ফ্যাকাল্টি রেফারেন্স" },
      url: "https://department.nitctg.edu.bd/d_computer/computer.php",
    },
  },
  {
    id: "brgewa",
    icon: "office",
    tone: "violet",
    org: { en: "BRGEWA", bn: "BRGEWA" },
    role: {
      en: "Office Assistant / Computer Operator",
      bn: "অফিস অ্যাসিস্ট্যান্ট / কম্পিউটার অপারেটর",
    },
    period: { en: "July 2023 – October 2025", bn: "জুলাই ২০২৩ – অক্টোবর ২০২৫" },
    responsibilities: [
      { en: "Office documentation", bn: "অফিস ডকুমেন্টেশন" },
      { en: "Data entry", bn: "ডেটা এন্ট্রি" },
      { en: "Computer operations", bn: "কম্পিউটার অপারেশন" },
      { en: "MS Word, Excel and PowerPoint", bn: "এমএস ওয়ার্ড, এক্সেল ও পাওয়ারপয়েন্ট" },
      { en: "Document formatting", bn: "ডকুমেন্ট ফরম্যাটিং" },
      { en: "Official record management", bn: "অফিসিয়াল রেকর্ড ব্যবস্থাপনা" },
      { en: "Printing and scanning", bn: "প্রিন্টিং ও স্ক্যানিং" },
      { en: "General office IT support", bn: "সাধারণ অফিস আইটি সাপোর্ট" },
    ],
    gallery: [
      {
        src: "/images/brgewa/office.jpeg",
        alt: { en: "Office activities at BRGEWA", bn: "BRGEWA-তে অফিস কার্যক্রম" },
        caption: { en: "Office activities", bn: "অফিস কার্যক্রম" },
      },
      {
        src: "/images/brgewa/experience.jpeg",
        alt: { en: "Work experience at BRGEWA", bn: "BRGEWA-র কাজের অভিজ্ঞতা" },
        caption: { en: "Work experience at BRGEWA", bn: "BRGEWA-র কাজের অভিজ্ঞতা" },
      },
      {
        src: "/images/brgewa/working.jpeg",
        alt: { en: "Relevant work sample", bn: "কাজের নমুনা" },
        caption: { en: "Relevant work sample", bn: "কাজের নমুনা" },
      },
    ],
  },
  {
    id: "labaid",
    icon: "hospital",
    tone: "accent",
    org: { en: "LABAID Specialized Hospital", bn: "ল্যাবএইড স্পেশালাইজড হসপিটাল" },
    role: {
      en: "Computer Operator & Report Analyst",
      bn: "কম্পিউটার অপারেটর ও রিপোর্ট অ্যানালিস্ট",
    },
    // TODO: fill in period and responsibilities, then delete the `pending: true` line.
    period: null,
    pending: true,
    responsibilities: [],
    gallery: [
      {
        src: "/images/labaid/enjoy.jpeg",
        alt: { en: "Good time at LABAID", bn: "ল্যাবএইডের ভালো মুহুর্তে" },
        caption: { en: "Good time at LABAID", bn: "ল্যাবএইডের ভালো মুহুর্তে " },
      },
      {
        src: "/images/labaid/appoinment.jpeg",
        alt: { en: "LABAID Appointment Letter", bn: "ল্যাবএইডে এর এপয়েন্টমেন্ট লেটার" },
        caption: { en: "LABAID Appointment Letter", bn: "ল্যাবএইডে এর এপয়েন্টমেন্ট লেটার" },
      },
    ],
  },
];