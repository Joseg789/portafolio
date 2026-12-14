import { PROFILE, CLIENT_PROJECTS, TRAINING_PROJECTS } from "../../data/portfolioData";
import { CERTIFICATIONS } from "../../data/certifications";
import "./About.css";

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
        <dl>
          <div>
            <dt>Agentes de IA</dt>
            <dd>
              Patrones de diseño para crear agentes y conectarlos a herramientas mediante MCP.
            </dd>
          </div>
          <div>
            <dt>Modelos de lenguaje</dt>
            <dd>Ingeniería de prompts para LLM y generación aumentada por recuperación (RAG).</dd>
          </div>
          <div>
            <dt>Automatización con n8n</dt>
            <dd>Diseño de flujos de trabajo para conectar aplicaciones y automatizar tareas.</dd>
          </div>
          <div>
            <dt>Desarrollo web</dt>
            <dd>Creación de API con NestJS y desarrollo de aplicaciones con Next.js.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
