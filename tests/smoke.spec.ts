import { test, expect } from "@playwright/test";

test.beforeEach(async ({ context }) => {
  await context.addCookies([
    {
      name: "smkt_auth",
      value: "true",
      url: "http://localhost:3000",
    },
  ]);
});

// English dashboard
test("English dashboard loads", async ({ page }) => {
  await page.goto("/en");

  await expect(page).toHaveURL(/\/en$/);
  await expect(
    page.getByRole("heading", { name: /operations hub/i })
  ).toBeVisible();
});

// English documentation
test("English documentation page loads", async ({ page }) => {
  await page.goto("/en/docs");

  await expect(page).toHaveURL(/\/en\/docs$/);
  await expect(
    page.getByRole("heading", { name: /documentation/i })
  ).toBeVisible();
});

// Portuguese dashboard
test("Portuguese dashboard loads", async ({ page }) => {
  await page.goto("/pt");

  await expect(page).toHaveURL(/\/pt$/);
  await expect(
    page.getByRole("heading", { name: /central de operações/i })
  ).toBeVisible();
});

// Portuguese documentation
test("Portuguese documentation page loads", async ({ page }) => {
  await page.goto("/pt/docs");

  await expect(page).toHaveURL(/\/pt\/docs$/);
  await expect(
    page.getByRole("heading", { name: /documentação/i })
  ).toBeVisible();
});
