import { CERTIFICATIONS } from "./data/certifications";
import { renderToString } from "react-dom/server";
import App from "./App";
import { PROFILE, PROJECTS_DATA, SOCIAL_PROFILES } from "./data/portfolioData";

export function render() {
  return renderToString(<App />);
}

export function profileSchema(url?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    inLanguage: "es-ES",
    mainEntity: {
      "@type": "Person",
      name: `${PROFILE.firstName} ${PROFILE.lastName}`,
      jobTitle: "Desarrollador full stack",
      url,
      homeLocation: { "@type": "Place", name: PROFILE.location },
      sameAs: SOCIAL_PROFILES.map(({ href }) => href),
      hasCredential: CERTIFICATIONS.map(({ title, issuer, url }) => ({
        "@type": "EducationalOccupationalCredential",
        name: title,
        url,
        recognizedBy: { "@type": "Organization", name: issuer },
      })),
      knowsAbout: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    },
    hasPart: PROJECTS_DATA.map(({ title, description, url: demo, slug }) => ({
      "@type": "CreativeWork",
      name: title,
      description,
      image: url ? `${url}proyectos/${slug}.jpg` : undefined,
      url: demo,
    })),
  };
}
