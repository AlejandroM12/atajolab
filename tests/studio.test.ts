// Checks the studio layer of the redesign: services, portfolio and copy.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { locales } from "@/i18n/config";
import { areaPaths, areaSources, getAreas, getWorks, profile, workSources } from "@/data/studio";
import { copyByLocale } from "@/data/copy";
import { projectSources } from "@/data/projects";
import { microappSources } from "@/data/microapps";
import { allRoutes, pagePath } from "@/i18n/routes";
import { site } from "@/data/site";

const publicDir = join(import.meta.dirname, "..", "public");

test("seven service areas with unique ids and unique slugs per language", () => {
  assert.equal(areaSources.length, 7);
  assert.equal(new Set(areaSources.map((a) => a.id)).size, 7);
  for (const locale of locales) {
    assert.equal(new Set(areaSources.map((a) => a.slug[locale])).size, 7, locale);
  }
});

test("every area has content in both languages and no empty lists", () => {
  for (const locale of locales) {
    for (const area of getAreas(locale)) {
      assert.ok(area.title && area.tagline && area.lead && area.brief, `${area.id} ${locale}`);
      assert.ok(area.items.length >= 5, `${area.id} items`);
      assert.equal(area.outcomes.length, 3, `${area.id} outcomes`);
      assert.ok(area.seoDescription.length > 40 && area.seoDescription.length < 200, `${area.id} seo length`);
    }
  }
});

test("area detail pages are part of the route table and live under the services segment", () => {
  const routes = allRoutes();
  for (const area of areaSources) {
    const paths = areaPaths(area.id);
    assert.ok(paths.es.startsWith(pagePath("solutions", "es")), paths.es);
    assert.ok(paths.en.startsWith(pagePath("solutions", "en")), paths.en);
    assert.ok(routes.some((r) => r.es === paths.es && r.en === paths.en), area.id);
  }
});

test("the portfolio only shows real work: every cover exists and links to a real page or site", () => {
  const microappIds = new Set(microappSources.map((m) => m.id));
  const projectIds = new Set(projectSources.map((p) => p.id));
  for (const locale of locales) {
    for (const work of getWorks(locale)) {
      assert.ok(existsSync(join(publicDir, work.cover.src)), work.cover.src);
      assert.ok(work.cover.alt.length > 10, `${work.id} alt`);
      assert.ok(work.page || work.external, `${work.id} has a destination`);
      if (work.page?.kind === "microapp") assert.ok(microappIds.has(work.page.id), work.id);
      if (work.page?.kind === "project") assert.ok(projectIds.has(work.page.id), work.id);
      assert.ok(work.areas.length > 0, `${work.id} areas`);
    }
  }
});

test("works are classified internally as own product, own demo or personal project, never as client work", () => {
  for (const work of workSources) assert.ok(["own-product", "own-demo", "personal"].includes(work.type), work.id);
});

test("service proof points to existing works or to the documented non-work evidence", () => {
  const known = new Set([...workSources.map((w) => w.id), "web-auditor", "showreel"]);
  for (const area of areaSources) for (const id of area.proof) assert.ok(known.has(id), `${area.id}: ${id}`);
});

test("interface copy has the same shape and no empty strings in both languages", () => {
  const walk = (value: unknown, path: string, out: string[]) => {
    if (typeof value === "string") out.push(`${path}:s`);
    else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, out));
    else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`, out);
  };
  const shapes = locales.map((locale) => {
    const out: string[] = [];
    walk(copyByLocale[locale], "", out);
    return out;
  });
  assert.deepEqual(shapes[0], shapes[1]);
  const empties = (value: unknown): boolean =>
    typeof value === "string"
      ? value.trim() === ""
      : Array.isArray(value)
        ? value.some(empties)
        : value && typeof value === "object"
          ? Object.values(value).some(empties)
          : false;
  for (const locale of locales) assert.equal(empties(copyByLocale[locale]), false, locale);
});

test("contact data is limited to what is confirmed: email, LinkedIn and GitHub; WhatsApp stays hidden until set", () => {
  assert.match(site.email, /^[^@\s]+@[^@\s]+\.[a-z]+$/);
  assert.ok(profile.linkedin.startsWith("https://www.linkedin.com/in/"));
  assert.ok(profile.github.startsWith("https://github.com/"));
  assert.equal(site.whatsapp, "", "set a real number only after it is confirmed");
});
