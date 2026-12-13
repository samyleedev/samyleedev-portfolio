import Image from "next/image";
import { useRef } from "react";
import { useScroll } from "../hooks/useScroll";
import { useT } from "../hooks/useT";
import Rich from "./Rich";
import photo from "../public/images/samy.png";

const PARALLAX = -0.08; // la photo défile un peu moins vite que le texte

export default function About() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useScroll((y) => {
    photoRef.current!.style.translate = `0 ${(y - sectionRef.current!.offsetTop) * PARALLAX}px`;
  });

  return (
    <section id="whoami" ref={sectionRef} className="section">
      <div className="grid grid-cols-[300px_1fr] items-center gap-14 max-[760px]:grid-cols-1 max-[760px]:gap-7">
        <div ref={photoRef} className="relative will-change-transform max-[760px]:mx-auto max-[760px]:max-w-[220px]">
          <div className="reveal">
            <Image src={photo} alt={t.about.photoAlt} sizes="(max-width: 760px) 220px, 300px" className="portrait" priority={false} />
            <span className="photo-note">{t.about.photoNote}</span>
          </div>
        </div>
        <div>
          <h2 className="section-title reveal">{t.about.title}</h2>
          {t.about.paragraphs.map((parts, i) => (
            <p key={i} className={i > 0 ? "lead reveal mt-3.5" : "lead reveal"}>
              <Rich parts={parts} />
            </p>
          ))}
          <ul className="mt-7 border-t border-line">
            {t.about.facets.map(({ title, text }) => (
              <li
                key={title}
                className="reveal flex items-baseline gap-[18px] border-b border-line py-[13px] text-[15px] max-[760px]:flex-col max-[760px]:gap-0.5"
              >
                <b className="flex-[0_0_150px] font-medium tracking-[-0.01em] max-[760px]:flex-none">{title}</b>
                <span className="text-muted">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
