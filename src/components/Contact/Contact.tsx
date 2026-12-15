import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, PROFILE, SOCIAL_PROFILES } from "../../data/portfolioData";
import { socialIcons } from "../icons/socialIcons";
import WhatsAppIcon from "../icons/WhatsAppIcon";
import ContactForm from "../ContactForm";
import plane from "./plane.svg";
import "./Contact.css";

function ContactEmail() {
  const [feedback, setFeedback] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setFeedback("Correo copiado");
    } catch {
      setFeedback("Selecciona la dirección para copiarla manualmente.");
    }
  }

  return (
    <div className="contact__email">
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      <button aria-label="Copiar correo" title="Copiar correo" onClick={copyEmail}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="13" height="13" rx="3" />
          <path d="M5 16H4q-1 0-1-2V5q0-2 2-2h9q2 0 2 2" />
        </svg>
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}

export default function Contact() {
  const [isFormOpen, setFormOpen] = useState(false);
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="contact">
        <div>
          <p className="status-label">Contacto</p>
          <h2 id="contact-title">
            ¿Trabajamos <span>juntos?</span>
          </h2>
          <p className="contact__intro">
            Cuéntame qué quieres construir o qué perfil buscas para tu equipo.
          </p>
          <div className="actions">
            <button
              className="btn btn--primary"
              aria-haspopup="dialog"
              onClick={() => setFormOpen(true)}
            >
              <socialIcons.mail /> Escribir mensaje
            </button>
            <a
              className="btn contact__call"
              href={`tel:${CONTACT_PHONE.replaceAll(" ", "")}`}
              aria-label={`Llamar al ${CONTACT_PHONE}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.2.4 2.4.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.44a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.6a1 1 0 0 1-.24 1Z" />
              </svg>
              Llamar
            </a>
            <a
              className="btn contact__cv"
              href={`${import.meta.env.BASE_URL}${PROFILE.cv}`}
              download="CV_Jose_Sanchez.pdf"
            >
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" fill="none" />
              </svg>
              Descargar CV (PDF)
            </a>
          </div>
          <div className="actions contact__profiles">
            {SOCIAL_PROFILES.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon];
              return (
                <a
                  className="contact__profile"
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon /> {label} <span aria-hidden="true">↗</span>
                </a>
              );
            })}
            <a
              className="contact__profile contact__whatsapp"
              href={`https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon /> WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ContactEmail />
        </div>
        <img className="contact__plane" src={plane} alt="" width="330" height="270" />
      </div>
      <ContactForm isOpen={isFormOpen} onClose={() => setFormOpen(false)} />
    </section>
  );
}
