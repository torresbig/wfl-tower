import { expect, test } from "@playwright/test";

test("Wings for Life logo loads and fits the desktop hero on the right", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const logo = page.getByRole("img", { name: "Wings for Life World Run" });
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);

  const logoBox = await logo.boundingBox();
  const headingBox = await page.getByRole("heading", { name: /Laufen\. Rollen\. Hoffnung bewegen\./ }).boundingBox();
  expect(logoBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  expect(logoBox!.x).toBeGreaterThan(headingBox!.x + headingBox!.width * 0.65);
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(1440);
});

test("Wings for Life logo remains visible and right-aligned on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const logo = page.getByRole("img", { name: "Wings for Life World Run" });
  await expect(logo).toBeVisible();
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);

  const logoBox = await logo.boundingBox();
  const headingBox = await page.getByRole("heading", { name: /Laufen\. Rollen\. Hoffnung bewegen\./ }).boundingBox();
  expect(logoBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  expect(logoBox!.x + logoBox!.width).toBeGreaterThan(350);
  expect(headingBox!.y).toBeGreaterThan(logoBox!.y + logoBox!.height);
  expect(await page.locator("body").evaluate((body) => body.scrollWidth)).toBeLessThanOrEqual(390);
});
