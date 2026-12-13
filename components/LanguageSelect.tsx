import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useId, useRef, useState } from "react";
import { useT } from "../hooks/useT";
import { type Locale, locales } from "../locales";

// chaque langue est nommée dans sa propre langue, quelle que soit la page
const languages: Record<Locale, { name: string; flag: string }> = {
  fr: { name: "Français", flag: "fr" },
  en: { name: "English", flag: "gb" },
  es: { name: "Español", flag: "es" },
};

// drapeau rond (fichiers de public/flags, recadrés au centre)
function Flag({ locale }: { locale: Locale }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG de 300 octets : rien à optimiser
    <img
      src={`/flags/${languages[locale].flag}.svg`}
      alt=""
      width={20}
      height={20}
      className="size-5 flex-none rounded-full object-cover shadow-[0_0_0_1px_#ffffff26]"
    />
  );
}

type Props = {
  className?: string;
  up?: boolean; // liste ouverte vers le haut (bas du menu mobile)
  onPick?: () => void; // appelé quand une langue est choisie
};

// Pastille au drapeau de la langue courante ; ouvre la liste des langues, chacune à sa propre adresse (/, /en, /es).
export default function LanguageSelect({ className = "", up = false, onPick }: Props) {
  const t = useT();
  const { locale: current = "fr" } = useRouter();
  const locale = current as Locale;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId(); // deux sélecteurs dans la page : bureau et menu mobile

  // clic en dehors ou Échap : la liste se referme
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", onPointer);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onPointer);
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={`${t.nav.language} : ${languages[locale].name}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className="grid size-9 place-items-center rounded-full border border-white/[0.08] bg-white/5 transition-colors hover:bg-white/10"
      >
        <Flag locale={locale} />
      </button>

      {open && (
        <ul
          id={listId}
          className={`absolute right-0 z-20 min-w-[170px] rounded-2xl border border-white/[0.09] bg-[#15171dee] p-1.5 text-sm shadow-[0_18px_50px_-12px_#000000cc,inset_0_1px_0_#ffffff0d] backdrop-blur-xl ${up ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]"}`}
        >
          {locales.map((code) => (
            <li key={code}>
              <Link
                href="/"
                locale={code}
                hrefLang={code}
                lang={code}
                aria-current={code === locale ? "page" : undefined}
                onClick={() => {
                  setOpen(false);
                  onPick?.();
                }}
                className={`flex items-center gap-2.5 rounded-[10px] px-2.5 py-[9px] transition-colors hover:bg-white/[0.06] hover:text-white ${code === locale ? "bg-white/[0.06] text-white" : "text-white/75"}`}
              >
                <Flag locale={code} />
                {languages[code].name}
                <span className="ml-auto text-[11px] uppercase tracking-[0.08em] text-white/35">{code}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
