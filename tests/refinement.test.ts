// Checks the approved third iteration: home copy, industries, demo photographs, brand assets and the content rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { locales } from "@/i18n/config";
import { getHomeCopy } from "@/data/home-copy";
import { copyByLocale } from "@/data/copy";
import { getIndustries, industrySources } from "@/data/industries";
import { areaSources, getWorks } from "@/data/studio";
import { getProjects } from "@/data/projects";
import { getMicroapps } from "@/data/microapps";
import { getFaq } from "@/data/faq";
import { getDictionary } from "@/i18n/dictionaries";
import { skinImages } from "@/data/demo-images";
import { areaThemes } from "@/lib/themes";

const root = join(import.meta.dirname, "..");
const pub = (p: string) => join(root, "public", p);

const strings = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
};

test("home copy has the same shape in both languages and no empty text", () => {
  const shape = (v: unknown, p = ""): string[] =>
    typeof v === "string" ? [p] : Array.isArray(v) ? [`${p}[]`, ...(typeof v[0] === "object" ? v.flatMap((x) => shape(x, `${p}[]`)).slice(0, 0) : [])] : v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => shape(x, `${p}.${k}`)) : [p];
  assert.deepEqual(shape(getHomeCopy("es")), shape(getHomeCopy("en")));
  for (const locale of locales) for (const s of strings(getHomeCopy(locale))) assert.ok(s.trim().length > 0, locale);
});

test("every industry names real areas, has concrete examples in both languages and a colour world", () => {
  const areaIds = new Set<string>(areaSources.map((a) => a.id));
  assert.ok(industrySources.length >= 12);
  assert.equal(new Set(industrySources.map((i) => i.id)).size, industrySources.length);
  for (const locale of locales) {
    for (const ind of getIndustries(locale)) {
      assert.ok(ind.name && ind.items.length >= 4, `${ind.id} ${locale}`);
      for (const a of ind.areas) assert.ok(areaIds.has(a), `${ind.id}: ${a}`);
    }
  }
  for (const id of areaIds) assert.ok(areaThemes[id], `theme for ${id}`);
});

test("the six hero demos exist in both languages and every demo photograph is in /public", () => {
  for (const locale of locales) {
    const stage = getHomeCopy(locale).stage;
    assert.deepEqual(Object.keys(stage).sort(), Object.keys(skinImages).sort());
  }
  for (const names of Object.values(skinImages)) for (const n of names) assert.ok(existsSync(pub(`images/demo/${n}.webp`)), n);
});

test("demo photographs are optimized: each under 180 KB and the set under 3 MB, all documented", () => {
  const dir = pub("images/demo");
  const files = readdirSync(dir);
  const credits = readFileSync(join(root, "docs", "image-credits.txt"), "utf8");
  let total = 0;
  for (const f of files) {
    const size = statSync(join(dir, f)).size;
    total += size;
    assert.ok(size < 180 * 1024, `${f} is ${Math.round(size / 1024)} KB`);
    if (f.endsWith("-480.webp")) assert.ok(files.includes(f.replace("-480", "")), `${f} has no full-size partner`);
    assert.ok(credits.includes(f.replace("-480", "")), `${f} has no credit line`);
  }
  assert.ok(total < 3 * 1024 * 1024, `${Math.round(total / 1024)} KB`);
  assert.ok(!existsSync(join(dir, "CREDITS.txt")), "credits live in docs/, not in the public folder");
});

test("no public copy mentions LegalAI, the removed labels, the CV or implementation details", () => {
  const banned = [/legalai/i, /^(proyecto personal|producto propio|personal project|own product|demo propia|own demo|herramienta propia|our own tool)/i, /CV/, /playwright/i, /html, css/i, /sin audio/i, /showreel/i];
  const all: string[] = [];
  for (const locale of locales) {
    strings(copyByLocale[locale], all);
    strings(getHomeCopy(locale), all);
    strings(getDictionary(locale), all);
    strings(getFaq(locale), all);
    strings(getWorks(locale), all);
    strings(getProjects(locale).map((p) => ({ ...p, stack: [] })), all);
    strings(getMicroapps(locale), all);
    strings(getIndustries(locale), all);
  }
  for (const text of all) for (const re of banned) assert.ok(!re.test(text), `"${text.slice(0, 80)}" matches ${re}`);
});

test("LegalAI is not a work, a project or a proof point", () => {
  for (const locale of locales) {
    assert.ok(!getWorks(locale).some((w) => /legal/i.test(w.id)));
    assert.ok(!getProjects(locale).some((p) => /legal/i.test(p.id)));
  }
  for (const a of areaSources) assert.ok(!a.proof.some((id) => /legal/i.test(id)), a.id);
});

test("the old showreel, the hero prototypes and the vendored 3D library are not public", () => {
  for (const p of ["video", "reel", "explore", "fonts", "images/projects/legalai"]) assert.ok(!existsSync(pub(p)), p);
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  assert.equal(pkg.dependencies.three, undefined);
});

test("brand kit and public icons exist with the expected variants", () => {
  for (const f of [
    "atajolab-logo.svg", "atajolab-logo-light.svg", "atajolab-logo-dark.svg", "atajolab-symbol.svg", "atajolab-profile.png",
    "atajolab-cover-facebook.png", "atajolab-og.png", "favicon.svg", "favicon.ico", "apple-touch-icon.png",
  ]) assert.ok(existsSync(join(root, "brand", f)), f);
  for (const f of ["og-es.png", "og-en.png", "brand/atajolab-icon-192.png", "brand/atajolab-icon-512.png"]) assert.ok(existsSync(pub(f)), f);
  for (const f of ["src/app/icon.svg", "src/app/apple-icon.png", "src/app/favicon.ico", "src/app/manifest.ts"]) assert.ok(existsSync(join(root, f)), f);
});

test("the brand SVGs use the approved palette only and no old green", () => {
  const allowed = new Set(["#0e0e10", "#ff5a1f", "#3b2bff", "#efeae0", "#7d72ff"]);
  for (const f of readdirSync(join(root, "brand")).filter((n) => n.endsWith(".svg"))) {
    const svg = readFileSync(join(root, "brand", f), "utf8");
    for (const c of svg.match(/#[0-9a-fA-F]{6}/g) ?? []) assert.ok(allowed.has(c.toLowerCase()), `${f} uses ${c}`);
    assert.match(svg, /viewBox="0 0 \d+ \d+"/, f);
  }
  const dark = readFileSync(join(root, "brand", "atajolab-logo-dark.svg"), "utf8");
  const light = readFileSync(join(root, "brand", "atajolab-logo.svg"), "utf8");
  assert.ok(dark.includes("#efeae0") && !light.includes("#efeae0"), "the dark variant is the one with light strokes");
});

test("the hosting redirects send the removed LegalAI pages to the portfolio", () => {
  const redirects = readFileSync(pub("_redirects"), "utf8");
  assert.match(redirects, /\/es\/proyectos\/legalai\/\s+\/es\/proyectos\/\s+301/);
  assert.match(redirects, /\/en\/projects\/legalai\/\s+\/en\/projects\/\s+301/);
});
