import { CLIENT_PROJECTS } from "../../data/portfolioData";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <h2 className="section__label" id="experience-title">
        Experiencia profesional
      </h2>
      <ol className="timeline">
        <li>
          <p className="timeline__period">Mar. 2026 – oct. 2026</p>
          <div>
            <h3>Desarrollador full stack</h3>
            <p className="timeline__company">Proyectos remunerados para clientes</p>
            <p>
              Desarrollé tres aplicaciones con React, Node.js, Express y MongoDB. Automaticé parte
              de la planificación de turnos, centralicé inscripciones deportivas y facilité el
              seguimiento de consultas de fisioterapia.
            </p>
            <div className="timeline__projects">
              {CLIENT_PROJECTS.map(({ slug, title }) => (
                <a key={slug} href={`#${slug}`}>
                  {title} <span aria-hidden="true">↑</span>
                </a>
              ))}
            </div>
          </div>
        </li>
        <li>
          <p className="timeline__period">Oct. 2018 – abr. 2026</p>
          <div>
            <h3>Encargado</h3>
            <p className="timeline__company">Five Guys</p>
            <p>
              Coordiné equipos y turnos para mantener la calidad del servicio. Utilicé herramientas
              de ofimática y el sistema de gestión de la empresa para organizar el trabajo diario y
              resolver incidencias bajo presión.
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}
