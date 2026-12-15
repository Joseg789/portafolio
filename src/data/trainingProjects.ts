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
      challenge:
        "Una persona que ya ha elegido continente quiere comparar los circuitos de esa región. En un catálogo con viajes por cuatro continentes, revisar destino por destino para encontrar las opciones relevantes lleva tiempo.",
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
      challenge:
        "Antes de hacer otra compra, ¿cuánto dinero queda disponible? Una lista de gastos obliga a sumar los importes, restarlos del presupuesto y revisar cada movimiento para saber en qué se ha ido el dinero.",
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
      challenge:
        "Cuando una palabra se resiste, el jugador tiene que decidir si arriesga otro intento o usa uno de sus tres saltos. Para decidir necesita saber cuántos errores lleva y cuántos saltos le quedan.",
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
      challenge:
        "Al probar varios términos de búsqueda, es fácil perder de vista un GIF que encajaba. Para recuperarlo hay que recordar la consulta exacta y comprobar si el archivo tiene el tamaño adecuado para compartirlo.",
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
      challenge:
        "Si la lista de tareas se pierde al recargar la página, hay que reconstruirla de memoria. Al volver, lo importante es poder retomar los pendientes y saber cuántos quedan.",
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
      challenge:
        "Quien quiere ver una comedia tiene que descartar películas de otros géneros si todo aparece mezclado. Una vez elegidas las candidatas, necesita comparar de un vistazo el año y la valoración de cada una.",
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
      challenge:
        "Antes de comprar una entrada, los asistentes necesitan saber cuándo actúan sus artistas favoritos y qué incluye cada pase. Conocer solo el precio dificulta decidir si merece la pena pagar por el acceso VIP.",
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
      challenge:
        "Al comparar varios cursos, es fácil olvidar cuáles se habían elegido al principio del catálogo. Quien sigue explorando necesita conservar su selección y consultarla sin perder el punto de la página en el que está.",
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
      challenge:
        "En la pantalla de un móvil, tres camisetas por fila dejan poco espacio para apreciar cada estampado. Ampliar la página para ver un diseño dificulta comparar su precio con el de las demás.",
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
        "Quien busca ayuda para crear una tienda online necesita saber si el profesional ofrece ese servicio y cómo explicarle su proyecto. Si el contacto queda escondido al final de la página, tiene que recorrerla entera para hacer una consulta.",
      solution:
        "Organicé la página en una presentación, una sección de servicios y un formulario con campos etiquetados.",
      result: "El visitante puede revisar los servicios y llegar al formulario desde la portada.",
    },
    technologies: ["HTML", "CSS"],
    url: "https://project2jgsm.netlify.app/",
    repositories: {},
  },
];
