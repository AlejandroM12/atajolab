import { test, expect } from "./fixtures";

const pages = {
  es: [
    "/es/",
    "/es/proyectos/",
    "/es/proyectos/adhera/",
    "/es/proyectos/signaldesk/",
    "/es/soluciones/",
    "/es/soluciones/ia-y-automatizacion/",
    "/es/microapps/",
    "/es/microapps/atajolab-qr/",
    "/es/estudio/",
    "/es/contacto/",
    "/es/preguntas-frecuentes/",
  ],
  en: [
    "/en/",
    "/en/projects/",
    "/en/projects/adhera/",
    "/en/projects/signaldesk/",
    "/en/solutions/",
    "/en/solutions/video-editing/",
    "/en/microapps/",
    "/en/microapps/atajolab-qr/",
    "/en/studio/",
    "/en/contact/",
    "/en/faq/",
  ],
};

for (const [locale, paths] of Object.entries(pages)) {
  test(`every ${locale} page renders cleanly, with one h1 and no horizontal overflow`, async ({ page, consoleErrors }) => {
    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `horizontal overflow on ${path}`).toBeLessThanOrEqual(0);
    }
    expect(consoleErrors).toEqual([]);
  });
}

test("desktop header navigation works in both languages and marks the current section", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop navigation only");
  await page.goto("/es/");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await nav.getByRole("link", { name: "Servicios" }).click();
  await expect(page).toHaveURL(/\/es\/soluciones\/$/);
  await expect(nav.getByRole("link", { name: "Servicios" })).toHaveAttribute("aria-current", "page");

  await page.goto("/en/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Products" }).click();
  await expect(page).toHaveURL(/\/en\/microapps\/$/);
});

test("the full-screen menu opens, traps focus, closes with Escape and navigates", async ({ page }) => {
  await page.goto("/en/");
  const button = page.getByRole("button", { name: "Menu" });
  await button.click();
  const dialog = page.getByRole("dialog", { name: "Main menu" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: /Close/ })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(button).toBeFocused();

  await button.click();
  await page.getByRole("dialog", { name: "Main menu" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/en\/solutions\/$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(button).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => window.scrollY), "navigation lands at the top").toBe(0);
});

test("skip link is the first focusable element", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard navigation");
  await page.goto("/en/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
});
