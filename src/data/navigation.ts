export const navIds = [
  "home",
  "about",
  "expertise",
  "skills",
  "experience",
  "projects",
  "education",
  "achievements",
  "contact",
] as const;

export type NavId = (typeof navIds)[number];