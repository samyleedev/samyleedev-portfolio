import { useRouter } from "next/router";
import { type Locale, messages } from "../locales";

// textes de la langue de la page (/, /en, /es) ; français si la langue est inconnue
export function useT() {
  const { locale } = useRouter();
  return messages[locale as Locale] ?? messages.fr;
}
