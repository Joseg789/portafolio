export function getSiteUrl(env) {
  const value = env.SITE_URL || (env.NETLIFY === "true" && env.URL);
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.href !== url.origin + "/" || url.hostname === "localhost") {
    throw new Error("SITE_URL debe ser el origen HTTPS del portafolio, sin rutas ni parámetros.");
  }
  return url.href;
}

export function createMetadata(html, url, schema, preview) {
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description"\s+content="([^"]+)"/)?.[1];
  if (!title || !description) throw new Error("Falta el título o la descripción del portafolio.");

  const tags = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="es_ES">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
  ];

  if (preview) tags.push('<meta name="robots" content="noindex">');
  if (url) {
    const image = url + "portafolio.jpg";
    tags.push(
      `<link rel="canonical" href="${url}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${image}">`,
      `<meta property="og:image:type" content="image/jpeg">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="${title}">`,
      `<meta name="twitter:image" content="${image}">`,
      `<meta name="twitter:image:alt" content="${title}">`,
    );
  }
  const json = JSON.stringify(schema).replaceAll("<", "\\u003c");
  tags.push(`<script type="application/ld+json">${json}</script>`);
  return tags.join("\n    ");
}
