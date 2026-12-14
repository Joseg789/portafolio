import { PROFILE } from "../../data/portfolioData";
import HeroMotion from "./HeroMotion";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero section" aria-labelledby="name">
      <div className="hero__copy">
        <div className="hero__meta">
          <p className="status-label">{PROFILE.tag}</p>
          <p className="hero__location">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {PROFILE.location}
          </p>
        </div>
        <h1 id="name">
          {PROFILE.firstName} <span>{PROFILE.lastName}</span>
        </h1>
        <p className="hero__role">
          Desarrollador <strong>full stack</strong>
        </p>
        <p className="hero__intro">
          Creo aplicaciones con React, TypeScript y Node.js para simplificar el trabajo diario de
          los equipos.
        </p>
        <div className="actions">
          <a className="btn btn--primary" href="#projects">
            Ver proyectos <span aria-hidden="true">↓</span>
          </a>
          <a className="btn" href="#contact">
            Contactar <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
