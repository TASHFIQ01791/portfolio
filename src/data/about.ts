import type { Localized } from "@/lib/i18n";

export type StatTone = "primary" | "accent" | "violet";

export const about = {
  bio: {
    en: "I'm a Computer Science graduate from Premier University, Chittagong, now pursuing my MSc in CSE at CUET. Since November 2025 I have been teaching programming and practical classes as a Junior Instructor at the National Institute of Technology (NIT), where I also look after the computer labs. Outside the classroom I build web applications, design posters for a job-circular WhatsApp channel and solve programming problems.",
    bn: "আমি চট্টগ্রামের প্রিমিয়ার ইউনিভার্সিটি থেকে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে গ্র্যাজুয়েট, বর্তমানে চুয়েটে (CUET) এমএসসি করছি। ২০২৫ সালের নভেম্বর থেকে ন্যাশনাল ইনস্টিটিউট অব টেকনোলজিতে (NIT) জুনিয়র ইন্সট্রাক্টর হিসেবে প্রোগ্রামিং ও প্র্যাকটিক্যাল ক্লাস নিচ্ছি এবং কম্পিউটার ল্যাবগুলোও দেখাশোনা করি। ক্লাসের বাইরে ওয়েব অ্যাপ্লিকেশন বানাই, একটি জব সার্কুলার হোয়াটসঅ্যাপ চ্যানেলের জন্য পোস্টার ডিজাইন করি এবং প্রোগ্রামিং সমস্যা সমাধান করি।",
  } satisfies Localized,

  currentlyTitle: { en: "Right now", bn: "বর্তমানে" } satisfies Localized,

  currently: [
    {
      icon: "education" as const,
      title: {
        en: "MSc in Computer Science & Engineering",
        bn: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিংয়ে এমএসসি",
      },
      detail: {
        en: "CUET — ongoing",
        bn: "চট্টগ্রাম প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (CUET) — চলমান",
      },
    },
    {
      icon: "work" as const,
      title: { en: "Junior Instructor", bn: "জুনিয়র ইন্সট্রাক্টর" },
      detail: {
        en: "National Institute of Technology (NIT) — since November 2025",
        bn: "ন্যাশনাল ইনস্টিটিউট অব টেকনোলজি (NIT) — নভেম্বর ২০২৫ থেকে",
      },
    },
  ],
  hobbiesTitle: { en: "Outside work", bn: "কাজের বাইরে" } satisfies Localized,

  hobbies: [
    {
      text: {
        en: "When I'm away from the screen, I enjoy playing football.",
        bn: "স্ক্রিনের বাইরে সময় পেলে আমি ফুটবল খেলতে ভালোবাসি।",
      },
    },
  ],

  stats: [
    {
      value: 800,
      decimals: 0,
      suffix: "+",
      tone: "primary" as StatTone,
      label: { en: "programming problems solved", bn: "প্রোগ্রামিং সমস্যা সমাধান" },
    },
    {
      value: 17,
      decimals: 0,
      suffix: "",
      tone: "accent" as StatTone,
      label: {
        en: "students mentored for Innovation Fair and projects at NIT",
        bn: "NIT-তে ইনোভেশন ফেয়ার ও প্রজেক্টে মেন্টর করা শিক্ষার্থী",
      },
    },
    {
      value: 3.64,
      decimals: 2,
      suffix: "",
      tone: "violet" as StatTone,
      label: { en: "BSc CGPA, out of 4.00", bn: "বিএসসি সিজিপিএ, ৪.০০-এর মধ্যে" },
    },
  ],
};