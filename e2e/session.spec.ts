import { customer } from "./support/api";
import { openLine, type Line } from "./support/line";
import { logIn } from "./support/steps";
import { expect, field, test as base } from "./support/test";

/*
 * Staying logged in. The server swaps the login's cookie each time it is used and refuses the old one, so a new
 * cookie that never reaches the browser ends the login. These tests decide when each answer arrives.
 */

const REFRESH = "/api/auth/refresh";

const test = base.extend<{ line: Line }>({
  line: async ({}, provide) => {
    const line = await openLine();
    await provide(line);
    await line.close();
  },
  proxy: async ({ line }, provide) => provide({ server: line.server }),
});

test("someone who logs in just after the site asked who they are stays logged in on the next page", async ({ page, line, site, m }) => {
  const kamal = await customer();
  const refreshes = line.hold(REFRESH);
  const logins = line.hold("/api/auth/login");
  await page.goto(`/${site}/login`);
  await field(page, "email").fill(kamal.email);
  await field(page, "password").fill(kamal.password);
  await page.getByRole("button", { name: m.auth.login.submit, exact: true }).click();
  await expect.poll(() => [refreshes.answers.length, logins.answers.length]).toEqual([1, 1]);

  // "Nobody is logged in" arrives, and before the site asks once more, so does the login.
  expect(refreshes.answers[0].status).toBe(401);
  const nobody = page.waitForResponse((response) => response.url().endsWith(REFRESH));
  refreshes.answers[0].deliver();
  await nobody;
  logins.answers[0].deliver();
  await expect(page).toHaveURL(`/${site}/profile`);

  // It no longer needs to ask. (Longer than its pause before asking again.)
  await page.waitForTimeout(1_500);
  expect.soft(refreshes.answers.slice(1), "refreshes after logging in").toEqual([]);

  refreshes.stop();
  await page.goto(`/${site}/my-jobs`);
  await page.goto(`/${site}/profile`);
  await expect(page.locator("main").getByText(kamal.email).first()).toBeVisible();
});

for (const leave of ["reloading", "opening another page"] as const) {
  test(`${leave} while the login is being renewed keeps it`, async ({ page, line, site }) => {
    const kamal = await customer();
    await logIn(page, site, kamal);
    const refreshes = line.hold(REFRESH);
    await page.goto(`/${site}/profile`);
    await expect.poll(() => refreshes.answers.length).toBe(1);
    expect(refreshes.answers[0].status).toBe(200);
    refreshes.stop();

    // The server has swapped the cookie, and the page is left before the new one arrives.
    if (leave === "reloading") await page.reload({ waitUntil: "commit" });
    else await page.goto(`/${site}/profile?again`, { waitUntil: "commit" });
    refreshes.answers[0].deliver();
    await expect(page.locator("main").getByText(kamal.email).first()).toBeVisible();
  });
}
