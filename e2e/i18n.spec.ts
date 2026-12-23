import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

/**
 * Header switcher on desktop; on phones the switcher lives in the full-screen menu.
 * Only the visible, non-hidden navigation is returned by role queries.
 */
async function switchLanguage(page: Page, label: "Idioma" | "Language", target: "English" | "Español") {
  const visible = await page.getByRole("navigation", { name: label }).count();
  if (visible === 0) await page.getByRole("button", { name: /^(Menú|Menu)$/ }).click();
  await page.getByRole("navigation", { name: label }).getByRole("link", { name: target }).click();
}

test("the root forwards to the Spanish home", async ({ page, consoleErrors }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es-AR");
  expect(consoleErrors).toEqual([]);
});

test("switching language keeps the section", async ({ page, consoleErrors }) => {
  await page.goto("/es/soluciones/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Servicios.");

  await switchLanguage(page, "Idioma", "English");
  await expect(page).toHaveURL(/\/en\/solutions\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Services.");

  await switchLanguage(page, "Language", "Español");
  await expect(page).toHaveURL(/\/es\/soluciones\/$/);
  expect(consoleErrors).toEqual([]);
});

test("a service area and a project map to their translation", async ({ page }) => {
  await page.goto("/es/soluciones/edicion-audiovisual/");
  await switchLanguage(page, "Idioma", "English");
  await expect(page).toHaveURL(/\/en\/solutions\/video-editing\/$/);

  await page.goto("/es/proyectos/signaldesk/");
  await switchLanguage(page, "Idioma", "English");
  await expect(page).toHaveURL(/\/en\/projects\/signaldesk\/$/);
});

test("localized microapp slugs map to each other", async ({ page }) => {
  await page.goto("/es/microapps/agendia/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Que tus clientes reserven turno online");
  await switchLanguage(page, "Idioma", "English");
  await expect(page).toHaveURL(/\/en\/microapps\/agendia\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Let your clients book appointments online");
});

test("catalog filters survive the language switch", async ({ page }) => {
  await page.goto("/es/microapps/?categoria=finanzas");
  await expect(page.locator("main ul.grid > li")).toHaveCount(1);
  await switchLanguage(page, "Idioma", "English");
  await expect(page).toHaveURL(/\/en\/microapps\/\?category=finance$/);
  await expect(page.locator("main ul.grid > li")).toHaveCount(1);
  await expect(page.getByRole("radio", { name: /Costs & pricing/ })).toBeChecked();
});

test("the current language is marked in the switcher", async ({ page, isMobile }) => {
  await page.goto("/en/");
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "Language" });
  await expect(nav.getByRole("link", { name: "English" })).toHaveAttribute("aria-current", "true");
  await expect(nav.getByRole("link", { name: "Español" })).toHaveAttribute("href", "/es/");
});

test("unknown URLs get the bilingual 404 page", async ({ page }) => {
  const response = await page.goto("/es/no-existe/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "No encontramos esta página" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "We couldn't find this page" })).toBeVisible();
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
});
