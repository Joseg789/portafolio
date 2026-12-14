export const contactFields = [
  { name: "name", label: "Nombre", placeholder: "Tu nombre" },
  { name: "email", label: "Email", placeholder: "tu@email.com" },
  { name: "subject", label: "Asunto", placeholder: "¿Sobre qué quieres hablar?" },
  { name: "message", label: "Mensaje", placeholder: "Cuéntame tu proyecto o idea..." },
] as const;

export type FieldName = (typeof contactFields)[number]["name"];
export const fieldLimits: Record<FieldName, number> = {
  name: 100,
  email: 254,
  subject: 150,
  message: 1500,
};

export type ContactValues = Record<FieldName, string>;
export type FormErrors = Partial<ContactValues>;

export function validateContact(values: ContactValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = "El nombre es obligatorio";
  else if (name.length < 2) errors.name = "Mínimo 2 caracteres";

  if (!email) errors.email = "El email es obligatorio";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Formato de email inválido";

  if (!values.subject.trim()) errors.subject = "El asunto es obligatorio";

  if (!message) errors.message = "El mensaje es obligatorio";
  else if (message.length < 10) errors.message = "Mínimo 10 caracteres";

  for (const { name: field } of contactFields) {
    if (values[field].length > fieldLimits[field]) {
      errors[field] = `Máximo ${fieldLimits[field]} caracteres`;
    } else if (field !== "message" && /[\r\n]/.test(values[field])) {
      errors[field] = "Usa una sola línea";
    }
  }

  return errors;
}

export function formatMessage({ name, email, message }: ContactValues) {
  return `${message.trim()}\n\n${name.trim()} · ${email.trim()}`;
}
