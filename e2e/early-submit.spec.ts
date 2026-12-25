import type { Page } from "@playwright/test";
import { customer, PASSWORD } from "./support/api";
import { expect, field, test } from "./support/test";

/** Holds back the site's scripts, as a slow connection does. Returns what lets them through. */
async function holdScripts(page: Page) {
  let release = () => {};
  const released = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\/_next\/static\/.*\.js/, async (route) => {
    await released;
    await route.continue();
  });
  return release;
}

test("logging in before the page has finished loading keeps the password out of the address", async ({ page, site, m }) => {
  const person = await customer("Ruwan");
  const asked: string[] = [];
  page.on("request", (request) => asked.push(`${request.method()} ${request.url()}`));
  const release = await holdScripts(page);

  await page.goto(`/${site}/login`, { waitUntil: "commit" });
  await field(page, "email").fill(person.email);
  await field(page, "password").fill(person.password);
  await page.getByRole("button", { name: m.auth.login.submit }).click({ noWaitAfter: true });
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(`/${site}/login`);
  await expect(field(page, "password")).toHaveValue(person.password);

  // Once the scripts are there, it logs in by itself, once.
  release();
  await expect(page).toHaveURL(`/${site}/profile`);
  expect(asked.filter((url) => /^POST .*\/api\/auth\/login$/.test(url))).toHaveLength(1);
  expect(asked.filter((url) => url.includes(PASSWORD) || url.includes("password="))).toEqual([]);
});

test("every form that comes with its page waits for the page's scripts", async ({ request, site }) => {
  let forms = 0;
  for (const path of ["login", "forgot-password", "register", "become-a-provider", "contact", "reset-password",
    "verify-email", "jobs", "post-job", "services", "how-it-works", "about", ""]) {
    const html = await (await request.get(`/${site}/${path}`)).text();
    for (const form of html.match(/<form\b[^>]*>/g) ?? []) {
      forms++;
      expect(form, path).toContain("data-early-submit");
      expect(form, path).toContain('method="post"');
      expect(html.indexOf("data-early-submit"), "the script comes before the forms").toBeLessThan(html.indexOf(form));
    }
  }
  expect(forms).toBeGreaterThanOrEqual(5);
});
