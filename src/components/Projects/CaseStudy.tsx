import { screenshotUrl } from "./screenshotUrl";
import { useState, type RefObject } from "react";
import type { Project } from "../../types";
import ProjectArt from "./ProjectArt";
import "./CaseStudy.css";

type View = keyof Project["screenshots"];

const views = [
  { id: "desktop", label: "Escritorio", width: 1440, height: 900 },
  { id: "mobile", label: "Móvil", width: 390, height: 844 },
] as const;

export function ProjectScreenshot({ project, view }: { project: Project; view: View }) {
  const { width, height } = view === "mobile" ? views[1] : views[0];
  const src = screenshotUrl(project.slug, view);

  return (
    <a
      className="project-shot"
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ampliar captura de ${project.title} en otra pestaña`}
    >
      <img
        src={src}
        alt={project.screenshots[view]}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
      <span aria-hidden="true">↗</span>
    </a>
  );
}

interface CaseStudyProps {
  project: Project;
  dialogRef: RefObject<HTMLDialogElement | null>;
}

export default function CaseStudy({ project, dialogRef }: CaseStudyProps) {
  const [view, setView] = useState<View>("desktop");
  const { title, period, slug, study } = project;

  return (
    <dialog
      className="case"
      ref={dialogRef}
      aria-labelledby={`case-${slug}`}
      onClose={() => setView("desktop")}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="case__inner">
        <header className="case__header">
          {project.art && <ProjectArt kind={project.art} />}
          <div>
            <p className="project-meta">
              {period ?? (project.category === "training" ? "Proyecto de formación" : "Cliente")}
            </p>
            <h2 id={`case-${slug}`}>{title}</h2>
          </div>
          <button
            type="button"
            className="case__close"
            aria-label="Cerrar caso de estudio"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
        </header>
        <div className="case__body">
          <div className="case__gallery">
            <div className="case__tabs" role="group" aria-label="Vista de la captura">
              {views.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => setView(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <figure data-view={view}>
              <ProjectScreenshot project={project} view={view} />
              <figcaption aria-live="polite">{project.screenshots[view]}</figcaption>
            </figure>
          </div>
          <div className="case__story">
            <h3>El reto</h3>
            <p>{study.challenge}</p>
            <h3>Cómo lo resolví</h3>
            <p>{study.solution}</p>
            <h3>Resultado</h3>
            <p>{study.result}</p>
            <a
              className="btn btn--primary"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver demo ↗
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
