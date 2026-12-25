import { clearLimits } from "./support/api";
import { expect, expectNoSidewaysScroll, field, fmt, option, test } from "./support/test";

/* The pages anyone can open. */

const PAGES = [
  "",
  "/services",
  "/services/plumbing",
  "/how-it-works",
  "/about",
  "/contact",
  "/login",
  "/register",
  "/become-a-provider",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/privacy",
  "/terms",
];

for (const path of PAGES) {
  test(`${path || "/"} opens, in the right language, and fits the screen`, async ({ page, site }) => {
    const response = await page.goto(`/${site}${path}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", site);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page).toHaveTitle(/FixIT/);
    await expectNoSidewaysScroll(page);
    if (site === "si") expect(await page.locator("h1").first().innerText()).toMatch(/[\u0D80-\u0DFF]/);
  });
}

test("every link on these pages leads somewhere", async ({ page, site, request }) => {
  const links = new Map<string, string>();
  for (const path of PAGES) {
    await page.goto(`/${site}${path}`);
    for (const href of await page.locator("a[href^='/']").evaluateAll((all) => all.map((a) => a.getAttribute("href")!)))
      links.set(href.split("#")[0], path);
  }
  expect(links.size).toBeGreaterThan(20);
  const broken: string[] = [];
  await Promise.all(
    [...links].map(async ([href, from]) => {
      const status = (await request.get(href)).status();
      if (status !== 200) broken.push(`${href} (on ${from || "/"}) answers ${status}`);
    }),
  );
  expect(broken).toEqual([]);
});

test("a wrong address says so, with status 404", async ({ person, site, m }) => {
  const page = await person([/404/]);
  for (const path of ["/no-such-page", "/services/no-such-service"]) {
    expect((await page.goto(`/${site}${path}`))?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m.notFound.title);
  }
});

test("changing the language keeps the page", async ({ page, site, isMobile, m }) => {
  await page.goto(`/${site}/services/painting`);
  if (isMobile) await page.getByRole("button", { name: m.nav.openMenu }).click();
  const other = site === "en" ? "si" : "en";
  await page.locator(`a[hreflang="${other}"], a[lang="${other}"]`).locator("visible=true").first().click();
  await expect(page).toHaveURL(`/${other}/services/painting`);
  await expect(page.locator("html")).toHaveAttribute("lang", other);
});

for (const path of ["/jobs/5", "/post-job?service=plumbing#main-content"]) {
  test(`changing the language of ${path} before its scripts have arrived keeps the page`, async ({ page, site, isMobile }) => {
    test.skip(isMobile, "a phone's menu opens only with the scripts");
    await page.route("**/_next/**/*.js*", () => {}); // Still on their way.
    await page.goto(`/${site}${path}`, { waitUntil: "commit" });
    const other = site === "en" ? "si" : "en";
    await page.locator(`a[hreflang="${other}"]`).locator("visible=true").first().click();
    await expect(page).toHaveURL(`/${other}${path}`);
    // Links without a language now open in this one.
    const cookies = await page.context().cookies();
    expect(cookies.find((cookie) => cookie.name === "fixit-locale")?.value).toBe(other);
  });
}

test("the contact form sends a message", async ({ page, site, m }) => {
  await clearLimits();
  await page.goto(`/${site}/contact`);
  await field(page, "name").fill("Kamal Perera");
  await field(page, "email").fill("kamal@example.com");
  await option(page, "Help with a job", "topic").click();
  await field(page, "message").fill("I have a question about posting a job on FixIT.");
  await page.getByRole("button", { name: m.contact.form.send }).click();
  await expect(page.getByRole("heading", { name: fmt(m.contact.form.thanks, { name: "Kamal" }) })).toBeVisible();
});

test("search engines get a site map, and pages carry their security headers", async ({ request, site, baseURL }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${baseURL}/sitemap.xml`);
  const map = await (await request.get("/sitemap.xml")).text();
  expect(map).toContain(`<loc>${baseURL}/${site}/services/plumbing</loc>`);

  const home = await request.get(`/${site}`);
  const headers = home.headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
  const html = await home.text();
  expect(html).toContain('hrefLang="si"');
  expect(html).toContain('property="og:image"');
});
