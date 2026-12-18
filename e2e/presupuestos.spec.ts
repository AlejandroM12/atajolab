import { test, expect } from "./fixtures";

const site = "https://presupuestos.atajolab.com.ar";

const copy = {
  es: {
    path: "/es/",
    page: "/es/microapps/atajolab-presupuestos/",
    primary: "Crear un presupuesto gratis",
    secondary: "Conocer AtajoLab Presupuestos",
    sections: ["Qué problemas resuelve", "Cómo funciona", "Capturas", "Qué incluye"],
    steps: ["Cargá tus datos", "Mirá la vista previa", "Descargá y compartí"],
    gone: /Próximamente|En desarrollo|Pack Premium/i,
    other: "Otras herramientas",
  },
  en: {
    path: "/en/",
    page: "/en/microapps/atajolab-presupuestos/",
    primary: "Create a quote for free",
    secondary: "Get to know AtajoLab Presupuestos",
    sections: ["Problems it solves", "How it works", "Screenshots", "What's included"],
    steps: ["Enter your details", "Watch the preview", "Download and share"],
    gone: /Coming soon|In development|Premium Pack/i,
    other: "More tools",
  },
} as const;

for (const locale of ["es", "en"] as const) {
  const c = copy[locale];

  test(`${locale}: the home lists AtajoLab Presupuestos and links to its page`, async ({ page }) => {
    await page.goto(c.path);
    const products = page.locator("section#products-title");
    await expect(products.getByRole("link", { name: /AtajoLab Presupuestos/ })).toHaveAttribute("href", c.page);
    for (const image of await products.getByRole("img").all()) await expect(image).toHaveAttribute("alt", /.*/);
  });

  test(`${locale}: the AtajoLab Presupuestos page is complete and points to the product`, async ({ page, consoleErrors }) => {
    await page.goto(c.page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    for (const name of c.sections) await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    for (const step of c.steps) await expect(page.getByRole("heading", { level: 3, name: step })).toBeVisible();
    await expect(page.getByRole("link", { name: c.primary }).first()).toHaveAttribute("href", `${site}/crear`);
    await expect(page.getByRole("link", { name: c.secondary }).first()).toHaveAttribute("href", site);
    await expect(page.locator("main figure img")).toHaveCount(3);
    const text = (await page.locator("main").innerText()).split(c.other)[0];
    expect(text).not.toMatch(c.gone);
    expect(consoleErrors).toEqual([]);
  });

  test(`${locale}: the AtajoLab Presupuestos page has no horizontal scroll on a phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(c.page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("AtajoLab Presupuestos opens from the home products", async ({ page }) => {
  await page.goto("/en/");
  await page.locator("section#products-title").getByRole("link", { name: /AtajoLab Presupuestos/ }).click();
  await expect(page).toHaveURL(/\/en\/microapps\/atajolab-presupuestos\/$/);
});
