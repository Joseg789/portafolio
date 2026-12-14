import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const headers = readFileSync("dist/_headers", "utf8");
const html = readFileSync("dist/index.html", "utf8");

test("la política de producción restringe scripts y formularios", () => {
  const policy = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];
  assert.ok(policy);
  const directives = policy.replaceAll("&#39;", "'").split("; ");
  for (const directive of [
    "default-src 'none'",
    "script-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ]) {
    assert.ok(directives.includes(directive));
  }
  assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
  assert.match(headers, /frame-ancestors 'none'/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /Referrer-Policy: no-referrer/);
});

test("la compilación excluye variables locales, claves y mapas de código", () => {
  for (const name of readdirSync("dist", { recursive: true })) {
    assert.doesNotMatch(name, /(^|[\\/])\.env(\.|$)|\.(pem|key|p12|pfx|map)$/i);
  }
});

test("la portada contiene los proyectos y el perfil sin ejecutar JavaScript", () => {
  const match = html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/);
  assert.ok(match);
  const schema = JSON.parse(match[1]);
  assert.equal(schema["@type"], "ProfilePage");
  assert.equal(schema.mainEntity["@type"], "Person");
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.ok(schema.hasPart.length > 0);
  for (const project of schema.hasPart) {
    assert.ok(html.includes(`href="${project.url}"`));
    assert.ok(html.includes(`>${project.name.replaceAll("&", "&amp;")}</h3>`));
  }
});

test("los metadatos de publicación coinciden con la URL del sitio", () => {
  const robots = readFileSync("dist/robots.txt", "utf8");
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) {
    assert.doesNotMatch(robots, /Sitemap:/);
    assert.doesNotMatch(html, /property="og:url"/);
    return;
  }
  assert.ok(html.includes(`property="og:image" content="${canonical}portafolio.jpg"`));
  if (!html.includes('name="robots" content="noindex"')) {
    assert.ok(robots.includes(`Sitemap: ${canonical}sitemap.xml`));
    assert.ok(readFileSync("dist/sitemap.xml", "utf8").includes(`<loc>${canonical}</loc>`));
  }
});

test("los estilos de la portada se sirven desde las hojas permitidas", () => {
  assert.doesNotMatch(html, /\sstyle="/i);
});

test("los casos incluyen ambas capturas y la experiencia solo enlaza trabajos para clientes", () => {
  for (const slug of ["esatur", "elite", "yvemove", "my-shop"]) {
    assert.ok(html.includes(`id="case-${slug}"`));
    assert.equal(html.includes(`href="#${slug}"`), slug !== "my-shop");
    for (const suffix of ["", "-movil"]) {
      const file = readFileSync(`dist/proyectos/${slug}${suffix}.jpg`);
      assert.equal(file.readUInt16BE(0), 0xffd8);
    }
  }
  assert.ok(html.includes("Five Guys"));
  assert.ok(html.includes("The Bridge"));
});

test("la formación distingue estudios y credenciales con enlaces únicos", () => {
  const section = html.match(/<section[^>]*id="education"[^]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.match(section, /Universidad de Carabobo/);
  assert.match(section, /Ciencias de la Computación/);
  assert.match(section, /Estudios no finalizados/);
  const links = Array.from(section.matchAll(/href="(https:[^"]+)"/g), (match) => match[1]);
  assert.equal(links.length, 17);
  assert.equal(new Set(links).size, links.length);
});

test("los proyectos de formación se muestran después del trabajo para clientes", () => {
  const clients = html.match(/<section id="projects"[^]*?<\/section>/)?.[0];
  const training = html.match(/<section id="practice"[^]*?<\/section>/)?.[0];
  assert.ok(clients && training);
  assert.ok(html.indexOf(clients) < html.indexOf(training));
  assert.match(training, /id="my-shop"/);
  assert.doesNotMatch(clients, /id="my-shop"/);
  assert.ok(html.includes('href="#practice"'));
});

test("las diez demos de formación incluyen capturas de escritorio y móvil", () => {
  const practice = html.match(/<section id="practice"[^]*?<\/section>/)?.[0];
  assert.ok(practice);
  const demos = {
    "world-travel": "worldtraveljgsm",
    pelisflix: "pelisflix-jgsm",
    tareas: "todolist-jgsm",
    palabras: "juego-palabras-jgsm",
    gifs: "searchgifsjgsm",
    gastos: "control-gastos-jgsm",
    festival: "festivaljgsm",
    "frontend-store": "project3jgsm",
    cursos: "proyectjgsm1",
    freelance: "project2jgsm",
  };
  for (const [slug, domain] of Object.entries(demos)) {
    assert.ok(practice.includes('id="' + slug + '"'));
    assert.ok(practice.includes('href="https://' + domain + '.netlify.app/"'));
    for (const suffix of ["", "-movil"]) {
      const path = "proyectos/" + slug + suffix + ".jpg";
      if (!suffix) assert.ok(practice.includes(path));
      assert.equal(readFileSync("dist/" + path).readUInt16BE(0), 0xffd8);
    }
  }
});
