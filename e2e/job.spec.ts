import { call, customer, day, job, quote, worker } from "./support/api";
import { logIn } from "./support/steps";
import { around, expect, expectNoSidewaysScroll, fmt, option, test } from "./support/test";

/* The way of a job, from posting it to the review: the reason FixIT exists. */

test("a job goes from posted to reviewed", async ({ page: kamal, person, site, m }) => {
  test.slow();
  const customerAccount = await customer("Kamal");
  const workerAccount = await worker("Sunil");
  const other = await worker("Ravi");
  const sunil = await person();
  const title = `Fix a leaking kitchen sink ${Date.now()}`;

  await test.step("Kamal posts a job with a photo", async () => {
    await logIn(kamal, site, customerAccount);
    await kamal.goto(`/${site}/post-job?service=plumbing`);
    await kamal.getByRole("textbox", { name: m.jobs.form.title }).fill(title);
    await kamal
      .getByRole("textbox", { name: m.jobs.form.description })
      .fill("The pipe under the kitchen sink leaks whenever the tap is on.");
    await kamal.getByRole("button", { name: m.common.continue }).click();
    // Their own district is already chosen.
    await expect(kamal.getByRole("combobox", { name: m.jobs.form.district })).toHaveValue("Kandy");
    await kamal.getByRole("textbox", { name: m.jobs.form.city }).fill("Peradeniya");
    await kamal.getByRole("button", { name: m.common.continue }).click();
    await kamal.locator('input[type="date"]').fill(day(5));
    await option(kamal, "few_hours", "expectedDuration").click();
    await kamal.getByRole("button", { name: m.common.continue }).click();
    await kamal.locator('input[type="file"][accept*="image"]').first().setInputFiles("public/images/service-plumbing.jpeg");
    await expectNoSidewaysScroll(kamal);
    await kamal.getByRole("button", { name: m.jobs.form.postMyJob }).click();
    await expect(kamal).toHaveURL(/\/jobs\/\d+$/);
    await expect(kamal.getByRole("heading", { name: title })).toBeVisible();
    const photo = kamal.getByRole("img", { name: "service-plumbing.jpeg" });
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  });
  const jobId = Number(/\/jobs\/(\d+)$/.exec(kamal.url())![1]);

  await test.step("Sunil hears about it, and sends a quotation", async () => {
    await logIn(sunil, site, workerAccount);
    await sunil.goto(`/${site}/notifications`);
    await sunil.getByText(fmt(m.notifications.phrases.new_job, { job: title })).click();
    await expect(sunil).toHaveURL(`/${site}/jobs/${jobId}`);
    // Neither the address nor the phone number is there yet.
    await expect(sunil.locator("body")).not.toContainText("77 123 4567");
    await sunil.goto(`/${site}/jobs/${jobId}/quote`);
    await sunil.getByRole("textbox", { name: m.quoteForm.price }).fill("6500");
    await sunil.getByRole("textbox", { name: m.quoteForm.time }).fill("3");
    await sunil.getByRole("combobox", { name: m.quoteForm.in }).selectOption("hours");
    await sunil.locator('input[type="date"]').fill(day(5));
    await sunil
      .getByRole("textbox", { name: m.quoteForm.plan })
      .fill("I will replace the seal and the old trap, then test the pipe.");
    await expectNoSidewaysScroll(sunil);
    await sunil.getByRole("button", { name: m.quoteForm.send }).click();
    await expect(sunil).toHaveURL(`/${site}/jobs/${jobId}`);
  });

  await test.step("Kamal compares the quotations and chooses Sunil", async () => {
    await quote(other, jobId, 7200);
    await kamal.goto(`/${site}/jobs/${jobId}/quotations`);
    await expect(kamal.getByText(/7,200/).locator("visible=true").first()).toBeVisible();
    await expectNoSidewaysScroll(kamal);
    const card = kamal.getByRole("listitem").filter({ hasText: "Sunil Silva" }).last();
    await card.getByRole("button", { name: m.compare.card.select, exact: true }).click();
    await card.getByRole("button", { name: m.compare.card.selectYes }).click();
    await expect(kamal.getByText(around(m.compare.selected, { name: "Sunil Silva", price: /.*6,500/ }))).toBeVisible();
  });

  await test.step("both confirm, and see each other's contact details", async () => {
    await kamal.goto(`/${site}/jobs/${jobId}/confirmation`);
    await kamal.getByRole("textbox", { name: m.confirm.address }).fill("7/1 Lake Road, Peradeniya");
    await kamal.getByRole("button", { name: around(m.confirm.confirmFor, { price: /.*6,500/ }) }).click();
    await expect(kamal.getByText(m.confirm.youConfirmed)).toBeVisible();

    await sunil.goto(`/${site}/jobs/${jobId}/confirmation`);
    await expect(sunil.locator("body")).not.toContainText("Lake Road");
    await sunil.getByRole("button", { name: m.confirm.confirmJob }).click();
    await expect(sunil.getByText("7/1 Lake Road, Peradeniya")).toBeVisible();
    await expect(sunil.getByRole("link", { name: /77 ?123 ?4567/ })).toBeVisible();
    await expectNoSidewaysScroll(sunil);
  });

  await test.step("they chat, and messages arrive by themselves", async () => {
    await kamal.goto(`/${site}/messages/${jobId}`);
    await sunil.goto(`/${site}/messages/${jobId}`);
    await expect(sunil.getByRole("textbox", { name: m.chat.message })).toBeVisible();
    await kamal.getByRole("textbox", { name: m.chat.message }).fill("The gate is green.");
    await kamal.getByRole("button", { name: m.chat.send, exact: true }).click();
    await expect(sunil.getByText("The gate is green.").last()).toBeVisible();
    await sunil.getByRole("textbox", { name: m.chat.message }).fill("Thank you, see you then.");
    await sunil.getByRole("button", { name: m.chat.send, exact: true }).click();
    await expect(kamal.getByText("Thank you, see you then.").last()).toBeVisible();
    await expectNoSidewaysScroll(kamal);
  });

  await test.step("Kamal marks it complete and rates the work, and everyone can read it", async () => {
    await kamal.goto(`/${site}/jobs/${jobId}/review`);
    await kamal.getByRole("button", { name: m.reviews.complete.button }).click();
    await kamal.getByRole("button", { name: m.reviews.complete.yes }).click();
    const groups = kamal.locator("main").getByRole("group");
    await expect(groups).toHaveCount(5);
    for (let i = 0; i < 5; i++) await option(groups.nth(i), "5").click();
    await kamal.getByRole("textbox", { name: m.reviews.form.comment }).fill("Quick and tidy work.");
    await expectNoSidewaysScroll(kamal);
    await kamal.getByRole("button", { name: m.reviews.form.post }).click();
    await expect(kamal.getByText(fmt(m.reviews.page.thanks, { name: "Sunil Silva" })).or(
      kamal.getByText(around(m.reviews.page.thanksEdit, { name: "Sunil Silva", date: /.*/ })))).toBeVisible();

    const visitor = await person();
    await visitor.goto(`/${site}/workers/${workerAccount.id}`);
    await expect(visitor.getByText("Quick and tidy work.")).toBeVisible();
    await expectNoSidewaysScroll(visitor);
  });
});

