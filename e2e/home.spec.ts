import { test, expect } from "./fixtures";

const stage = (page: import("@playwright/test").Page) => page.locator(".hs-stage").first();

test("the home says what AtajoLab is, what it does and how to get in touch within the first screen", async ({ page, consoleErrors }) => {
  await page.goto("/es/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AtajoLab crea webs, software, inteligencia artificial, diseño y video");
  const cta = page.getByRole("link", { name: "Contanos tu idea" }).first();
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute("href", "/es/contacto/");
  await expect(stage(page)).toBeVisible();
  expect(consoleErrors).toEqual([]);
});

test("the home presents services, experiences, industries, video, work, products, method and a brief", async ({ page }) => {
  await page.goto("/es/");
  for (const id of ["caps-title", "exp-title", "ind-title", "av-title", "works-title", "studio-title", "brief-title"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.locator("section#products-title")).toHaveCount(1);
  await expect(page.locator(".sv-row")).toHaveCount(7);
  await expect(page.locator("#works-title").locator("xpath=ancestor::section").locator("ul > li")).toHaveCount(3);
  await expect(page.locator(".ind-btn")).toHaveCount(16);
});

test("the home shows the work without origin labels, clients or testimonials", async ({ page }) => {
  for (const path of ["/es/", "/en/"]) {
    await page.goto(path);
    const text = await page.locator("main").innerText();
    expect(text, path).not.toMatch(/proyecto personal|producto propio|personal project|own product|legalai/i);
    expect(text, path).not.toMatch(/testimonial|award|premiad/i);
  }
});

test("the hero changes sector on a click, labels the demo as a concept and stops rotating", async ({ page, isMobile }) => {
  await page.goto("/es/");
  const chip = page.locator(".hs-chip:visible", { hasText: "Gastronomía" });
  await chip.click();
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".hs-stage").first().locator(".hs-tag")).toContainText(/Concepto digital · Gastronomía/);
  await expect(stage(page).locator(".sk-gastro")).toBeVisible();
  await page.waitForTimeout(1200);
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  if (!isMobile) await expect(page.locator(".hs-chip:visible")).toHaveCount(6);
});

test("the sector demos are inert: no request leaves the site and no navigation happens", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (!["127.0.0.1", "localhost"].includes(url.hostname) && !url.protocol.startsWith("data")) external.push(r.url());
  });
  await page.goto("/es/");
  const start = page.url();
  for (const [sector, action] of [
    ["Gastronomía", "Reservar mesa"],
    ["Salud", "Confirmar turno"],
    ["Moda e indumentaria", "Agregar al carrito"],
  ] as const) {
    await page.locator(".hs-chip:visible", { hasText: sector }).click();
    await stage(page).getByRole("button", { name: action }).click();
  }
  await expect(page).toHaveURL(start);
  expect(external, "external requests").toEqual([]);
});

test("each demo keeps its content inside the stage", async ({ page }) => {
  await page.goto("/es/");
  for (const sector of ["Moda e indumentaria", "Gastronomía", "Inmobiliarias", "Salud", "Comercio y retail", "Creadores de contenido"]) {
    await page.locator(".hs-chip:visible", { hasText: sector }).click();
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(() => {
      const st = document.querySelector(".hs-stage")!;
      const box = st.getBoundingClientRect();
      const tag = st.querySelector(".hs-tag")!.getBoundingClientRect();
      let out = 0;
      let hits = 0;
      for (const el of st.querySelectorAll(".sk *")) {
        if (el.closest(".sk-nav")) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if (r.bottom > box.bottom + 1 || r.right > box.right + 1) out++;
        if (el.matches("button,.sk-pill") && r.bottom > tag.top && r.top < tag.bottom && r.right > tag.left && r.left < tag.right) hits++;
      }
      return { out, hits };
    });
    expect(overflow, sector).toEqual({ out: 0, hits: 0 });
  }
});

