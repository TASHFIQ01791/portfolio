import type { Localized } from "@/lib/i18n";
import type { ExternalLink, GalleryImage } from "@/types";

const whatsappNumber = "8801568240309"; // digits only, for wa.me

export const personal = {
  name: {
    en: "Md. Tashfiq Alam Taif",
    bn: "মোঃ তাশফিক আলম তাইফ",
  } satisfies Localized,

  location: {
    en: "Chattogram, Bangladesh",
    bn: "চট্টগ্রাম, বাংলাদেশ",
  } satisfies Localized,

  intro: {
    en: "I am a Computer Science graduate and technology enthusiast with practical experience in frontend development, IT support, hardware troubleshooting, graphic design, teaching, and competitive programming.",
    bn: "আমি একজন কম্পিউটার সায়েন্স গ্র্যাজুয়েট ও প্রযুক্তি-অনুরাগী। ফ্রন্টএন্ড ডেভেলপমেন্ট, আইটি সাপোর্ট, হার্ডওয়্যার ট্রাবলশুটিং, গ্রাফিক ডিজাইন, শিক্ষকতা এবং কম্পিটিটিভ প্রোগ্রামিংয়ে আমার ব্যবহারিক অভিজ্ঞতা রয়েছে।",
  } satisfies Localized,

  roles: [
    { en: "Computer Science & Engineering Graduate", bn: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং গ্র্যাজুয়েট" },
    { en: "Junior Instructor", bn: "জুনিয়র ইন্সট্রাক্টর" },
    { en: "Frontend Developer", bn: "ফ্রন্টএন্ড ডেভেলপার" },
    { en: "IT & Hardware Support", bn: "আইটি ও হার্ডওয়্যার সাপোর্ট" },
    { en: "Graphic Designer", bn: "গ্রাফিক ডিজাইনার" },
    { en: "Competitive Programmer", bn: "কম্পিটিটিভ প্রোগ্রামার" },
  ] satisfies Localized[],

  contact: {
    email: "md.tashfiq.alam@gmail.com",
    phone: "+8801568240309",
    whatsappChatUrl: `https://wa.me/${whatsappNumber}`,
  },

  links: {
    github: { label: "TASHFIQ01791", url: "https://github.com/TASHFIQ01791" },
    // TODO: paste your full LinkedIn profile URL here
    linkedin: { label: "Tashfiq Alam", url: "" },
    whatsappChannel: {
      label: "JOB FIELD BD",
      url: "https://whatsapp.com/channel/0029Vb9g4WkEQIav90dH612P",
    },
  } satisfies Record<string, ExternalLink>,

  // Put your CV PDF at /public/cv/ with this exact name (or change the path).
  cvUrl: "/cv/Tashfiq Taif.pdf",

  // Add as many photos as you like in /public/images/profile/ — the hero gallery reads this list.
  // Add 1 to 4 photos. The Hero arranges them as a collage, in this order:
  // 1 = large main photo, 2 = top right, 3 = bottom left, 4 = bottom right.
  // Put the files in /public/images/profile/. Delete the lines for photos you don't have.
  profileImages: [
    {
      src: "/images/profile/profile-01.jpg",
      alt: { en: "Portrait of Md. Tashfiq Alam Taif", bn: "মোঃ তাশফিক আলম তাঈফের প্রতিকৃতি" },
    },
    {
      src: "/images/profile/profile-02.jpeg",
      alt: { en: "Md. Tashfiq Alam Taif, photo 2", bn: "মোঃ তাশফিক আলম তাঈফ, ছবি ২" },
    },
    {
      src: "/images/profile/profile-05.jpeg",
      alt: { en: "Md. Tashfiq Alam Taif, photo 3", bn: "মোঃ তাশফিক আলম তাঈফ, ছবি ৩" },
    },
    {
      src: "/images/profile/profile04.jpeg",
      alt: { en: "Md. Tashfiq Alam Taif, photo 4", bn: "মোঃ তাশফিক আলম তাঈফ, ছবি ৪" },
    },
  ] satisfies GalleryImage[],
};