test("professionals never see each other's quotations, nor strangers a job's papers", async () => {
  const kamal = await customer("Kamal");
  const stranger = await customer("Nuwan");
  const sunil = await worker("Sunil");
  const ravi = await worker("Ravi");
  const jobId = await job(kamal);
  const quotation = await quote(sunil, jobId);

  const status = async (path: string, token?: string, method = "GET") => (await call(path, { token, method })).status;
  expect(await status(`/api/quotations/${quotation}`, ravi.token)).toBe(404);
  expect(await status(`/api/jobs/${jobId}/quotations`, ravi.token)).toBe(403);
  expect(await status(`/api/jobs/${jobId}/quotations`, stranger.token)).toBe(404);
  expect(await status(`/api/quotations/${quotation}/select`, stranger.token, "POST")).toBe(404);
  expect(await status(`/api/jobs/${jobId}/quotations`)).toBe(401);
  expect(await status(`/api/jobs/${jobId}/messages`, ravi.token)).toBe(404);
  // Without the times: their fractions of a second can happen to contain the price.
  const seen = JSON.stringify((await call(`/api/jobs/${jobId}`, { token: ravi.token })).body)
    .replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, "");
  expect(seen).not.toContain("6500");
  expect(seen).not.toContain(kamal.email);
});
