import type { Localized } from "@/lib/i18n";

export interface GalleryImage {
  /** Path inside /public, e.g. "/images/nit/computer-lab-01.jpg" */
  src: string;
  alt: Localized;
  caption?: Localized;
}

export interface ExternalLink {
  label: string;
  /** Leave empty ("") until you have the real link; the UI hides empty links. */
  url: string;
}