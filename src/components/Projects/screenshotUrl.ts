import type { Project } from "../../types";

export function screenshotUrl(slug: string, view: keyof Project["screenshots"]) {
  return `${import.meta.env.BASE_URL}proyectos/${slug}${view === "mobile" ? "-movil" : ""}.jpg`;
}
