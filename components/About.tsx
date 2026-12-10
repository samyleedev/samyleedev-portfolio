import Image from "next/image";
import { useRef } from "react";
import { useScroll } from "../hooks/useScroll";
import { facets } from "../utils/data";
import photo from "../public/images/samy.png";

const PARALLAX = -0.08; // la photo défile un peu moins vite que le texte

export default function About() {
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
            <Image src={photo} alt="Samy-Lee Levy, développeur fullstack au Pays basque" sizes="(max-width: 760px) 220px, 300px" className="portrait" priority={false} />
            <span className="photo-note">c&apos;est moi ↙</span>
          </div>
        </div>
        <div>
          <h2 className="section-title reveal">Qui suis-je ?</h2>
          <p className="lead reveal">
            Développeur <b>fullstack</b>, j&apos;interviens sur toute la vie d&apos;un logiciel : comprendre le besoin,
            concevoir l&apos;architecture, construire, livrer, puis faire évoluer, en gardant toujours en tête
            l&apos;utilisateur final. Titulaire de deux titres professionnels, en <b>développement</b> et en{" "}
            <b>conception d&apos;applications</b>.
          </p>
          <p className="lead reveal mt-3.5">
            Ce qui me définit, c&apos;est la <b>polyvalence</b>. Changer de langage, de framework ou de domaine ne me
            freine pas : les outils passent, les fondamentaux restent. C&apos;est la solution qui s&apos;adapte au besoin,
            pas l&apos;inverse.
          </p>
          <p className="lead reveal mt-3.5">
            Basé à Ciboure, je travaille partout au <b>Pays basque</b>, d&apos;Hendaye à Bayonne en passant par
            Saint-Jean-de-Luz, Biarritz et Anglet, ou en télétravail. Disponible dès maintenant pour un <b>CDI</b>, et
            ouvert aux <b>missions freelance</b> en parallèle.
          </p>
          <ul className="mt-7 border-t border-line">
            {facets.map(({ title, text }) => (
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
