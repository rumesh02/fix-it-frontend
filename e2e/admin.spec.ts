import { ADMIN, customer, newWorker } from "./support/api";
import { logIn } from "./support/steps";
import { expect, expectNoSidewaysScroll, test } from "./support/test";

test("an administrator checks a professional's papers and verifies them", async ({ page, person, site, m }) => {
  const sunil = await newWorker("Sunil");
  await logIn(page, site, ADMIN);
  await page.goto(`/${site}/admin/verifications/${sunil.id}`);
  await expect(page.getByRole("heading", { name: "Sunil Silva" })).toBeVisible();

  // The NIC copy, a PDF, opens in a frame on the page.
  await page.getByRole("button", { name: m.admin.worker.view }).last().click();
  const frame = page.locator('iframe[src^="blob:"]').or(page.locator('[role="dialog"] img[src^="blob:"]'));
  await expect(frame.first()).toBeVisible();
  await page.getByRole("button", { name: m.admin.worker.close, exact: true }).click();
  await expectNoSidewaysScroll(page);

  await page.locator("label").filter({ has: page.getByRole("radio", { name: m.admin.worker.options.verified }) }).click();
  await page.getByRole("button", { name: m.admin.worker.save }).click();
  await expect(page.getByText(m.labels.verification.verified).locator("visible=true").first()).toBeVisible();

  const visitor = await person();
  await visitor.goto(`/${site}/workers/${sunil.id}`);
  await expect(visitor.getByRole("heading", { name: "Sunil Silva" })).toBeVisible();
});

for (const path of ["", "/users", "/jobs", "/reviews", "/categories", "/coordination", "/reports", "/audit", "/settings", "/verifications", "/disputes"]) {
  test(`the admin page ${path || "/"} opens for an administrator`, async ({ page, site }) => {
    await logIn(page, site, ADMIN);
    await page.goto(`/${site}/admin${path}`);
    await expect(page.locator("h1").first()).toBeVisible();
    // The page's data has arrived: nothing is still loading.
    await expect(page.locator("main [aria-busy=true], main [class*='animate-pulse']")).toHaveCount(0);
    await expectNoSidewaysScroll(page);
  });
}

test("a customer can't open the admin pages", async ({ person, site, m }) => {
  const page = await person([/403 .*\/api\/admin\//]);
  await logIn(page, site, await customer());
  await page.goto(`/${site}/admin/users`);
  await expect(page.getByText(m.admin.teamOnly)).toBeVisible();
  await expect(page.locator("main")).not.toContainText("@example.com");
});
