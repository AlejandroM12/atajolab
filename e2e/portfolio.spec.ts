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

test("the home shows the selected projects rail with four sector proposals and Alquilo Formosa apart", async ({ page }) => {
  await page.goto("/es/");
  const section = page.locator("#proyectos-seleccionados");
  await expect(section.getByRole("heading", { level: 2, name: /Ideas convertidas en\s*soluciones digitales/ })).toBeAttached();
  const cards = section.locator("ul.pf-rail > li:not([data-copy])");
  await expect(cards).toHaveCount(4);
  for (const sector of ["Automotor", "Deportivo", "Inmobiliario", "Salud"]) await expect(section.getByText(sector, { exact: false }).first()).toBeAttached();
  for (const image of await section.locator("ul.pf-rail > li:not([data-copy]) img").all()) await expect(image).toHaveAttribute("alt", /.{40,}/);
  await expect(section.locator("ul.pf-rail a")).toHaveCount(0);
  await expect(section.getByRole("button", { name: /Proyectos (anteriores|siguientes)/ })).toHaveCount(0);
  await expect(section.getByRole("heading", { level: 3, name: "Alquilo Formosa" })).toBeAttached();
  const explore = section.getByRole("link", { name: /Explorar plataforma/ });
  await expect(explore).toHaveAttribute("href", "https://alquileres.atajolab.com.ar");
  await expect(explore).toHaveAttribute("target", "_blank");
  await expect(section.locator("ul.pf-rail > li:not([data-copy])").getByText("Propuesta digital")).toHaveCount(4);
  await expect(page.locator("main")).not.toContainText(/Próximamente/);

  const dots = section.getByRole("button", { name: /Ir al proyecto/ });
  await expect(dots).toHaveCount(4);
  await expect(dots.first()).toHaveAttribute("aria-current", "true");
});

test("the carousel moves with the dots, loops and can be paused", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/es/");
  const section = page.locator("#proyectos-seleccionados");
  const dots = section.getByRole("button", { name: /Ir al proyecto/ });
  await section.scrollIntoViewIfNeeded();
  await dots.nth(2).click();
  await expect(dots.nth(2)).toHaveAttribute("aria-current", "true");
  // The pointer resting on the carousel pauses it, so move away before waiting for autoplay.
  await page.mouse.move(2, 2);
  // Autoplay advances on its own, wraps past the last card and stops once paused.
  await expect(dots.nth(3)).toHaveAttribute("aria-current", "true", { timeout: 8000 });
  await expect(dots.nth(0)).toHaveAttribute("aria-current", "true", { timeout: 8000 });
  await section.getByRole("button", { name: "Pausar desplazamiento automático" }).click();
  await expect(section.getByRole("button", { name: "Reanudar desplazamiento automático" })).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(5800);
  await expect(dots.nth(0)).toHaveAttribute("aria-current", "true");
});

test("with reduced motion the carousel does not advance by itself", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es/");
  const section = page.locator("#proyectos-seleccionados");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(5800);
  await expect(section.getByRole("button", { name: /Ir al proyecto/ }).first()).toHaveAttribute("aria-current", "true");
  await expect(section.getByRole("button", { name: /desplazamiento automático/ })).toHaveCount(0);
});

test("the rail does not overflow the page on a phone", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  await page.goto("/en/");
  await expect(page.locator("#proyectos-seleccionados ul.pf-rail > li:not([data-copy])")).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await context.close();
});
