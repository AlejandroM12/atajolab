import { test, expect } from "./fixtures";

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("animations are off and everything is visible immediately", async ({ page, consoleErrors }) => {
    await page.goto("/es/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    const hidden = await page.evaluate(() =>
      Array.from(document.querySelectorAll("[data-reveal],[data-lines] .line-mask > span,[data-clip]")).filter((el) => {
        const style = getComputedStyle(el);
        return Number(style.opacity) < 0.5 || (el.matches("[data-clip]") && style.clipPath !== "none");
      }).length,
    );
    expect(hidden, "elements still hidden by the motion layer").toBe(0);
    await expect(page.locator(".cursor")).toHaveAttribute("data-on", "false");
    expect(consoleErrors).toEqual([]);
  });

  test("the visual summary does not autoplay but stays operable", async ({ page }) => {
    await page.goto("/es/");
    const reel = page.getByRole("group", { name: /Resumen visual/ });
    await reel.scrollIntoViewIfNeeded();
    const segments = reel.locator(".rs-seg button");
    await expect(reel.getByRole("button", { name: "Reproducir" })).toBeVisible();
    await page.waitForTimeout(3500);
    await expect(segments.nth(0)).toHaveAttribute("aria-current", "true");
    await segments.nth(3).click();
    await expect(segments.nth(3)).toHaveAttribute("aria-current", "true");
  });

  test("the hero does not rotate by itself", async ({ page }) => {
    await page.goto("/es/");
    const first = page.locator(".hs-chip:visible").first();
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(9000);
    await expect(first).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("with motion allowed", () => {
  test("reveals run as the page scrolls and the headline lines settle", async ({ page, consoleErrors }) => {
    await page.goto("/es/");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
    const target = page.locator("#caps-title");
    await target.scrollIntoViewIfNeeded();
    await expect(target).toHaveClass(/is-in/, { timeout: 5000 });
    expect(consoleErrors).toEqual([]);
  });

  test("the headline of an inner page settles", async ({ page }) => {
    await page.goto("/es/estudio/");
    await expect(page.locator("h1[data-lines]")).toHaveClass(/is-in/);
  });

  test("sections below the fold are revealed on scroll and the hero rotates only until touched", async ({ page }) => {
    await page.goto("/es/");
    const reveal = page.locator("[data-reveal]").first();
    await reveal.scrollIntoViewIfNeeded();
    await expect(reveal).toHaveClass(/is-in/, { timeout: 5000 });
    await page.locator(".hs-chip:visible", { hasText: "Inmobiliarias" }).click();
    await page.waitForTimeout(9000);
    await expect(page.locator(".hs-chip:visible", { hasText: "Inmobiliarias" })).toHaveAttribute("aria-pressed", "true");
  });

  test("a failing motion script never leaves content hidden (watchdog)", async ({ page }) => {
    await page.route("**/_next/static/**/*.js", (route) => route.abort());
    await page.goto("/es/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off", { timeout: 8000 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test("a low-power device gets the light experience", async ({ browser }) => {
  const context = await browser.newContext();
  await context.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 2 }));
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/es/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator("html")).toHaveAttribute("data-perf", "lite");
  await context.close();
});

test("the page has no horizontal scroll on a 320px phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/es/", "/es/proyectos/", "/es/soluciones/", "/es/estudio/", "/es/contacto/"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
