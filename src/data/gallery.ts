import type { Localized } from "@/lib/i18n";
import type { GalleryImage } from "@/types";

export type GalleryCategoryId =
  | "university"
  | "nit"
  | "lab"
  | "cp"
  | "contest"
  | "design"
  | "office"
  | "academic"
  | "certificates";

export const galleryCategoryIds: GalleryCategoryId[] = [
  "university",
  "nit",
  "lab",
  "cp",
  "contest",
  "design",
  "office",
  "academic",
  "certificates",
];

export type GalleryRatio = "landscape" | "portrait" | "square";

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  ratio: GalleryRatio;
  image: GalleryImage;
}

const item = (
  category: GalleryCategoryId,
  file: string,
  ratio: GalleryRatio,
  en: string,
  bn: string,
): GalleryItem => {
  const text: Localized = { en, bn };
  return {
    id: file,
    category,
    ratio,
    image: { src: `/images/gallery/${file}`, alt: text, caption: text },
  };
};

export const galleryItems: GalleryItem[] = [
  item("university", "university-life-01.jpg", "landscape", "University life", "বিশ্ববিদ্যালয় জীবন"),
  item("university", "university-life-02.jpg", "portrait", "University life", "বিশ্ববিদ্যালয় জীবন"),
  item("nit", "nit-teaching-01.jpg", "landscape", "Teaching at NIT", "NIT-তে শিক্ষকতা"),
  item("nit", "nit-teaching-02.jpg", "square", "Teaching at NIT", "NIT-তে শিক্ষকতা"),
  item("lab", "computer-lab-01.jpg", "portrait", "Computer lab activities", "কম্পিউটার ল্যাবের কার্যক্রম"),
  item("lab", "computer-lab-02.jpg", "landscape", "Computer lab activities", "কম্পিউটার ল্যাবের কার্যক্রম"),
  item("cp", "competitive-programming-01.jpg", "landscape", "Competitive programming", "কম্পিটিটিভ প্রোগ্রামিং"),
  item("contest", "programming-contest-01.jpg", "portrait", "Programming contest", "প্রোগ্রামিং কনটেস্ট"),
  item("contest", "programming-contest-02.jpg", "landscape", "Programming contest", "প্রোগ্রামিং কনটেস্ট"),
  item("design", "graphic-design-work-01.jpg", "square", "Graphic design work", "গ্রাফিক ডিজাইনের কাজ"),
  item("office", "office-activities-01.jpg", "landscape", "Office activities", "অফিসের কার্যক্রম"),
  item("academic", "academic-moments-01.jpg", "portrait", "Academic moments", "একাডেমিক মুহূর্ত"),
  item("certificates", "certificates-achievements-01.jpg", "landscape", "Certificates & achievements", "সার্টিফিকেট ও অর্জন"),
];