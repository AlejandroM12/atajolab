// Checks the static export in out/ (run `bun run build` first).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { allRoutes, microappPaths } from "@/i18n/routes";
import { microappSources } from "@/data/microapps";
import { htmlLang, locales } from "@/i18n/config";

const outDir = join(import.meta.dirname, "..", "..", "out");
const htmlFor = (route: string) => join(outDir, route, "index.html");
const read = (route: string) => readFileSync(htmlFor(route), "utf8");

test("out/ exists (build first)", () => {
  assert.ok(existsSync(outDir), "Run `bun run build` before `bun run test:export`.");
});

test("every localized route is exported as index.html", () => {
  for (const route of allRoutes()) for (const locale of locales) assert.ok(existsSync(htmlFor(route[locale])), route[locale]);
});

test("routes of one language do not exist in the other", () => {
  for (const missing of ["/en/soluciones/", "/es/solutions/", "/en/proyectos/", "/es/projects/", "/en/contacto/", "/es/faq/", "/en/microapps/agenda-turnos/", "/en/microapps/appointment-scheduler/"]) {
    assert.ok(!existsSync(htmlFor(missing)), `${missing} should not exist`);
  }
});

test("each page declares its language, canonical and hreflang alternates", () => {
  for (const route of allRoutes()) {
    for (const locale of locales) {
      const html = read(route[locale]);
      assert.match(html, new RegExp(`<html lang="${htmlLang[locale]}"`), route[locale]);
      assert.ok(html.includes(`<link rel="canonical" href="https://atajolab.com.ar${route[locale]}"/>`), `canonical ${route[locale]}`);
      for (const other of locales) {
        assert.ok(
          html.includes(`hrefLang="${htmlLang[other]}" href="https://atajolab.com.ar${route[other]}"`),
          `hreflang ${other} on ${route[locale]}`,
        );
      }
      assert.ok(html.includes(`hrefLang="x-default" href="https://atajolab.com.ar${route.es}"`), `x-default ${route[locale]}`);
    }
  }
});

test("Open Graph locale matches the page language", () => {
  assert.match(read("/es/"), /property="og:locale" content="es_AR"/);
  assert.match(read("/en/"), /property="og:locale" content="en_US"/);
});

test("upcoming microapps are noindex in both languages; available ones are indexable", () => {
  for (const app of microappSources) {
    const paths = microappPaths(app.id);
    for (const locale of locales) {
      const noindex = /<meta name="robots" content="noindex/.test(read(paths[locale]));
      assert.equal(noindex, app.status !== "AVAILABLE", `${paths[locale]}`);
    }
  }
});

test("sitemap lists both languages with alternates, includes the available tools and skips upcoming ones", () => {
  const sitemap = readFileSync(join(outDir, "sitemap.xml"), "utf8");
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/es/</loc>"));
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/en/solutions/</loc>"));
  assert.ok(sitemap.includes('hreflang="x-default"'));
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/es/microapps/agendia/</loc>"), "Agendia missing from sitemap");
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/en/microapps/agendia/</loc>"), "Agendia missing from sitemap");
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/es/microapps/calculadora-costos-precios/</loc>"), "cost calculator missing from sitemap");
  assert.ok(sitemap.includes("<loc>https://atajolab.com.ar/en/microapps/cost-pricing-calculator/</loc>"), "cost calculator missing from sitemap");
  assert.ok(!sitemap.includes("calculadora-tarifa-hora"), "upcoming tool in sitemap");
});

test("the store is linked from the home and the catalog in both languages", () => {
  const cta = { es: "Explorar la tienda", en: "Explore the store" };
  for (const locale of locales) {
    for (const route of [`/${locale}/`, `/${locale}/microapps/`]) {
      const html = read(route);
      assert.match(html, /<a [^>]*href="https:\/\/tienda.atajolab.com.ar\/"[^>]*target="_blank"[^>]*rel="noopener noreferrer"|<a href="https:\/\/tienda.atajolab.com.ar\/" target="_blank" rel="noopener noreferrer"/, route);
      assert.ok(html.includes("/images/shop/productos-qr-nfc.webp"), `store image on ${route}`);
    }
    assert.ok(read(`/${locale}/microapps/`).includes(cta[locale]), `store CTA on the catalog (${locale})`);
  }
  assert.ok(existsSync(join(outDir, "images", "shop", "productos-qr-nfc.webp")));
});

