import { test, expect } from "./fixtures";

test("the portfolio filters by area and reports the count", async ({ page, consoleErrors }) => {
  await page.goto("/en/projects/");
  const tiles = page.locator("main li[data-areas]");
  await expect(tiles).toHaveCount(7);
  await expect(page.getByRole("status")).toHaveText("7 projects");

  await page.getByRole("button", { name: "AI & automation" }).click();
  await expect(page.getByRole("button", { name: "AI & automation" })).toHaveAttribute("aria-pressed", "true");
  await expect(tiles.locator("xpath=self::*[not(@hidden)]")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("1 project");
  await expect(page.locator("main li[data-areas]:not([hidden])").first()).toContainText(/SignalDesk/);

  await page.getByRole("button", { name: "All" }).click();
  await expect(tiles.locator("xpath=self::*[not(@hidden)]")).toHaveCount(7);
  expect(consoleErrors).toEqual([]);
});

test("every project tile leads to a case study, a product page or a live site", async ({ page }) => {
  await page.goto("/es/proyectos/");
  const hrefs = await page.locator("main li[data-areas] a").evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).getAttribute("href")));
  expect(hrefs).toHaveLength(7);
  for (const href of hrefs) expect(href, "tile link").toMatch(/^(\/es\/|https:\/\/)/);
  expect(hrefs).toContain("/es/proyectos/adhera/");
  expect(hrefs).toContain("/es/microapps/agendia/");
  expect(hrefs).toContain("https://tienda.atajolab.com.ar/");
});

test("a case study shows the problem, real screenshots, stack and honest disclaimers", async ({ page }) => {
  await page.goto("/es/proyectos/adhera/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Adhera");
  await expect(page.getByRole("heading", { level: 2, name: "El punto de partida" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "La propuesta" })).toBeVisible();
  await expect(page.getByText("Todos los nombres y datos que aparecen en el video y en estas capturas son ficticios.")).toBeVisible();
  const images = page.locator("main figure img");
  expect(await images.count()).toBeGreaterThanOrEqual(3);
  for (const image of await images.all()) await expect(image).toHaveAttribute("alt", /.{20,}/);
});

test("each service area page links to a pre-filled contact form", async ({ page }) => {
  await page.goto("/es/soluciones/diseno-web/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Diseño y desarrollo web");
  await page.getByRole("link", { name: "Consultar por este servicio" }).click();
  await expect(page).toHaveURL(/\/es\/contacto\/\?area=web$/);
  await expect(page.getByRole("radio", { name: "Diseño y desarrollo web" })).toBeChecked();
});

test("the studio page presents the studio, keeps the profiles discreet and does not invent a team", async ({ page }) => {
  await page.goto("/es/estudio/");
  await expect(page.locator("main").getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", "https://www.linkedin.com/in/morelalejandro/");
  await expect(page.locator("main").getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/AlejandroM12");
  const text = await page.locator("main").innerText();
  expect(text).toContain("Fundado por Alejandro Morel");
  expect(text).toMatch(/estudio independiente que combina diseño, tecnología y creatividad/);
  expect(text).not.toMatch(/nuestro equipo de|más de \d+ clientes|premiad|\bCV\b|legalai/i);
});
