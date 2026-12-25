import type { Page } from "@playwright/test";
import en from "../../messages/en.json";
import si from "../../messages/si.json";
import { expect, field, type Site } from "./test";

/** Logs in on the site, and waits until the header knows. */
export async function logIn(page: Page, site: Site, { email, password }: { email: string; password: string }) {
  const m = site === "en" ? en : si;
  await page.goto(`/${site}/login`);
  await field(page, "email").fill(email);
  await field(page, "password").fill(password);
  await page.getByRole("button", { name: m.auth.login.submit, exact: true }).click();
  await expect(page).not.toHaveURL(/\/login/);
}
