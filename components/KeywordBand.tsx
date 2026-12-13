import { Fragment, useRef } from "react";
import { useScroll } from "../hooks/useScroll";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useT } from "../hooks/useT";

const EDGE = 80; // px de marge avant le premier mot et après le dernier

// Deux lignes de mots-clés qui défilent en sens opposés pendant que le bandeau traverse l'écran.
export default function KeywordBand() {
  const reduced = usePrefersReducedMotion();
  const t = useT();
  const bandRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useScroll((y) => {
    if (reduced) return;
    const band = bandRef.current!;
    const h = window.innerHeight;
    // 0 quand le bandeau entre par le bas de l'écran, 1 quand il sort par le haut
    const progress = Math.min(1, Math.max(0, (h - (band.offsetTop - y)) / (h + band.offsetHeight)));
    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      const span = Math.max(0, row.scrollWidth - band.clientWidth + 2 * EDGE);
      const k = i === 0 ? progress : 1 - progress;
      row.style.transform = `translateX(${EDGE - k * span}px)`;
    });
  });

  return (
    <div ref={bandRef} className="keyword-band" aria-label={t.keywords.label}>
      {t.keywords.rows.map((words, i) => (
        <div key={i} ref={(el) => void (rowRefs.current[i] = el)} className={i === 1 ? "outline" : ""}>
          {words.map((word, j) => (
            <Fragment key={word}>
              {j > 0 && <i aria-hidden>✦</i>}
              {word}
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
