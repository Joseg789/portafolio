import TechnologyLogo from "../icons/TechnologyLogo";
import { PROFILE, CLIENT_PROJECTS, TRAINING_PROJECTS } from "../../data/portfolioData";
import { CERTIFICATIONS } from "../../data/certifications";
import "./About.css";

const learningTopics = [
  "Agentes de IA",
  "MCP",
  "LLM",
  "Prompts",
  "RAG",
  "n8n",
  "NestJS",
  "Next.js",
] as const;

const highlights = [
  { href: "#projects", value: CLIENT_PROJECTS.length, label: "Proyectos para clientes" },
  {
    href: "#practice",
    value: TRAINING_PROJECTS.length,
    label: TRAINING_PROJECTS.length === 1 ? "Proyecto de formación" : "Proyectos de formación",
  },
  { href: "#education", value: CERTIFICATIONS.length, label: "Certificaciones" },
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <h2 className="section__label" id="about-title">
        Sobre mí
      </h2>
      <div className="about__inner">
        <div className="about__bio">
          <p className="about__location">Desarrollador full stack · {PROFILE.location}</p>
          <h3>De coordinar equipos a crear las herramientas que usan.</h3>
          <p>
            Como encargado en Five Guys, aprendí lo que implica reorganizar turnos cuando cambia la
            disponibilidad del equipo. Hoy aplico esa experiencia al desarrollo de software. Cuando
            diseño una aplicación, empiezo por entender quién la va a usar, qué decisiones necesita
            tomar y qué tareas se repiten cada día.
          </p>
          <p>
            Trabajo con React, Node.js y MongoDB. Me interesa especialmente el backend, desde el
            diseño de las API hasta la automatización de tareas repetitivas.
          </p>
          <a className="btn" href="#contact">
            Hablemos <span aria-hidden="true">↓</span>
          </a>
        </div>
        <ul className="about__highlights">
          {highlights.map(({ href, value, label }) => (
            <li key={href}>
              <a href={href}>
                <strong>{value}</strong>
                {label}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="about__learning">
        <h3>Lo que estoy aprendiendo</h3>
        <p>
          Estudio patrones para crear agentes de IA, ingeniería de prompts y automatización de
          flujos con n8n.
        </p>
        <ul className="technology-grid">
          {learningTopics.map((name) => (
            <li key={name}>
              <TechnologyLogo name={name} showName />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
