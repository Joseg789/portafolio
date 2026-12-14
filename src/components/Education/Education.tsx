import { useState } from "react";
import { CERTIFICATIONS } from "../../data/certifications";
import "./Education.css";

const issuers = ["Todas", ...new Set(CERTIFICATIONS.map(({ issuer }) => issuer))];
const previewCount = 6;
const monthYear = new Intl.DateTimeFormat("es-ES", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function Certifications() {
  const [selected, setSelected] = useState("Todas");
  const [expanded, setExpanded] = useState(false);
  const matches =
    selected === "Todas"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter(({ issuer }) => issuer === selected);

  return (
    <>
      <h3 className="education__heading">
        Certificaciones <span>{CERTIFICATIONS.length}</span>
      </h3>
      <div
        role="group"
        aria-label="Filtrar certificaciones por entidad"
        className="filters certificates__filters"
      >
        {issuers.map((issuer) => (
          <button
            key={issuer}
            type="button"
            aria-controls="certificates"
            aria-pressed={selected === issuer}
            onClick={() => {
              setSelected(issuer);
              setExpanded(false);
            }}
          >
            {issuer}
          </button>
        ))}
      </div>
      <ul id="certificates" className="certificates" aria-live="polite">
        {matches.map(({ title, issuer, date, url }, index) => (
          <li
            key={url}
            className={!expanded && index >= previewCount ? "certificates__extra" : undefined}
          >
            <a href={url} target="_blank" rel="noopener noreferrer" data-issuer={issuer}>
              <svg
                aria-hidden="true"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M8 13 6 22l6-3 6 3-2-9" />
                <circle cx="12" cy="8" r="7" />
                <path d="m9 8 2 2 4-4" />
              </svg>
              <span>
                <strong>{title}</strong>
                <small>
                  {issuer} · <time dateTime={date}>{monthYear.format(new Date(date))}</time>
                </small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      {matches.length > previewCount && (
        <button
          className="btn certificates__toggle"
          type="button"
          aria-controls="certificates"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Mostrar menos" : `Ver las ${matches.length} certificaciones`}{" "}
          <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
        </button>
      )}
    </>
  );
}

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <h2 className="section__label" id="education-title">
        Formación
      </h2>
      <div className="education__studies">
        <article>
          <p>The Bridge · 2025–2026</p>
          <h3>Bootcamp de Desarrollo Web Full Stack + IA</h3>
          <p>
            Desarrollo de interfaces, servicios backend y aplicaciones web con inteligencia
            artificial.
          </p>
        </article>
        <article>
          <p>Universidad de Carabobo · 2010–2014</p>
          <h3>Ciencias de la Computación</h3>
          <p>
            Estudios no finalizados. Cursé algoritmos, estructuras de datos, programación orientada
            a objetos, bases de datos y sistemas operativos.
          </p>
        </article>
      </div>
      <p className="education__courses">
        <strong>Formación complementaria</strong> · NestJS y Next.js (Udemy) y Ultimate IA (Hola
        Mundo).
      </p>
      <Certifications />
    </section>
  );
}
