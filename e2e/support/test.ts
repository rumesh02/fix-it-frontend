import { expect, test as base, type Browser, type Locator, type Page } from "@playwright/test";
import en from "../../messages/en.json";
import si from "../../messages/si.json";
import { clearLimits } from "./api";

export type Site = "en" | "si";
export type Options = { site: Site };
type Messages = typeof en;

/** Fills {name} places in a text, like the site does. */
export const fmt = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (whole, key) => String(values[key] ?? whole));

/** A part of a text that has {places} in it, to look for it on a page. */
export const around = (text: string, values: Record<string, string | RegExp>) =>
  new RegExp(
    text
      .split(/(\{\w+\})/)
      .map((part) => {
        const value = values[part.slice(1, -1)];
        if (value instanceof RegExp) return value.source;
        return (value ?? part).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join(""),
  );

/**
 * Fails the test if the page reports an error, or the browser blocks something because of the security policy.
 * A refused API call shows in the console too; a test that wants one names it in `expected`.
 */
export function watch(page: Page, expected: RegExp[] = []) {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`${page.url()}: ${error}`));
  page.on("console", (message) => {
    const text = message.text();
    if (message.type() !== "error") return;
    const where = `${text} ${message.location().url}`;
    // Visitors who aren't logged in: the site asks, and the API says no.
    if (/401 .*\/api\/auth\/refresh/.test(where)) return;
    if (expected.some((pattern) => pattern.test(where))) return;
    problems.push(`${page.url()}: ${where}`);
  });
  return problems;
}

/** A form's field by its name. Next keeps the page you came from, hidden: its fields don't count. */
export const field = (page: Page, name: string) =>
  page.locator(`[name="${name}"]`).filter({ visible: true });

/** The option of a choice, to click like a person does: on its label (the real radio button is hidden inside it). */
export const option = (within: Page | Locator, value: string, name?: string) =>
  within.locator(`label:has(input${name ? `[name="${name}"]` : ""}[value="${value}"])`).filter({ visible: true });

/** The page is no wider than the screen: nothing to scroll sideways, and nothing out of reach. */
export async function expectNoSidewaysScroll(page: Page) {
  const tooWide = await page.evaluate(() => {
    const screen = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= screen) return [];
    const clipped = (e: Element | null): boolean =>
      !!e && e !== document.body && (getComputedStyle(e).overflowX !== "visible" || clipped(e.parentElement));
    // What sticks out, outermost first: the first few say where to look.
    return [...document.body.querySelectorAll("*")]
      .filter((e) => e.getBoundingClientRect().right > screen + 1 && !clipped(e.parentElement))
      .slice(0, 4)
      .map((e) => `${e.tagName.toLowerCase()}.${e.getAttribute("class")?.slice(0, 80)} "${e.textContent?.slice(0, 40)}"`);
  });
  expect.soft(tooWide, `${page.url()} is wider than the screen`).toEqual([]);
}

export const test = base.extend<
  Options & {
    m: Messages;
    /** Problems the test's own page reported; checked at the end. */
    problems: string[];
    /** Another person, in a browser of their own. `expected`: refusals this test is about, not mistakes. */
    person: (expected?: RegExp[]) => Promise<Page>;
    limits: void;
  }
>({
  site: ["en", { option: true }],
  m: async ({ site }, provide) => provide(site === "en" ? en : si),
  problems: [
    async ({ page }, provide) => {
      const problems = watch(page);
      await provide(problems);
      expect(problems, "errors on the page").toEqual([]);
    },
    { auto: true },
  ],
  person: async ({ browser, contextOptions, viewport, isMobile, hasTouch, userAgent, baseURL }, provide) => {
    const opened: { page: Page; problems: string[] }[] = [];
    await provide(async (expected) => {
      const context = await (browser as Browser).newContext({
        ...contextOptions,
        viewport,
        isMobile,
        hasTouch,
        userAgent,
        baseURL,
        timezoneId: "Asia/Colombo",
      });
      const page = await context.newPage();
      opened.push({ page, problems: watch(page, expected) });
      return page;
    });
    for (const { page, problems } of opened) {
      await page.context().close();
      expect(problems, "errors on another person's page").toEqual([]);
    }
  },
  // Every test comes from one address, so together they would soon be asked to wait.
  limits: [
    async ({}, provide) => {
      await clearLimits();
      await provide();
    },
    { auto: true },
  ],
});

export { expect };
