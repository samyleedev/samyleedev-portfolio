import Image from "next/image";
import { projects } from "../utils/data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title reveal">Mes projets</h2>
      <div className="mt-7 grid grid-cols-2 gap-3.5 max-[760px]:grid-cols-1 max-[760px]:gap-3">
        {projects.map(({ title, description, tags, image, url, github, wide }) => (
          <article
            key={title}
            className={`card reveal overflow-hidden ${wide ? "col-span-2 grid grid-cols-[1.2fr_1fr] max-[760px]:col-span-1 max-[760px]:grid-cols-1" : ""}`}
          >
            <Image
              src={image}
              alt={`Aperçu de ${title}`}
              sizes="(max-width: 760px) 100vw, 520px"
              className={`w-full object-cover object-top max-[760px]:h-[180px] ${wide ? "h-full min-h-[180px]" : "h-[130px]"}`}
            />
            <div className="px-[18px] py-4">
              <h3 className="mb-1.5 text-[17px] font-bold tracking-[-0.02em]">{title}</h3>
              <p className="mb-2.5 text-[13px] leading-[1.55] text-muted">{description}</p>
              <p className="text-xs text-acc">{tags.join(" · ")}</p>
              <div className="mt-3.5 flex gap-4 text-[13px] font-medium">
                <a href={url} target="_blank" rel="noopener noreferrer" className="project-link">
                  Voir le site ↗
                </a>
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer" className="project-link">
                    Code ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
