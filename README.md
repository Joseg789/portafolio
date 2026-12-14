# Portafolio de Jose Sanchez

Sitio personal en español construido con React, TypeScript y Vite.

## Desarrollo local

Usa Node.js 22.16 o posterior de la rama 22 y npm. La versión comprobada es Node.js 22.16.0.

1. Instala las dependencias con `npm ci`.
2. Arranca el servidor con `npm run dev` y abre la dirección que muestra Vite.
3. Ejecuta `npm run check` antes de publicar cambios.
4. Revisa la compilación local con `npm run preview`. Vite genera el sitio estático en `dist/`.

## Dónde editar

- [Perfil, navegación, tecnologías y proyectos](src/data/portfolioData.ts). Cada identificador del menú corresponde a una sección de la página. Los proyectos con `requiresAccess` muestran una solicitud de acceso por correo.
- [Logos](src/data/technologyLogos.ts). El tipo de tecnología se obtiene de las claves del catálogo.
- [Orden de las secciones](src/App.tsx). Mantén el mismo orden en `NAV_LINKS` para que se marque la sección activa al desplazarse.
- [Estilos globales](src/index.css) y [estilos compartidos](src/components/shared.css). Los estilos específicos de cada componente están en su carpeta.
- [Campos y validación del formulario](src/components/ContactForm/contactFields.ts). El formulario abre un borrador en la aplicación de correo del visitante. El sitio no almacena los mensajes.
- [CV descargable](public/CV_2026_JS.pdf). Si cambia el nombre del archivo, actualiza `PROFILE.cv`. Todo el contenido de `public/` queda accesible cuando se publica la web.

## Comprobaciones

- `npm run format` aplica el formato de Prettier.
- `npm run check` comprueba el formato, ejecuta ESLint y las pruebas de contacto, verifica los tipos y compila.
- `npm test` ejecuta únicamente las [pruebas de contacto](tests/contact.test.mjs). En Node.js 22.16, la carga directa de TypeScript puede mostrar un aviso experimental.

Para revisar la interfaz, comprueba el menú móvil con teclado, los filtros de tecnologías, el foco del primer campo inválido y la descarga del PDF. Con movimiento reducido, la figura permanece estática y no se carga el fondo de partículas.

## Seguridad y publicación

- Ejecuta `npm run audit:deps` con acceso al registro de npm para consultar avisos de producción y desarrollo. Revisa y conserva los cambios en `package-lock.json`.
- `npm run check` también verifica la política de contenido y comprueba que la salida de producción no incluya archivos de entorno, claves comunes ni mapas de código.
- Publica solo `dist/` con HTTPS. La compilación genera `dist/_headers` para Netlify. Si utilizas otro proveedor, configura las mismas cabeceras en su servidor y verifica la respuesta HTTP después del despliegue. La etiqueta de política de contenido en el HTML solo cubre parte de esas restricciones.
- Mantén los secretos fuera de `public/` y de las variables `VITE_*`. Revisa los datos personales del PDF antes de publicar.

## SEO y dominio

Usa `npm run build` para generar la web y publica únicamente `dist/`. El paso de prerenderizado incluye la presentación, los proyectos y el perfil en el HTML inicial. No hace falta ejecutar Node en el servidor.

- Netlify proporciona la URL principal mediante `URL`. Las vistas previas de Netlify incluyen `noindex`.
- En otro proveedor, define `SITE_URL` con el origen HTTPS definitivo antes de compilar. También puedes usar `.env.production.local`. El proyecto se sirve desde la raíz del dominio.
- Con una URL de producción se generan la dirección canónica, las referencias a la imagen social y `sitemap.xml`. Sin dominio se omiten las referencias absolutas.
- Si cambia la portada, actualiza `public/portafolio.jpg` (1200 × 630). Tras publicar, comprueba el dominio en Google Search Console y envía el mapa del sitio.
