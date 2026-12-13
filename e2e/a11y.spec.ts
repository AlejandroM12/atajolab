import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures";

const paths = [
  "/es/",
  "/en/",
  "/es/proyectos/",
  "/es/proyectos/adhera/",
  "/es/proyectos/signaldesk/",
  "/es/soluciones/",
  "/en/solutions/ai-and-automation/",
  "/es/microapps/",
  "/es/microapps/atajolab-qr/",
  "/es/estudio/",
  "/es/contacto/",
  "/es/preguntas-frecuentes/",
];

for (const path of paths) {
  test(`axe finds no WCAG A/AA violations on ${path}`, async ({ page }) => {
    // Reveal animations are skipped so axe reads final colors, not mid-transition ones.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target?.join(" ")} — ${v.help}`);
    expect(summary, summary.join("\n")).toEqual([]);
  });
}

test("the open menu has no WCAG violations either", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es/");
  await page.getByRole("button", { name: "Menú" }).click();
  const results = await new AxeBuilder({ page }).include("[role=dialog]").withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target?.join(" ")}`)).toEqual([]);
});
