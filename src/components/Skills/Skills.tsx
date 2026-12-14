import { useState } from "react";
import { SKILLS_DATA } from "../../data/portfolioData";
import TechnologyLogo from "../icons/TechnologyLogo";
import "./Skills.css";

export default function Skills() {
  const [selected, setSelected] = useState(SKILLS_DATA[0]);

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section__label">
        Tecnologías
      </h2>
      <div className="skills__summary">
        {SKILLS_DATA.map(({ category, items }) => (
          <p key={category}>
            <strong>{category}</strong> · {items.join(", ")}
          </p>
        ))}
      </div>
      <div className="filters skills__filters" role="group" aria-label="Categorías de tecnologías">
        {SKILLS_DATA.map((group) => (
          <button
            key={group.category}
            aria-pressed={selected === group}
            aria-controls="skills-list"
            onClick={() => setSelected(group)}
          >
            {group.category}
          </button>
        ))}
      </div>
      <ul
        className="technology-grid skills__list"
        id="skills-list"
        aria-live="polite"
        aria-label={selected.category}
      >
        {selected.items.map((name) => (
          <li key={name}>
            <TechnologyLogo name={name} showName />
          </li>
        ))}
      </ul>
    </section>
  );
}
