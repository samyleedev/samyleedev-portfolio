import { useEffect, useRef, useState } from "react";
import { useScroll } from "../hooks/useScroll";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { roles } from "../utils/data";

const PREFIX = "Développeur";
const ERASE_DELAY = 26; // ms par lettre effacée
const SCROLL_OUT_SHIFT = 140; // px de glissement des deux lignes du titre en quittant l'accueil

// frappe irrégulière, avec de temps en temps une hésitation, comme à la main
const typeDelay = () => 45 + Math.random() * 80 + (Math.random() < 0.08 ? 200 : 0);
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [typingLine2, setTypingLine2] = useState(false);
  const [showSpec, setShowSpec] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // machine à écrire : « Développeur », puis les postes en boucle
  useEffect(() => {
    if (reduced) return;
    let alive = true;
    const type = async (set: (text: string) => void, text: string) => {
      for (let i = 1; i <= text.length && alive; i++) {
        set(text.slice(0, i));
        await wait(typeDelay());
      }
    };
    (async () => {
      await wait(500);
      await type(setLine1, PREFIX);
      setTypingLine2(true);
      await wait(150);
      for (let i = 0; alive; i = (i + 1) % roles.length) {
        const current = roles[i];
        setRole(current);
        await type(setLine2, current.title);
        setShowSpec(current.main);
        await wait(current.holdMs);
        setShowSpec(false);
        for (let n = current.title.length - 1; n >= 0 && alive; n--) {
          setLine2(current.title.slice(0, n));
          await wait(ERASE_DELAY);
        }
        await wait(180);
      }
    })();
    return () => {
      alive = false;
    };
  }, [reduced]);

  // en quittant l'accueil, les deux lignes du titre glissent en sens opposés et s'effacent
  useScroll((y) => {
    if (reduced) return;
    const progress = Math.min(1, y / sectionRef.current!.offsetHeight);
    lineRefs.current.forEach((line, i) => {
      if (!line) return;
      const direction = i === 0 ? -1 : 1;
      line.style.transform = `translateX(${direction * progress * SCROLL_OUT_SHIFT}px) skewX(${-direction * progress * 8}deg)`;
      line.style.opacity = String(1 - progress * 1.1);
    });
  });

  const title1 = reduced ? PREFIX : line1;
  const title2 = reduced ? roles[0].title : line2;
  const current = reduced ? roles[0] : role;
  const caret = !reduced && <i className="caret" aria-hidden />;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-[100svh] flex-col overflow-hidden items-center justify-center px-6 pb-[9vh] text-center max-[760px]:px-5 max-[760px]:pb-[8vh]"
    >
      <p className="float-note left-[9%] top-[24%]">Architecture &amp; tests ↘</p>
      <p className="float-note right-[9%] top-[52%] [animation-delay:1.2s]">↙ code fiable &amp; maintenable</p>

      <p className="mb-1.5 font-hand text-[21px] text-muted max-[760px]:text-[19px]">Enchanté, moi c&apos;est Samy-Lee</p>

      <h1
        className="mb-[22px] text-[76px] font-bold leading-[0.92] tracking-[-0.055em] max-[760px]:mb-[18px] max-[760px]:text-[clamp(46px,13.5vw,76px)]"
      >
        {/* texte réel servi aux moteurs et aux lecteurs d'écran ; la machine à écrire n'est qu'un affichage */}
        <span className="sr-only">Samy-Lee, développeur fullstack au Pays basque</span>
        <span ref={(el) => void (lineRefs.current[0] = el)} aria-hidden className="block min-h-[0.95em] will-change-transform">
          {title1}
          {!typingLine2 && caret}
        </span>
        <span ref={(el) => void (lineRefs.current[1] = el)} aria-hidden className="block min-h-[0.95em] text-acc will-change-transform">
          <span className="relative inline-block">
            <b className={current.main ? "title-shine" : "title-outline"}>{title2}</b>
            {typingLine2 && caret}
            {/* texte de l'annotation dans le CSS : décoratif, il ne doit pas compter dans le titre lu par Google */}
            <em className={`title-spec ${showSpec || (reduced && current.main) ? "on" : ""}`} />
          </span>
        </span>
      </h1>

      <p className="mx-auto mb-5 max-w-[440px] leading-relaxed text-muted max-[760px]:max-w-[34ch] max-[760px]:text-[15.5px]">
        Je conçois des applications solides, du besoin au déploiement. L&apos;IA accélère mon travail, le génie logiciel le
        rend fiable.
      </p>

      <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-muted">
        <span aria-hidden className="size-1.5 rounded-full bg-acc" />
        Pays basque · Disponible en CDI &amp; freelance
      </p>

      <a href="#contact" className="glow-button">
        <i aria-hidden />
        <span>Contactez-moi</span>
      </a>

      <p className="absolute bottom-[22px] text-xs uppercase tracking-[0.12em] text-muted">↓ défile</p>
    </section>
  );
}
