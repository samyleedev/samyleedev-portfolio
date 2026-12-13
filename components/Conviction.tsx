import { useT } from "../hooks/useT";
import Rich from "./Rich";

export default function Conviction() {
  const t = useT();
  return (
    <section id="conviction" className="section">
      <p className="kicker reveal">{t.conviction.kicker}</p>
      <h2 className="section-title reveal">
        {t.conviction.titleLine1}
        <br />
        <span>{t.conviction.titleLine2}</span>
      </h2>
      <p className="lead reveal">
        <Rich parts={t.conviction.lead} />
      </p>
      <div className="mt-9 grid grid-cols-2 gap-3.5 max-[760px]:grid-cols-1">
        {t.conviction.pillars.map(({ title, text }, i) => (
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