test("a service opens with its own live piece and links to its page", async ({ page }) => {
  await page.goto("/es/");
  const row = page.locator(".sv-row", { hasText: "Edición audiovisual" });
  await row.scrollIntoViewIfNeeded();
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".sv-row[aria-expanded=true]")).toHaveCount(1);
  const panel = page.getByRole("region", { name: "Edición audiovisual" });
  await expect(panel.getByRole("link", { name: /Ver el área completa/ })).toHaveAttribute("href", "/es/soluciones/edicion-audiovisual/");
});

test("the industries explorer starts a consultation for the chosen sector", async ({ page }) => {
  await page.goto("/es/");
  const section = page.locator("#industrias");
  await section.locator(".ind-btn", { hasText: "Arquitectura y diseño" }).click();
  await expect(section.locator(".hs-stage .hs-tag")).toContainText("Arquitectura y diseño");
  await section.getByRole("link", { name: /Consultar para arquitectura y diseño/i }).click();
  await expect(page).toHaveURL(/\/es\/contacto\/\?brief=/);
  await expect(page.getByLabel("/ Mensaje")).toHaveValue(/Consultar para Arquitectura y diseño/);
});

test("the visual summary plays by itself, can be paused and jumped through", async ({ page }) => {
  await page.goto("/en/");
  const reel = page.getByRole("group", { name: /visual summary/i });
  await reel.scrollIntoViewIfNeeded();
  const segments = reel.locator(".rs-seg button");
  await expect(segments).toHaveCount(6);
  await expect(segments.nth(0)).toHaveAttribute("aria-current", "true");
  await expect(segments.nth(1)).toHaveAttribute("aria-current", "true", { timeout: 7000 });
  const pause = reel.locator(".rs-pause");
  await expect(pause).toHaveAccessibleName("Pause");
  await pause.click();
  await expect(pause).toHaveAccessibleName("Play");
  await segments.nth(4).click();
  await expect(segments.nth(4)).toHaveAttribute("aria-current", "true");
  await page.waitForTimeout(3300);
  await expect(segments.nth(4)).toHaveAttribute("aria-current", "true");
});

test("the brief carries the free text and the chosen topic to the contact form", async ({ page }) => {
  await page.goto("/es/");
  await page.getByLabel("Contanos qué necesitás, con tus palabras").fill("Quiero reservas online para mi local");
  await page.locator("#brief-title").locator("xpath=ancestor::section").getByRole("button", { name: "IA y automatización" }).click();
  await page.getByRole("button", { name: /Enviar mi consulta/ }).click();
  await expect(page).toHaveURL(/\/es\/contacto\/\?area=ia&brief=/);
  await expect(page.getByRole("radio", { name: "IA y automatización" })).toBeChecked();
  await expect(page.getByLabel("/ Mensaje")).toHaveValue(/Quiero reservas online para mi local/);
});

test("the hero sectors work with the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard only");
  await page.goto("/es/");
  const chip = page.locator(".hs-chip:visible", { hasText: "Salud" });
  await chip.focus();
  await page.keyboard.press("Enter");
  await expect(chip).toHaveAttribute("aria-pressed", "true");
  await expect(chip).toBeFocused();
});

test("the custom cursor follows fine pointers and shows a label over projects", async ({ page, isMobile }) => {
  test.skip(isMobile, "fine pointers only");
  await page.goto("/es/");
  const tile = page.locator("#works-title").locator("xpath=ancestor::section").locator("li a").first();
  await tile.scrollIntoViewIfNeeded();
  const box = await tile.boundingBox();
  await page.mouse.move((box?.x ?? 0) + 40, (box?.y ?? 0) + 40);
  await page.mouse.move((box?.x ?? 0) + 60, (box?.y ?? 0) + 60);
  const cursor = page.locator(".cursor");
  await expect(cursor).toHaveAttribute("data-on", "true");
  await expect(cursor).toHaveAttribute("data-big", "true");
  await expect(cursor).toHaveText("Ver");
});
