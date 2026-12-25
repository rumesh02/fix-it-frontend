import { ADMIN, book, customer, job, quote, worker } from "./support/api";
import { logIn } from "./support/steps";
import { expect, expectNoSidewaysScroll, test } from "./support/test";

/* Every page of someone who is logged in: it opens without errors and fits the screen. */

test("every page of a customer, their professional and an administrator opens and fits the screen", async ({ page: kamal, person, site }) => {
  test.slow();
  const customerAccount = await customer("Kamal");
  const workerAccount = await worker("Sunil");
  // People write long titles, and paste long web addresses.
  const link = `https://example.com/${"photos-of-the-kitchen-".repeat(5)}`;
  const open = await job(customerAccount, "Repair the bathroom tap and replace the old shower and the water heater", link);
  await quote(workerAccount, open);
  const booked = await job(customerAccount, "Fixaleakingkitchensinkandcheckallthepipesunderit, then the tap", link);
  await book(customerAccount, workerAccount, booked, await quote(workerAccount, booked));
  const [sunil, anula] = [await person(), await person()];
  await Promise.all([logIn(kamal, site, customerAccount), logIn(sunil, site, workerAccount), logIn(anula, site, ADMIN)]);

  const shared = [
    "/profile",
    "/notifications",
    "/messages",
    `/messages/${booked}`,
    `/jobs/${open}`,
    `/jobs/${booked}`,
    `/jobs/${booked}/confirmation`,
    `/jobs/${booked}/progress`,
    `/jobs/${booked}/review`,
    `/workers/${workerAccount.id}`,
  ];
  const visit = async (page: typeof kamal, paths: string[]) => {
    for (const path of paths)
      await test.step(path, async () => {
        expect((await page.goto(`/${site}${path}`))?.status()).toBe(200);
        await expect(page.locator("main [class*='animate-pulse']")).toHaveCount(0);
        await expect(page.locator("main")).not.toBeEmpty();
        await expectNoSidewaysScroll(page);
      });
  };
  await Promise.all([
    visit(kamal, [...shared, "/profile/edit", "/my-jobs", `/jobs/${open}/quotations`, `/jobs/${booked}/quotations`, `/jobs/${open}/edit`, "/post-job"]),
    visit(sunil, [...shared, "/jobs", "/my-quotations", "/profile/setup", "/profile/portfolio", `/jobs/${open}/quote`]),
    visit(anula, [`/admin/users/${workerAccount.id}`, `/admin/verifications/${workerAccount.id}`, `/admin/jobs/${booked}`]),
  ]);
});
