import { useState, useEffect, useRef, type SubmitEvent, type MouseEvent } from "react";
import {
  contactFields,
  fieldLimits,
  validateContact,
  formatMessage,
  type ContactValues,
  type FieldName,
  type FormErrors,
} from "./contactFields";
import { mailto } from "../../utils/mailto";
import { CONTACT_EMAIL } from "../../data/portfolioData";
import "./ContactForm.css";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_FORM: ContactValues = { name: "", email: "", subject: "", message: "" };

export default function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function updateField(name: FieldName, value: string) {
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateContact(formData);
    const firstInvalid = contactFields.find((field) => validationErrors[field.name]);
    if (firstInvalid) {
      setErrors(validationErrors);
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }
    window.location.href = mailto(CONTACT_EMAIL, formData.subject, formatMessage(formData));
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      className="contact-form__backdrop"
      onClick={handleBackdropClick}
      aria-labelledby="contact-form-title"
    >
      <div className="contact-form__modal">
        <div className="contact-form__header">
          <div>
            <p className="contact-form__label">// Formulario</p>
            <h2 id="contact-form-title" className="contact-form__title">
              Envíame un <span className="contact-form__title-accent">mensaje</span>
            </h2>
          </div>
          <button
            type="button"
            className="contact-form__close"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="contact-form__form">
          {contactFields.map(({ name, label, placeholder }) => {
            const id = `contact-${name}`;
            const error = errors[name];
            const props = {
              id,
              name,
              placeholder,
              required: true,
              maxLength: fieldLimits[name],
              value: formData[name],
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `${id}-error` : undefined,
            };

            return (
              <div className="contact-form__field" key={name}>
                <label htmlFor={id} className="contact-form__field-label">
                  {label}
                </label>
                {name === "message" ? (
                  <textarea
                    {...props}
                    className="contact-form__textarea"
                    rows={5}
                    onChange={(event) => updateField(name, event.target.value)}
                  />
                ) : (
                  <input
                    {...props}
                    className="contact-form__input"
                    type={name === "email" ? "email" : "text"}
                    autoComplete={name === "subject" ? undefined : name}
                    onChange={(event) => updateField(name, event.target.value)}
                  />
                )}
                {error && (
                  <span role="alert" id={`${id}-error`} className="contact-form__error">
                    {error}
                  </span>
                )}
              </div>
            );
          })}
          <p className="contact-form__hint">
            Revisa y envía el borrador en tu aplicación de correo. Si no se abre, escríbeme a{" "}
            {CONTACT_EMAIL}.
          </p>
          <button type="submit" className="contact-form__submit">
            Abrir borrador de correo ↗
          </button>
        </form>
      </div>
    </dialog>
  );
}
