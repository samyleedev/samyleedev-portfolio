import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useScroll } from "../hooks/useScroll";
import { useT } from "../hooks/useT";
import { locales } from "../locales";
import { navLinks, socials } from "../utils/data";

const PILL_AFTER = 40; // px de défilement avant que la barre devienne une pilule
const SPY_LINE = 0.45; // une section devient active quand son haut passe à 45 % de l'écran

function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { href: socials.github, label: "GitHub", Icon: FaGithub },
    { href: socials.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  ];
  return (
    <div className={`flex gap-1 ${className}`}>
      {links.map(({ href, label, Icon }) =>
        href ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-white"
          >
            <Icon size={17} aria-hidden />
          </a>
        ) : null,
      )}
    </div>
  );
}

// FR · EN · ES : chaque langue a sa propre adresse (/, /en, /es)
function LanguageSwitch({ className = "", onPick }: { className?: string; onPick?: () => void }) {
  const t = useT();
  const { locale } = useRouter();
  return (
    <div role="group" aria-label={t.nav.language} className={`flex text-xs font-medium ${className}`}>
      {locales.map((code) => (
        <Link
          key={code}
          href="/"
          locale={code}
          hrefLang={code}
          lang={code}
          aria-current={code === locale ? "page" : undefined}
          onClick={onPick}
          className={`rounded-full px-2 py-2 uppercase transition-colors hover:text-white ${code === locale ? "text-white" : "text-muted"}`}
        >
          {code}
        </Link>
      ))}
    </div>
  );
}

export default function Nav() {
  const t = useT();
  const [pill, setPill] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useScroll((y) => {
    const h = window.innerHeight;
    const max = document.documentElement.scrollHeight - h;
    setPill(y > PILL_AFTER);
    progressRef.current!.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    let current: string | null = null;
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section && section.offsetTop - h * SPY_LINE <= y) current = id;
    }
    // dans la section contact, c'est le bouton « Me contacter » qui la représente
    const contact = document.getElementById("contact");
    if (y > max - 4 || (contact && contact.offsetTop - h * SPY_LINE <= y)) current = null;
    setActive(current);
  });

  // Échap ferme le menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // l'indicateur glisse sous le lien de la section active
  useLayoutEffect(() => {
    const indicator = indicatorRef.current!;
    const link = active ? linksRef.current!.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    indicator.style.opacity = link ? "1" : "0";
    if (link) {
      indicator.style.left = `${link.offsetLeft}px`;
      indicator.style.width = `${link.offsetWidth}px`;
    }
  }, [active]);

  return (
    <nav className="pointer-events-none sticky top-0 z-50 px-5 py-3.5 text-sm" data-open={open}>
      <div className={`nav-bar ${pill ? "nav-pill" : ""}`}>
        <a href="#top" aria-label={t.nav.backToTop} className="shrink-0 text-base font-bold tracking-tight">
          <span className="logo-caret">_</span>SamyLeeDev
        </a>

        <div ref={linksRef} className="relative ml-auto flex gap-0.5 rounded-full p-1 max-[860px]:hidden">
          <span ref={indicatorRef} className="nav-indicator" />
          {navLinks.map(({ id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative rounded-full px-3.5 py-2 transition-colors hover:text-white ${active === id ? "text-white" : "text-muted"}`}
            >
              {t.nav.links[id]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 max-[860px]:ml-auto">
          <SocialLinks className="max-[860px]:hidden" />
          <LanguageSwitch className="max-[860px]:hidden" />
          <a href="#contact" className="nav-cta max-[860px]:hidden">
            {t.nav.contactCta}<span aria-hidden>→</span>
          </a>
          <button
            type="button"
            className="burger min-[861px]:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>

        <span ref={progressRef} className="nav-progress" />
      </div>

      <div id="menu" className="menu-overlay" aria-hidden={!open}>
        <div className="flex flex-col gap-1.5">
          {[...navLinks.map(({ id }) => ({ id, label: t.nav.links[id] })), { id: "contact", label: t.nav.contact }].map(({ id, label }, i) => (
            <a key={id} href={`#${id}`} className="menu-link" onClick={() => setOpen(false)}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center justify-between text-[13px] text-white/50">
          <span>{t.nav.location}</span>
          <div className="flex items-center gap-1">
            <LanguageSwitch onPick={() => setOpen(false)} />
            <SocialLinks />
          </div>
        </div>
      </div>
    </nav>
  );
}
