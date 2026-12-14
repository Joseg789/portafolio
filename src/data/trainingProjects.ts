import type { Project } from "../types";

export const TRAINING_DEMOS: Project[] = [
  {
    slug: "world-travel",
    title: "WorldTravel",
    category: "training",
    description: "Catálogo de circuitos y ofertas de viaje con salidas desde Valencia y Madrid.",
    screenshots: {
      desktop: "Portada del catálogo de viajes con una vista aérea al atardecer.",
      mobile: "Menú compacto y resumen de destinos sobre la imagen del vuelo.",
    },
    study: {
      challenge: "Dar una entrada clara a un catálogo con destinos en cuatro continentes.",
      solution:
        "Organicé los circuitos por continente con componentes de React y separé las ofertas del catálogo general.",
      result:
        "El visitante puede explorar los destinos por región y acceder al contacto desde la navegación.",
    },
    technologies: ["React", "TypeScript", "CSS"],
    url: "https://worldtraveljgsm.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/travel-app-front" },
  },
  {
    slug: "gastos",
    title: "Control de gastos",
    category: "training",
    description:
      "Planificador de presupuesto con un resumen visual del saldo y filtros por categoría.",
    screenshots: {
      desktop: "Resumen de un presupuesto de ejemplo y filtro de gastos.",
      mobile: "Indicador circular y saldo disponible en una sola columna.",
    },
    study: {
      challenge: "Mostrar cuánto dinero queda del presupuesto y dónde se ha gastado.",
      solution:
        "Reuní los importes del presupuesto, el saldo y los gastos junto a un indicador porcentual.",
      result:
        "El usuario puede consultar el porcentaje gastado y filtrar los movimientos por categoría.",
    },
    technologies: ["React", "CSS"],
    url: "https://control-gastos-jgsm.netlify.app/",
    repositories: {},
  },
  {
    slug: "palabras",
    title: "Palabras venezolanas",
    category: "training",
    description:
      "Juego de vocabulario para reconstruir palabras venezolanas con letras desordenadas.",
    screenshots: {
      desktop: "Letras mezcladas, campo de respuesta y marcador de la partida.",
      mobile: "Controles para adivinar, saltar o reiniciar una palabra.",
    },
    study: {
      challenge: "Mantener sincronizados los puntos, los errores y los saltos de cada partida.",
      solution:
        "Centralicé los cambios de estado en un reducer de React y separé el formulario del marcador.",
      result: "Cada intento actualiza el marcador y el jugador puede saltar hasta tres palabras.",
    },
    technologies: ["React", "TypeScript"],
    url: "https://juego-palabras-jgsm.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/Juego-De-Palabras" },
  },
  {
    slug: "gifs",
    title: "Buscador de GIF",
    category: "training",
    description:
      "Buscador con historial de consultas y una galería que indica el tamaño de cada GIF.",
    screenshots: {
      desktop: "Galería de resultados para la búsqueda «nature».",
      mobile: "Resultados en dos columnas bajo el historial de búsquedas.",
    },
    study: {
      challenge: "Recuperar una consulta anterior sin volver a escribirla.",
      solution:
        "Separé la búsqueda en un hook de React y creé componentes para el historial y los resultados.",
      result: "Es posible repetir búsquedas y comparar las dimensiones y el peso de los GIF.",
    },
    technologies: ["React", "TypeScript"],
    url: "https://searchgifsjgsm.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/search-gifs" },
  },
  {
    slug: "tareas",
    title: "Gestor de tareas",
    category: "training",
    description:
      "Lista de pendientes con fecha, hora y un contador que se actualiza al añadir tareas.",
    screenshots: {
      desktop: "Confirmación de una tarea añadida y lista de pendientes.",
      mobile: "Vista en columna con tres tareas de ejemplo.",
    },
    study: {
      challenge: "Mostrar qué queda por hacer al volver a abrir la página.",
      solution:
        "Separé el reloj, las alertas y la lista en componentes de React. Guardé las tareas en el navegador.",
      result: "Al recargar la página se mantienen las tareas y el contador de pendientes.",
    },
    technologies: ["React", "TypeScript"],
    url: "https://todolist-jgsm.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/TODOLIST-REACT" },
  },
  {
    slug: "pelisflix",
    title: "PelisFlix",
    category: "training",
    description:
      "Cartelera de películas organizada por género, con fichas de estreno y puntuación.",
    screenshots: {
      desktop: "Cabecera de cine con navegación por géneros y película destacada.",
      mobile: "Fila de películas de acción bajo la portada.",
    },
    study: {
      challenge: "Facilitar la consulta de películas sin tener que recorrer todo el catálogo.",
      solution:
        "Separé los datos de las películas de la presentación y generé las tarjetas con JavaScript.",
      result:
        "Cada sección agrupa un género y muestra el cartel, el año y la valoración de cada película.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://pelisflix-jgsm.netlify.app/",
    repositories: { Código: "https://github.com/Joseg789/pelisflix" },
  },
  {
    slug: "festival",
    title: "Techno & EDM Festival",
    category: "training",
    description: "Web de un festival de música con programación, galería y modalidades de entrada.",
    screenshots: {
      desktop: "Portada del festival con la fecha y la ubicación sobre el escenario.",
      mobile: "Enlaces a la programación, la galería y las entradas sobre la portada.",
    },
    study: {
      challenge: "Reunir los horarios, las imágenes y los precios de un festival en una página.",
      solution: "Dividí el contenido en secciones y añadí enlaces directos desde la cabecera.",
      result: "Los asistentes pueden consultar el cartel y comparar qué incluye cada entrada.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://festivaljgsm.netlify.app/",
    repositories: {},
  },
  {
    slug: "cursos",
    title: "Carrito de cursos",
    category: "training",
    description: "Catálogo de cursos con carrito de compra, valoraciones y precios de oferta.",
    screenshots: {
      desktop: "Buscador y primeras tarjetas del catálogo de cursos.",
      mobile: "Portada con buscador, carrito y ventajas de los cursos.",
    },
    study: {
      challenge: "Permitir seleccionar cursos mientras se recorre el catálogo.",
      solution:
        "Añadí acciones de JavaScript a las tarjetas para incorporar los cursos al carrito de la cabecera.",
      result: "El usuario puede consultar su selección sin abandonar el catálogo.",
    },
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://proyectjgsm1.netlify.app/",
    repositories: {},
  },
  {
    slug: "frontend-store",
    title: "Frontend Store",
    category: "training",
    description: "Catálogo de camisetas de tecnologías web diseñado con HTML y CSS.",
    screenshots: {
      desktop: "Cuadrícula de camisetas de Vue, Angular y React.",
      mobile: "Catálogo de camisetas distribuido en dos columnas.",
    },
    study: {
      challenge: "Mantener la legibilidad de los productos al cambiar el ancho de pantalla.",
      solution:
        "Diseñé una cuadrícula adaptable con una estructura común para la foto, el nombre y el precio.",
      result: "El catálogo pasa de tres columnas en escritorio a dos en móvil.",
    },
    technologies: ["HTML", "CSS"],
    url: "https://project3jgsm.netlify.app/",
    repositories: {},
  },
  {
    slug: "freelance",
    title: "Diseñador freelance",
    category: "training",
    description: "Página de servicios de diseño y desarrollo web con formulario de contacto.",
    screenshots: {
      desktop: "Presentación de servicios web en Valencia con acceso al contacto.",
      mobile: "Navegación vertical y acceso al contacto desde la cabecera.",
    },
    study: {
      challenge:
        "Explicar los servicios que ofrece un profesional independiente y facilitar el contacto.",
      solution:
        "Organicé la página en una presentación, una sección de servicios y un formulario con campos etiquetados.",
      result: "El visitante puede revisar los servicios y llegar al formulario desde la portada.",
    },
    technologies: ["HTML", "CSS"],
    url: "https://project2jgsm.netlify.app/",
    repositories: {},
  },
];
