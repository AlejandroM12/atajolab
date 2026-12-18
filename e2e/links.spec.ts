import { test, expect } from "./fixtures";

const entries = ["/es/", "/en/", "/es/proyectos/", "/en/projects/", "/es/soluciones/", "/en/solutions/", "/es/microapps/", "/en/microapps/", "/es/estudio/", "/en/studio/", "/es/contacto/", "/en/contact/"];

test("every internal link on the main pages answers 200 and external links are safe", async ({ page, request }) => {
  const internal = new Set<string>();
  const external = new Map<string, string | null>();
  for (const entry of entries) {
    await page.goto(entry);
    const links = await page.locator("a[href]").evaluateAll((anchors) =>
      anchors.map((a) => ({ href: (a as HTMLAnchorElement).getAttribute("href") ?? "", rel: (a as HTMLAnchorElement).rel, target: (a as HTMLAnchorElement).target })),
    );
    for (const link of links) {
      if (link.href.startsWith("/")) internal.add(link.href.split("#")[0].split("?")[0]);
      else if (link.href.startsWith("http")) {
        // New-tab links must not leak the opener.
        if (link.target === "_blank") expect(link.rel, link.href).toMatch(/noopener/);
        external.set(link.href, link.rel);
      }
    }
  }
  expect(internal.size).toBeGreaterThan(30);
  for (const href of internal) {
    if (href === "" || /\.(png|svg|webp|xml|txt)$/.test(href)) continue;
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
  // The destinations we promise are the ones we link to.
  expect([...external.keys()]).toEqual(
    expect.arrayContaining(["https://tienda.atajolab.com.ar/", "https://www.linkedin.com/in/morelalejandro/", "https://github.com/AlejandroM12"]),
  );
});
