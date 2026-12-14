import assert from "node:assert/strict";
import test from "node:test";
import {
  fieldLimits,
  validateContact,
  formatMessage,
} from "../src/components/ContactForm/contactFields.ts";
import { mailto } from "../src/utils/mailto.ts";

const valid = {
  name: "Ana",
  email: "ana+web@example.org",
  subject: "Diseño & desarrollo",
  message: "Hola, ¿hablamos?\nProyecto #1",
};

test("los campos obligatorios rechazan espacios en blanco", () => {
  const empty = { name: "  ", email: "", subject: " ", message: "\n" };
  assert.deepEqual(Object.keys(validateContact(empty)), Object.keys(empty));
});

test("valida la longitud del nombre y mensaje tras eliminar espacios", () => {
  const errors = validateContact({ ...valid, name: " A ", message: " 123456789 " });
  assert.deepEqual(Object.keys(errors), ["name", "message"]);
  assert.deepEqual(validateContact({ ...valid, name: "Al", message: "1234567890" }), {});
});

test("rechaza direcciones incompletas y admite alias de correo", () => {
  assert.ok(validateContact({ ...valid, email: "ana@" }).email);
  assert.deepEqual(validateContact(valid), {});
});

test("el borrador conserva saltos de línea, acentos y caracteres especiales", () => {
  const url = new URL(mailto("contact@example.org", valid.subject, formatMessage(valid)));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "contact@example.org");
  assert.equal(url.searchParams.get("subject"), valid.subject);
  assert.equal(url.searchParams.get("body"), valid.message + "\n\nAna · ana+web@example.org");
});

test("las solicitudes de acceso solo incluyen el asunto", () => {
  const url = new URL(mailto("contact@example.org", "Acceso al código & revisión"));
  assert.deepEqual([...url.searchParams], [["subject", "Acceso al código & revisión"]]);
});

test("los campos de una línea rechazan saltos y el mensaje admite párrafos", () => {
  for (const field of ["name", "email", "subject"]) {
    assert.ok(validateContact({ ...valid, [field]: "Una\nOtra" })[field]);
  }
  assert.equal(validateContact(valid).message, undefined);
  const draft = new URL(mailto("contact@example.org", "Una\r\nOtra"));
  assert.equal(draft.searchParams.get("subject"), "Una Otra");
});

test("la validación respeta el límite de cada campo", () => {
  for (const [field, length] of Object.entries(fieldLimits)) {
    assert.ok(validateContact({ ...valid, [field]: "a".repeat(length + 1) })[field]);
  }
});
