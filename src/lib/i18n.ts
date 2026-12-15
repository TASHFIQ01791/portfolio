export type Lang = "bn" | "en";

/** Every piece of visible content is stored in both languages. */
export type Localized<T = string> = { en: T; bn: T };

export const langs: readonly Lang[] = ["en", "bn"];