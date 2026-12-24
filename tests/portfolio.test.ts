import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { getPortfolioCopy, getPortfolioItems } from "../src/data/portfolio.ts";

const locales = ["es", "en"] as const;

test("the commercial portfolio covers the four sectors with real screenshots and descriptive alt text", () => {
  for (const locale of locales) {
    const items = getPortfolioItems(locale);
    assert.deepEqual(items.map((i) => i.id), ["automotive", "sports", "realEstate", "health"]);
    for (const item of items) {
      assert.ok(existsSync(join("public", item.image.src)), item.image.src);
      assert.ok(item.alt.length > 40, `${item.id} alt ${locale}`);
      assert.ok(item.description.length > 40 && item.highlights.length === 3, item.id);
    }
  }
});

test("proposals are named by sector and never presented as clients, quotes or private links", () => {
  for (const locale of locales) {
    const copy = getPortfolioCopy(locale);
    const text = JSON.stringify([getPortfolioItems(locale), copy]);
    assert.doesNotMatch(text, /Kadosh|Polaris|Ponte|San Mart[ií]n|C&C|C[aá]mara Inmobiliaria/i);
    assert.doesNotMatch(text.replaceAll("https://alquileres.atajolab.com.ar", ""), /https?:\/\/|\/d\/|token|presupuesto|testimonio|testimonial|pr[oó]ximamente|coming soon/i);
    assert.match(text, /datos de muestra|sample data/);
  }
  assert.equal(getPortfolioCopy("es").own.name, "Alquilo Formosa");
  assert.equal(getPortfolioCopy("es").own.href, "https://alquileres.atajolab.com.ar");
  assert.equal(getPortfolioCopy("es").own.cta, "Explorar plataforma");
  assert.equal(getPortfolioCopy("es").proposalBadge, "Propuesta digital");
  assert.ok(existsSync(join("public", getPortfolioCopy("es").own.image.src)));
});
