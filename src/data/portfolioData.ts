import { TRAINING_DEMOS } from "./trainingProjects";
import type { Project, SkillCategory, SocialLink, NavLink } from "../types";

// ── Navigation ────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "Proyectos", id: "projects" },
  { label: "Experiencia", id: "experience" },
  { label: "Tecnologías", id: "skills" },
  { label: "Formación", id: "education" },
  { label: "Sobre mí", id: "about" },
  { label: "Contacto", id: "contact" },
];

export const CONTACT_EMAIL = "joseg191.js@gmail.com";

export const SOCIAL_PROFILES: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Joseg789", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jose-sanchez-8a11b0314",
    icon: "linkedin",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  ...SOCIAL_PROFILES,
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, icon: "mail" },
];

export const PROFILE = {
  tag: "Disponible para trabajar",
  location: "Valencia, España",
  firstName: "Jose",
  lastName: "Sanchez",
  cv: "CV_2026_JS.pdf",
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "CSS",
      "Tailwind",
      "Bootstrap",
      "shadcn/ui",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "MongoDB", "SQL", "PostgreSQL", "NestJS", "Django", "Prisma"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "Vite", "Docker", "AWS", "Figma", "Linux", "Vitest"],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    art: "schedule",
    title: "Esatur Horarios",
    slug: "esatur",
    category: "client",
    period: "Ago. 2026 – oct. 2026",
    description:
      "Automaticé parte de la planificación de turnos para que el gerente dedicara menos tiempo a preparar el cuadrante mensual.",
    screenshots: {
      desktop: "Cuadrante mensual de Esatur con turnos por categoría y nombres ocultos.",
      mobile: "Resumen de horarios con el número de empleados y turnos del mes.",
    },
    study: {
      challenge:
        "El gerente tenía que cruzar turnos, descansos y peticiones del personal para preparar el mes. Cuando cambiaba una asignación, necesitaba ver cómo afectaba al resto del equipo.",
      solution:
        "Conecté el calendario de React a una API REST con Node.js, Express y MongoDB. La cuadrícula agrupa al personal por categoría y usa colores para distinguir turnos y ausencias. Añadí filtros y una vista diaria para revisar la cobertura.",
      result:
        "El gerente puede partir de una planificación automática, revisar un día concreto y exportar el horario. La automatización le ahorró horas de trabajo manual al preparar los turnos.",
    },
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://workflow-horarios.vercel.app/",
    requiresAccess: true,
    repositories: {
      Frontend: "https://github.com/Joseg789/esatur-horarios",
      Backend: "https://github.com/Joseg789/esatur-horarios-api",
    },
  },
  {
    art: "elite",
    title: "Elite Gold Edition 2026",
    slug: "elite",
    category: "client",
    period: "Mar. 2026 – oct. 2026",
    description:
      "Reuní las inscripciones de un campamento de gimnasia rítmica y la gestión de solicitudes en una misma plataforma.",
    screenshots: {
      desktop: "Portada de Elite Gold Edition 2026 con acceso a las inscripciones del campamento.",
      mobile: "Vista móvil de Elite con la convocatoria y el botón de inscripción.",
    },
    study: {
      challenge:
        "La academia necesitaba explicar el programa del campamento y recibir inscripciones. El equipo también tenía que consultar las solicitudes y organizar a los participantes por grupos.",
      solution:
        "Separé la web pública del panel de administración. La primera presenta el campamento y da acceso al formulario. En el panel organicé las vistas de inscripciones, alumnos, grupos y pagos. Ambas partes usan una API con Express y MongoDB.",
      result:
        "Las personas interesadas pueden pasar de consultar el programa a inscribirse desde la misma web. El equipo de la academia puede revisar cada solicitud y gestionar los grupos desde un único panel.",
    },
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://elitegoldenedition2026.netlify.app/",
    requiresAccess: true,
    repositories: {
      Frontend: "https://github.com/Joseg789/elite_front",
      Backend: "https://github.com/Joseg789/elite_backend",
    },
  },
  {
    art: "movement",
    title: "YVEMOVE",
    slug: "yvemove",
    category: "client",
    period: "Abr. 2026 – may. 2026",
    description:
      "Diseñé una web de fisioterapia que explica los tratamientos y facilita el seguimiento de las personas interesadas.",
    screenshots: {
      desktop:
        "Página de inicio de YVEMOVE con la presentación de la fisioterapeuta y la reserva de valoración.",
      mobile:
        "Presentación de los servicios de YVEMOVE y acceso a la primera valoración desde el móvil.",
    },
    study: {
      challenge:
        "La fisioterapeuta quería explicar en qué consiste su especialidad y facilitar el primer contacto. También necesitaba conservar los datos de las personas que pedían información.",
      solution:
        "Organicé la web en componentes de React para presentar tratamientos, perfil profesional y testimonios. Situé la reserva de valoración en portada, añadí acceso directo a WhatsApp e incorporé la gestión de contactos.",
      result:
        "Quien visita la web puede conocer los tratamientos y solicitar una valoración desde el móvil. La profesional puede consultar los datos de contacto para dar seguimiento a cada consulta.",
    },
    technologies: ["React", "JavaScript", "CSS", "Vite"],
    url: "https://yvemove.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/YVEMOVE" },
  },
  {
    category: "training",
    art: "shop",
    title: "My Shop",
    slug: "my-shop",
    description:
      "Construí una tienda de moda con catálogo, carrito, pagos simulados y un panel para administrar productos.",
    screenshots: {
      desktop:
        "Portada de My Shop con colecciones de moda, navegación por categorías y acceso al carrito.",
      mobile: "Menú de categorías, buscador y carrusel de productos en My Shop para móvil.",
    },
    study: {
      challenge:
        "Quería desarrollar las dos caras de una tienda online. Una persona debía poder explorar el catálogo y completar una compra de prueba, y otra debía poder gestionar los productos disponibles.",
      solution:
        "Implementé la navegación por categorías, la búsqueda y el carrito en React. Conecté la autenticación y el catálogo a una API con Node.js, Express y MongoDB. Separé la administración de productos del recorrido de compra.",
      result:
        "El proyecto permite probar el recorrido desde la elección de un producto hasta el pago simulado, sin realizar cobros reales. El panel permite gestionar el catálogo sin editar la interfaz de la tienda.",
    },
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://myshp26jgsm.netlify.app/",
    repositories: {
      Frontend: "https://github.com/Joseg789/frontend-final-project",
      Backend: "https://github.com/Joseg789/backend-final-project",
    },
  },
  ...TRAINING_DEMOS,
];

export const CLIENT_PROJECTS = PROJECTS_DATA.filter((project) => project.category === "client");
export const TRAINING_PROJECTS = PROJECTS_DATA.filter((project) => project.category === "training");
