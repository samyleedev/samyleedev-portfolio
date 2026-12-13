import { useT } from "../hooks/useT";

export default function Projects() {
  const t = useT();
  return (
    <section id="projects" className="section">
      <h2 className="section-title reveal">{t.projects.title}</h2>
      <div className="card reveal mt-7 px-[18px] py-8 text-center">
        <p className="text-[17px] font-bold tracking-[-0.02em]">{t.projects.soonTitle}</p>
        <p className="mt-1.5 text-[13px] leading-[1.55] text-muted">
          {t.projects.soonText}
        </p>
      </div>
    </section>
  );
}
