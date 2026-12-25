import { ADMIN, book, customer, job, quote, worker } from "./support/api";
import { logIn } from "./support/steps";
import { expect, expectNoSidewaysScroll, test } from "./support/test";

/* Screens between and beyond the two sizes the other tests use. The size is the test's own, whatever the device. */

test.beforeEach(({ isMobile }) => test.skip(isMobile, "the same sizes as on the desktop"));

test("the header fits every screen, on one line, for visitors and after logging in", async ({ page, site, m }) => {
  const kamal = await customer();
  const check = async (who: string) => {
    // Windows' scroll bar, which the tests' browser hides, takes this much of the page.
    await page.addStyleTag({ content: "html { padding-right: 17px }" });
    // Tablets, and laptops whose display is enlarged: 1366 at 125% is 1093.
    for (const width of [320, 768, 1024, 1093, 1151, 1152, 1180, 1279, 1280, 1366, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      await expectNoSidewaysScroll(page);
      const menu = await page.getByRole("button", { name: m.nav.openMenu }).isVisible();
      const links = page.getByRole("navigation", { name: m.nav.mainLabel }).getByRole("link");
      const heights = await links.evaluateAll((all) => all.map((link) => link.getBoundingClientRect().height));
      expect.soft(heights.length, `${who}, ${width} wide: the links, or the menu button`).toBe(menu ? 0 : 5);
      expect.soft(Math.max(0, ...heights), `${who}, ${width} wide: the links on one line`).toBeLessThan(50);
      const right = await page.locator("header a, header button").evaluateAll((all) => Math.max(...all.map((e) => e.getBoundingClientRect().right)));
      expect.soft(right, `${who}, ${width} wide: the header's right end`).toBeLessThanOrEqual(width - 17);
    }
  };
  await page.goto(`/${site}/services`);
  await check("a visitor");
  await logIn(page, site, kamal);
  await page.goto(`/${site}/services`);
  await expect(page.locator(`header a[href="/${site}/notifications"]`).first()).toBeAttached();
  await check("a customer");
});

test("the smallest phones fit the About page, and people with long names and email addresses", async ({ page, person, site }) => {
  const size = { width: 320, height: 568 };
  await page.setViewportSize(size);
  await page.goto(`/${site}/about`);
  await expectNoSidewaysScroll(page);

  const name = "Venkatanarasimharajuvaripeta";
  const [owner, professional] = [await customer(name), await worker(name)];
  const id = await job(owner);
  const quotation = await quote(professional, id);
  await logIn(page, site, owner);
  await page.goto(`/${site}/jobs/${id}/quotations`);
  await expect(page.locator("main").getByText(name).first()).toBeVisible();
  await expectNoSidewaysScroll(page);
  await book(owner, professional, id, quotation);
  await page.goto(`/${site}/jobs/${id}/confirmation`);
  await expect(page.locator("main").getByText(name).first()).toBeVisible();
  await expectNoSidewaysScroll(page);

  const admin = await person();
  await admin.setViewportSize(size);
  await logIn(admin, site, ADMIN);
  await admin.goto(`/${site}/admin/jobs/${id}`);
  await expect(admin.getByText(owner.email).first()).toBeVisible();
  await expectNoSidewaysScroll(admin);
});
