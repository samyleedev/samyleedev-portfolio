import { pillars } from "../utils/data";

export default function Conviction() {
  return (
    <section id="conviction" className="section">
      <p className="kicker reveal">Ma conviction</p>
      <h2 className="section-title reveal">
        L&apos;IA écrit vite.
        <br />
        <span>Le génie logiciel écrit juste.</span>
      </h2>
      <p className="lead reveal">
        Les assistants IA font partie de mon quotidien. Mais pour en tirer le meilleur, il faut savoir{" "}
        <b>quoi leur demander</b>, puis <b>lire, juger et corriger</b> ce qu&apos;ils produisent. Plus le code
        s&apos;écrit vite, plus les fondamentaux comptent.
      </p>
      <div className="mt-9 grid grid-cols-2 gap-3.5 max-[760px]:grid-cols-1">
        {pillars.map(({ title, text }, i) => (
          <div key={title} className="card reveal px-5 pb-[18px] pt-5">
            <small className="mb-3.5 block font-mono text-xs font-medium text-acc">
              {String(i + 1).padStart(2, "0")}
            </small>
            <b className="mb-1.5 block text-lg tracking-[-0.02em]">{title}</b>
            <p className="text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
