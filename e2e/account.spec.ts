import { customer, email, linkIn, newEmail, PASSWORD } from "./support/api";
import { logIn } from "./support/steps";
import { around, expect, expectNoSidewaysScroll, field, option, test } from "./support/test";

test("a customer signs up, confirms their email address, and can post a job", async ({ page, site, m }) => {
  const address = newEmail("nimali");
  await page.goto(`/${site}/register`);
  await page.getByRole("button", { name: m.register.roles.customer.title }).click();
  await option(page, "Mr.", "title").click();
  await field(page, "firstName").fill("Nimali");
  await field(page, "lastName").fill("Fernando");
  await field(page, "phone").fill("077 123 4567");
  await field(page, "email").fill(address);
  await field(page, "password").fill(PASSWORD);
  await page.getByRole("button", { name: m.register.continue }).click();
  await field(page, "province").selectOption("Western");
  await field(page, "district").selectOption("Colombo");
  await field(page, "landmark").fill("Near the park");
  await expectNoSidewaysScroll(page);
  await page.getByRole("button", { name: m.register.create }).click();
  await expect(page).toHaveURL(`/${site}/profile`);

  // Their profile and "Post a job" both ask for the confirmation first.
  const card = page.getByText(around(m.auth.confirmCard.text, { email: address }));
  await expect(card).toBeVisible();
  await page.goto(`/${site}/post-job?service=plumbing`);
  await expect(page.getByRole("heading", { name: m.auth.confirmCard.gateTitle })).toBeVisible();
  await expectNoSidewaysScroll(page);

  // The email is in the language of the site, and so is the page it leads to.
  const link = linkIn(await email(address));
  expect(link).toContain(`/${site}/verify-email#`);
  await page.getByRole("button", { name: m.auth.confirmCard.resend }).click();
  await expect(page.getByText(around(m.auth.confirmCard.sent, { email: address }))).toBeVisible();
  const newest = linkIn(await email(address, 1));
  await page.goto(newest);
  await expect(page.getByRole("heading", { name: m.auth.verify.doneTitle })).toBeVisible();

  await page.goto(`/${site}/post-job?service=plumbing`);
  await expect(page.getByRole("heading", { name: m.jobs.form.steps[0].title })).toBeVisible();
  await expect(page.locator('[name="category"][value="plumbing"]')).toBeChecked();
});

test("a customer corrects a mistyped address", async ({ page, person, site, m }) => {
  const taken = await customer("Ruwan");
  const wrong = newEmail("typo");
  const right = newEmail("right");
  await page.goto(`/${site}/register`);
  await page.getByRole("button", { name: m.register.roles.customer.title }).click();
  await option(page, "Mr.", "title").click();
  await field(page, "firstName").fill("Ishara");
  await field(page, "lastName").fill("Bandara");
  await field(page, "phone").fill("0771234567");
  await field(page, "email").fill(wrong);
  await field(page, "password").fill(PASSWORD);
  await page.getByRole("button", { name: m.register.continue }).click();
  await field(page, "province").selectOption("Western");
  await field(page, "district").selectOption("Colombo");
  await field(page, "landmark").fill("Near the park");
  await page.getByRole("button", { name: m.register.create }).click();

  await page.getByRole("button", { name: m.auth.confirmCard.wrong }).click();
  await field(page, "email").fill(right);
  await field(page, "password").fill(PASSWORD);
  await page.getByRole("button", { name: m.auth.confirmCard.save }).click();
  await expect(page.getByText(around(m.auth.confirmCard.sent, { email: right }))).toBeVisible();
  const other = await person();
  await other.goto(linkIn(await email(right)));
  await expect(other.getByRole("heading", { name: m.auth.verify.doneTitle })).toBeVisible();

  // Coming back to the first tab, the notice is gone by itself.
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(page.getByText(m.auth.confirmCard.title)).toBeHidden();
  expect(taken.email).not.toBe(right);
});

test("signing up with an address that has an account says so, next to it", async ({ person, site, m }) => {
  const taken = await customer("Ruwan");
  const page = await person([/409 .*\/api\/auth\/register/]);
  await page.goto(`/${site}/register`);
  await page.getByRole("button", { name: m.register.roles.customer.title }).click();
  await option(page, "Mr.", "title").click();
  await field(page, "firstName").fill("Ruwan");
  await field(page, "lastName").fill("Perera");
  await field(page, "phone").fill("0771234567");
  await field(page, "email").fill(taken.email);
  await field(page, "password").fill(PASSWORD);
  await page.getByRole("button", { name: m.register.continue }).click();
  await field(page, "province").selectOption("Western");
  await field(page, "district").selectOption("Colombo");
  await field(page, "landmark").fill("Near the park");
  await page.getByRole("button", { name: m.register.create }).click();
  await expect(page.getByText(m.register.errors.emailTaken)).toBeVisible();
  await expect(field(page, "email")).toHaveValue(taken.email);
});

test("a forgotten password is replaced through an email, once", async ({ person, page, site, m }) => {
  const kamal = await customer();
  await page.goto(`/${site}/login`);
  await page.getByRole("link", { name: m.auth.login.forgot }).click();
  await expect(page.getByRole("heading", { name: m.auth.forgot.title })).toBeVisible();
  await field(page, "email").fill(kamal.email);
  await page.getByRole("button", { name: m.auth.forgot.submit }).click();
  await expect(page.getByRole("heading", { name: m.auth.forgot.sentTitle })).toBeVisible();

  const link = linkIn(await email(kamal.email, 1));
  expect(link).toContain(`/${site}/reset-password#`);
  await page.goto(link);
  await field(page, "password").fill("a-new-password");
  await page.getByRole("button", { name: m.auth.reset.submit }).click();
  await expect(page.getByRole("heading", { name: m.auth.reset.doneTitle })).toBeVisible();
  // The used secret is gone from the address bar.
  expect(page.url()).not.toContain("#");
  await logIn(page, site, { email: kamal.email, password: "a-new-password" });

  const again = await person([/400 .*\/reset-password/, /401 .*\/api\/auth\/login/]);
  await again.goto(link);
  await field(again, "password").fill("another-password");
  await again.getByRole("button", { name: m.auth.reset.submit }).click();
  await expect(again.getByRole("heading", { name: m.auth.reset.overTitle })).toBeVisible();
  await again.goto(`/${site}/login`);
  await field(again, "email").fill(kamal.email);
  await field(again, "password").fill(PASSWORD);
  await again.getByRole("button", { name: m.auth.login.submit, exact: true }).click();
  await expect(again.getByText(m.auth.login.incorrect)).toBeVisible();
});