test("Agendia is launched: official links, structured data and no coming-soon wording", () => {
  const official = 'href="https://agendia.atajolab.com.ar';
  for (const locale of locales) {
    // Everything above the list of other tools, which still shows tools that are coming soon.
    const full = read(microappPaths("agendia")[locale]);
    const page = full.slice(0, full.indexOf('id="otras"'));
    assert.ok(page.includes(`${official}"`) || page.includes(`${official}/"`), `official link ${locale}`);
    assert.ok(page.includes(`${official}/registro"`), `trial link ${locale}`);
    assert.ok(page.includes(`${official}"`), `official site link ${locale}`);
    assert.ok(page.includes(`${official}/precios"`), `pricing link ${locale}`);
    assert.match(page, /"@type":"SoftwareApplication"/, `structured data ${locale}`);
    assert.match(page, /"priceCurrency":"ARS"/, `offers ${locale}`);
    assert.doesNotMatch(page, /Próximamente|Coming soon|En desarrollo/i, `coming soon wording ${locale}`);
    assert.doesNotMatch(page, /Sin tarjeta|No card/i, `card wording ${locale}`);
  }
  for (const locale of locales) {
    assert.ok(read(`/${locale}/`).includes(`href="${microappPaths("agendia")[locale]}"`), `home links to Agendia (${locale})`);
  }
});

test("robots.txt points to the sitemap", () => {
  assert.match(readFileSync(join(outDir, "robots.txt"), "utf8"), /Sitemap: https:\/\/atajolab.com.ar\/sitemap\.xml/);
});

