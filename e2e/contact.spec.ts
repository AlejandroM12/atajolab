import { test, expect } from "./fixtures";

/** The form opens the visitor's email app through a mailto: anchor click; capture it instead of leaving the page. */
async function captureMailto(page: import("@playwright/test").Page) {
  await page.evaluate(() => {
    document.addEventListener(
      "click",
      (event) => {
        const anchor = (event.target as Element).closest("a");
        if (anchor?.href.startsWith("mailto:")) {
          (window as unknown as { __mailto: string }).__mailto = anchor.href;
          event.preventDefault();
        }
      },
      true,
    );
  });
}

test("the contact form validates, then composes a complete email", async ({ page, consoleErrors }) => {
  await page.goto("/en/contact/?area=video");
  await captureMailto(page);
  await expect(page.getByRole("radio", { name: "Video & motion" })).toBeChecked();

  await page.getByRole("button", { name: /Prepare the email/ }).click();
  await expect(page.locator("form").getByRole("alert")).toHaveText("Please fill in your name and email to continue.");
  await expect(page.getByLabel("/ Name")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("/ Name").fill("Ana Pérez");
  await page.getByLabel("/ Your email").fill("ana@example.com");
  await page.getByLabel("/ Message").fill("I need six reels a month.");
  await page.getByRole("button", { name: /Prepare the email/ }).click();

  const href = await page.evaluate(() => (window as unknown as { __mailto: string }).__mailto);
  const url = new URL(href);
  expect(url.protocol).toBe("mailto:");
  expect(decodeURIComponent(url.pathname)).toBe("contacto@atajolab.com.ar");
  expect(url.searchParams.get("subject")).toBe("Inquiry: Video & motion");
  const body = url.searchParams.get("body") ?? "";
  expect(body).toContain("Hi, I'm Ana Pérez.");
  expect(body).toContain("I need six reels a month.");
  expect(body).toContain("My email: ana@example.com");
  expect(consoleErrors).toEqual([]);
});

test("the contact form keeps what the visitor wrote when the topic changes", async ({ page }) => {
  await page.goto("/es/contacto/");
  const message = page.getByLabel("/ Mensaje");
  await expect(message).toHaveValue(/Quiero consultar por un sitio web/);
  await message.fill("Mi mensaje propio");
  await page.getByRole("group").getByText("Software y aplicaciones", { exact: true }).click();
  await expect(message).toHaveValue("Mi mensaje propio");
});

test("the direct email link is real and WhatsApp is not shown until a number is confirmed", async ({ page }) => {
  await page.goto("/es/contacto/");
  await expect(page.locator("aside").getByRole("link", { name: "contacto@atajolab.com.ar" })).toHaveAttribute("href", "mailto:contacto@atajolab.com.ar");
  await expect(page.getByText(/WhatsApp/i)).toHaveCount(0);
});
