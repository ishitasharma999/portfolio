import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders the hero and every section", async ({ page }) => {
  await expect(page).toHaveTitle(/Ishita Sharma/);
  await expect(page.getByRole("heading", { level: 1, name: "Ishita Sharma" })).toBeVisible();

  for (const id of ["about", "experience", "projects", "skills", "education", "contact"]) {
    await expect(page.getByTestId(`section-${id}`)).toBeVisible();
  }

  // Six project cards, each showing exactly one metric line.
  await expect(page.getByTestId("project-card")).toHaveCount(6);
  await expect(page.getByTestId("project-metric")).toHaveCount(6);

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
