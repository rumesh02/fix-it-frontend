import { customer, call } from "../support/api";
import { expect, field, test } from "../support/test";

test("after too many wrong passwords, the right one has to wait too", async ({ person, site, m }) => {
  const kamal = await customer();
  for (let i = 0; i < 8; i++) {
    const { status } = await call("/api/auth/login", {
      method: "POST",
      body: { email: kamal.email, password: `wrong-password-${i}` },
    });
    expect(status).toBe(401);
  }
  const page = await person([/429 .*\/api\/auth\/login/]);
  await page.goto(`/${site}/login`);
  await field(page, "email").fill(kamal.email);
  await field(page, "password").fill(kamal.password);
  await page.getByRole("button", { name: m.auth.login.submit, exact: true }).click();
  await expect(page.getByText(m.auth.login.tooMany)).toBeVisible();
});
