import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";

export const locales = ["fr", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export type Messages = typeof fr;

export const messages: Record<Locale, Messages> = { fr, en, es };

// texte avec des passages en gras, sans HTML : ["Développeur ", { b: "fullstack" }, ", j'interviens…"]
export type Rich = (string | { b: string })[];