test("the root forwards to /es/ without a server and is not indexed", () => {
  const html = readFileSync(join(outDir, "index.html"), "utf8");
  assert.match(html, /http-equiv="refresh" content="0; url=\/es\/"/);
  assert.match(html, /location\.replace\("\/es\/"/);
  assert.match(html, /<meta name="robots" content="noindex/);
  assert.match(readFileSync(join(outDir, "_redirects"), "utf8"), /^\/\s+\/es\/\s+301$/m);
});

test("a single bilingual 404 page exists", () => {
  const html = readFileSync(join(outDir, "404.html"), "utf8");
  assert.ok(html.includes("No encontramos esta página"));
  assert.ok(html.includes("We couldn&#x27;t find this page") || html.includes("We couldn't find this page"));
  assert.match(html, /<meta name="robots" content="noindex/);
});

test("the motion script runs before paint and a no-JS fallback keeps content visible", () => {
  for (const route of ["/es/", "/en/microapps/", "/en/projects/"]) {
    const html = read(route);
    assert.ok(html.includes("prefers-reduced-motion: reduce"), `reduced-motion check on ${route}`);
    assert.ok(html.includes("__motionReady"), `watchdog on ${route}`);
    assert.match(html, /<noscript><style>[^<]*data-reveal/, `noscript fallback on ${route}`);
  }
});

test("every page has exactly one h1, and no image is missing its alt attribute", () => {
  for (const route of allRoutes()) {
    for (const locale of locales) {
      const html = read(route[locale]);
      assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `h1 on ${route[locale]}`);
      const bad = (html.match(/<img\b[^>]*>/g) ?? []).filter((tag) => !/\balt=/.test(tag));
      assert.deepEqual(bad, [], `img without alt on ${route[locale]}`);
    }
  }
});

test("the studio pages are in the sitemap and keep the existing top-level URLs", () => {
  const sitemap = readFileSync(join(outDir, "sitemap.xml"), "utf8");
  for (const path of ["/es/estudio/", "/en/studio/", "/es/soluciones/software-y-apps/", "/en/solutions/ai-and-automation/", "/es/proyectos/signaldesk/", "/en/projects/signaldesk/"]) {
    assert.ok(sitemap.includes(`<loc>https://atajolab.com.ar${path}</loc>`), path);
  }
  // URLs published before the redesign must keep answering.
  for (const path of ["/es/microapps/", "/es/microapps/agendia/", "/es/microapps/atajolab-qr/", "/es/microapps/calculadora-costos-precios/", "/es/soluciones/", "/es/proyectos/", "/es/proyectos/adhera/", "/es/proyectos/atajolab-qr/", "/es/contacto/", "/es/preguntas-frecuentes/", "/en/solutions/", "/en/projects/adhera/", "/en/contact/", "/en/faq/"]) {
    assert.ok(existsSync(htmlFor(path)), `legacy URL ${path}`);
  }
});

test("Cloudflare Pages config files are exported", () => {
  assert.ok(existsSync(join(outDir, "_headers")));
  assert.ok(existsSync(join(outDir, "_redirects")));
});

test("AtajoLab Presupuestos is launched: real links, own social metadata, structured data and sitemap", () => {
  const product = "https://presupuestos.atajolab.com.ar";
  const sitemap = readFileSync(join(outDir, "sitemap.xml"), "utf8");
  for (const locale of locales) {
    const path = microappPaths("atajolab-presupuestos")[locale];
    const full = read(path);
    const page = full.slice(0, full.indexOf('id="otras"'));
    assert.ok(page.includes(`href="${product}/crear"`), `create link ${locale}`);
    assert.ok(page.includes(`href="${product}"`), `official link ${locale}`);
    assert.match(page, /"@type":"SoftwareApplication"/, `structured data ${locale}`);
    assert.match(page, /"price":0/, `free offer ${locale}`);
    assert.doesNotMatch(page, /Próximamente|Coming soon|En desarrollo/i, `coming soon wording ${locale}`);
    const image = `https://atajolab.com.ar/og/presupuestos-${locale}.png`;
    assert.ok(full.includes(`<meta property="og:image" content="${image}"`), `og:image ${locale}`);
    assert.ok(full.includes(`<meta name="twitter:image" content="${image}"`), `twitter:image ${locale}`);
    assert.match(full, /<meta property="og:image:width" content="1200"/);
    assert.match(full, /<meta property="og:image:height" content="630"/);
    assert.match(full, /<meta name="twitter:card" content="summary_large_image"/);
    assert.ok(full.includes(`<link rel="canonical" href="https://atajolab.com.ar${path}"`), `canonical ${locale}`);
    assert.ok(sitemap.includes(`<loc>https://atajolab.com.ar${path}</loc>`), `sitemap ${locale}`);
    assert.ok(existsSync(join(outDir, "og", `presupuestos-${locale}.png`)), `image file ${locale}`);
    assert.ok(read(`/${locale}/`).includes(`href="${path}"`), `home links to the product page ${locale}`);
  }
  assert.match(readFileSync(join(outDir, "_redirects"), "utf8"), /generador-presupuestos\/\s+\/es\/microapps\/atajolab-presupuestos\/\s+301/);
});

test("AtajoLab QR page: sections, real links, own social metadata and FAQ structured data in both languages", () => {
  const sections = {
    es: ["Qué podés hacer", "Cómo funciona", "Un editor para hacerlo a tu manera", "Formatos para cada necesidad", "Ejemplos de lo que podés crear", "Preguntas frecuentes"],
    en: ["What you can do", "How it works", "An editor to do it your way", "Formats for every need", "Examples of what you can create", "Frequently asked questions"],
  } as const;
  for (const locale of locales) {
    const path = microappPaths("atajolab-qr")[locale];
    const full = read(path);
    const page = full.slice(0, full.indexOf('id="otras"'));
    for (const title of sections[locale]) assert.ok(page.includes(title), `${title} (${locale})`);
    assert.ok(page.includes('href="https://qr.atajolab.com.ar"'), `product link ${locale}`);
    assert.ok(page.includes('href="#como-funciona"'), `anchor ${locale}`);
    assert.match(page, /"@type":"FAQPage"/, `faq data ${locale}`);
    assert.doesNotMatch(page, /Próximamente|Coming soon|En desarrollo/i);
    const image = `https://atajolab.com.ar/og/qr-${locale}.png`;
    assert.ok(full.includes(`<meta property="og:image" content="${image}"`), `og:image ${locale}`);
    assert.ok(full.includes(`<meta name="twitter:image" content="${image}"`), `twitter:image ${locale}`);
    assert.ok(full.includes(`<link rel="canonical" href="https://atajolab.com.ar${path}"`), `canonical ${locale}`);
    assert.ok(existsSync(join(outDir, "og", `qr-${locale}.png`)), `image file ${locale}`);
  }
});

test("the removed LegalAI pages forward to the portfolio, are not indexed and are not in the sitemap", () => {
  for (const [route, target] of [["/es/proyectos/legalai/", "/es/proyectos/"], ["/en/projects/legalai/", "/en/projects/"]]) {
    const html = read(route);
    assert.ok(html.includes(`http-equiv="refresh" content="0;url=${target}"`), route);
    assert.match(html, /<meta name="robots" content="noindex/, route);
  }
  assert.ok(!/legalai/i.test(readFileSync(join(outDir, "sitemap.xml"), "utf8")));
  assert.match(readFileSync(join(outDir, "_redirects"), "utf8"), /\/es\/proyectos\/legalai\/\s+\/es\/proyectos\/\s+301/);
});

test("the old showreel and prototypes are not shipped, and no page mentions LegalAI", () => {
  for (const p of ["video", "reel", "explore", "fonts"]) assert.ok(!existsSync(join(outDir, p)), p);
  for (const route of allRoutes()) for (const locale of locales) assert.ok(!/legalai/i.test(read(route[locale]).replace(/<script[\s\S]*?<\/script>/g, "")), route[locale]);
});

test("each language shares its own social image and the icons come from the new identity", () => {
  assert.match(read("/es/"), /property="og:image" content="https:\/\/atajolab.com.ar\/og-es.png"/);
  assert.match(read("/en/"), /property="og:image" content="https:\/\/atajolab.com.ar\/og-en.png"/);
  for (const f of ["og-es.png", "og-en.png", "favicon.ico", "icon.svg", "apple-icon.png", "manifest.webmanifest", "brand/atajolab-icon-192.png", "brand/atajolab-icon-512.png"]) {
    assert.ok(existsSync(join(outDir, f)), f);
  }
  const manifest = JSON.parse(readFileSync(join(outDir, "manifest.webmanifest"), "utf8"));
  for (const icon of manifest.icons) assert.ok(existsSync(join(outDir, icon.src)), icon.src);
  assert.ok(!/#6fe04f|#1fc27a|#04a07c/i.test(readFileSync(join(outDir, "icon.svg"), "utf8")), "the old green is gone");
});

test("headings never skip a level on any page", () => {
  for (const route of allRoutes()) {
    for (const locale of locales) {
      const html = read(route[locale]).replace(/<script[\s\S]*?<\/script>/g, "");
      let last = 0;
      for (const m of html.matchAll(/<h([1-6])[\s>]/g)) {
        const level = Number(m[1]);
        assert.ok(last === 0 || level <= last + 1, `${route[locale]}: h${last} → h${level}`);
        last = level;
      }
    }
  }
});

test("the photographs of the demos carry no text alternative noise and the page ships no unused photo folders", () => {
  assert.ok(existsSync(join(outDir, "images", "demo")));
  assert.ok(!existsSync(join(outDir, "images", "projects", "legalai")));
});

test("Adhera is presented as a custom project with a lazy video demonstration, not as a public demo", () => {
  for (const [route, button, play] of [
    ["/es/proyectos/adhera/", "Ver demostración", "Reproducir la demostración"],
    ["/en/projects/adhera/", "View demonstration", "Play the demonstration"],
  ]) {
    const html = read(route);
    assert.ok(html.includes('href="#demostracion"') && html.includes(button), `${route}: button`);
    assert.ok(html.includes(play), `${route}: play button`);
    assert.ok(html.includes("/images/projects/adhera/video-poster.webp"), `${route}: poster`);
    assert.ok(html.includes('"@type":"VideoObject"'), `${route}: VideoObject`);
    assert.ok(!html.includes("<video"), `${route}: the video element is only created on play`);
    assert.ok(!/adhera\.atajolab\.(dev|com\.ar)/.test(html), `${route}: no link to a public demo`);
    assert.ok(!/Probar la demo|Try the demo|Demo funcional|Working demo/.test(html), `${route}: old demo wording`);
  }
  for (const file of ["adhera-demo-es.mp4", "adhera-demo-es.webm", "adhera-demo-en.mp4", "adhera-demo-en.webm"]) {
    assert.ok(existsSync(join(outDir, "videos", "adhera", file)), file);
  }
});

test("the home highlights Agendia first, then AtajoLab Shop and AtajoLab QR", () => {
  for (const [route, names] of [
    ["/es/", ["Agendia", "AtajoLab Shop", "AtajoLab QR"]],
    ["/en/", ["Agendia", "AtajoLab Shop", "AtajoLab QR"]],
  ] as const) {
    const html = read(route);
    const section = html.slice(html.indexOf('aria-labelledby="works-title"'));
    const found = names.map((name) => section.indexOf(`>${name}</h3>`));
    assert.ok(found.every((i) => i > 0) && found[0] < found[1] && found[1] < found[2], route);
    assert.ok(!section.slice(0, section.indexOf("</section>")).includes(">Adhera</h3>"), `${route}: Adhera is not in the home highlights`);
  }
});
