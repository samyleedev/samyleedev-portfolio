import type { CSSProperties } from "react";
import { techCategories } from "../utils/data";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="kicker reveal">Boîte à outils</p>
      <h2 className="section-title reveal">
        Des outils variés,
        <br />
        <span>choisis pour le besoin.</span>
      </h2>
      <div className="mt-8 grid grid-cols-4 gap-3.5 max-[760px]:grid-cols-2 max-[760px]:gap-2.5 max-[380px]:grid-cols-1">
        {techCategories.map(({ name, items }) => (
          <div key={name} className="card reveal px-[18px] pb-5 pt-[18px] max-[760px]:px-3.5 max-[760px]:py-4">
            <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-acc">{name}</h3>
            <ul className="grid gap-[11px]">
              {items.map(({ label, Icon, color }) => (
                <li
                  key={label}
                  className="tech-item flex items-center gap-2.5 whitespace-nowrap text-sm max-[760px]:gap-2 max-[760px]:text-[13.5px]"
                  style={{ "--brand-color": color } as CSSProperties}
                >
                  <Icon size={18} aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
