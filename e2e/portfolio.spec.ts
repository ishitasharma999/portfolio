import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders the hero, every section and the projects in order", async ({ page }) => {
  await expect(page).toHaveTitle(/Ishita Sharma/);
  await expect(page.getByRole("heading", { level: 1, name: "Ishita Sharma" })).toBeVisible();

  for (const id of ["about", "how-i-work", "experience", "projects", "skills", "education", "contact"]) {
    await expect(page.getByTestId(`section-${id}`)).toBeVisible();
  }

  // Five project cards, newest work first, plus two short internship entries.
  const cards = page.getByTestId("project-card");
  await expect(cards).toHaveCount(5);
  await expect(cards.first().getByRole("heading", { level: 3 })).toHaveText(
    "Brand-Isolated Help Centre (unreleased title)",
  );
  await expect(page.getByTestId("earlier-project")).toHaveCount(2);

  // Writing rule: at most one metric per project.
  for (const card of await cards.all()) {
    expect(await card.getByTestId("project-metric").count()).toBeLessThanOrEqual(1);
  }

  // The page must fit the viewport width (no sideways scrolling on phones).
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("contact links point to the right places", async ({ page }) => {
  await expect(page.getByTestId("contact-email")).toHaveAttribute("href", "mailto:ishitasharma.dev09@gmail.com");
  await expect(page.getByTestId("contact-linkedin")).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/ishitasharma9",
  );
});

test("theme toggle switches between light and dark", async ({ page }) => {
  const html = page.locator("html");
  const toggle = page.getByTestId("theme-toggle");

  // Playwright defaults to a light color scheme, so the page starts light.
  await expect(html).not.toHaveClass(/dark/);

  await toggle.click();
  await expect(html).toHaveClass(/dark/);

  await toggle.click();
  await expect(html).not.toHaveClass(/dark/);
});

test("no confidential names or em dashes in the rendered page", async ({ page }) => {
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/\bShadow\b/i);
  expect(text).not.toMatch(/Catalyst ASM/i);
  expect(text).not.toContain("\u2014");
});
