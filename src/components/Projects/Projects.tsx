import { screenshotUrl } from "./screenshotUrl";
import { mailto } from "../../utils/mailto";
import { CONTACT_EMAIL, CLIENT_PROJECTS, TRAINING_PROJECTS } from "../../data/portfolioData";
import { useRef } from "react";
import CaseStudy, { ProjectScreenshot } from "./CaseStudy";
import type { Project } from "../../types";
import TechnologyLogo from "../icons/TechnologyLogo";
import "./Projects.css";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const repositories = Object.entries(project.repositories).map(([label, href]) => (
    <a
      key={href}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card__link"
      aria-label={`${label} de ${project.title} en GitHub`}
    >
      {label} ↗
    </a>
  ));

  return (
    <article id={project.slug} className="project-card">
      <div className="project-preview">
        <div className="project-preview__bar" aria-hidden="true">
          <span />
          {new URL(project.url).hostname}
        </div>
        <ProjectScreenshot project={project} view="desktop" />
      </div>
      <div className="project-card__content">
        <p className="project-meta">
          {project.category === "client"
            ? ["Cliente", project.period].filter(Boolean).join(" · ")
            : "Proyecto de formación"}
        </p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__technologies" aria-label="Tecnologías usadas">
          {project.technologies.map((name) => (
            <li key={name}>
              <TechnologyLogo name={name} />
            </li>
          ))}
        </ul>

        <div className="project-card__links">
          <button
            type="button"
            className="btn btn--primary project-card__study"
            aria-haspopup="dialog"
            aria-label={`Ver caso de estudio de ${project.title}`}
            onClick={() => {
              dialogRef.current?.showModal();
              dialogRef.current?.scrollTo(0, 0);
            }}
          >
            Ver caso de estudio →
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link"
            aria-label={`Ver demo de ${project.title}`}
          >
            Ver demo ↗
          </a>
        </div>

        <div className="project-card__links project-card__code">
          {project.requiresAccess ? (
            <>
              <a
                href={mailto(CONTACT_EMAIL, `Solicitud de acceso al código de ${project.title}`)}
                className="project-card__link"
                aria-label={`Solicitar acceso al código de ${project.title}`}
              >
                Solicitar acceso
              </a>
              <details className="project-card__access">
                <summary>Código con acceso previo</summary>
                <div className="project-card__links">{repositories}</div>
              </details>
            </>
          ) : repositories.length ? (
            repositories
          ) : (
            <a
              className="project-card__link"
              href={screenshotUrl(project.slug, "mobile")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver captura móvil de ${project.title}`}
            >
              Captura móvil ↗
            </a>
          )}
        </div>
      </div>
      <CaseStudy project={project} dialogRef={dialogRef} />
    </article>
  );
}

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="projects__grid">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}

const featured = TRAINING_PROJECTS.slice(0, 3);
const additional = TRAINING_PROJECTS.slice(featured.length);

export default function Projects() {
  return (
    <>
      <section id="projects" className="section" aria-labelledby="projects-title">
        <h2 id="projects-title" className="section__label">
          Proyectos para clientes
        </h2>
        <ProjectGrid projects={CLIENT_PROJECTS} />
      </section>
      <section id="practice" className="section" aria-labelledby="practice-title">
        <h2 id="practice-title" className="section__label">
          Proyectos de formación
        </h2>
        <ProjectGrid projects={featured} />
        {additional.length > 0 && (
          <details className="practice-more">
            <summary className="btn">
              <span>Ver los {additional.length} proyectos restantes</span>
              <span>Mostrar menos proyectos</span>
            </summary>
            <ProjectGrid projects={additional} />
          </details>
        )}
      </section>
    </>
  );
}
