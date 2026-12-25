import { defineConfig, devices } from "@playwright/test";
import type { Options } from "./e2e/support/test";

/*
 * Browser tests of the whole site: the built website against the real API, with a database, files and emails of their
 * own that start empty (E2eServer in the backend). Nothing here touches your local data, and it can run next to
 * `npm run dev`. The backend's repository must be next to this one, or in BACKEND_DIR.
 *
 *   npm run e2e                         everything
 *   npm run e2e -- job --project=phone-si    one file, on one device and language
 *   npx playwright show-report          what happened last time
 *
 * With E2E_KEEP=1 the API stays up afterwards, so while writing tests you can start both servers yourself (the commands
 * are at the end of this file) and skip the wait. To end that API: curl -X POST http://127.0.0.1:8098/stop
 *
 * They use the Chrome that is already installed.
 */
const backend = process.env.BACKEND_DIR ?? "../fix-it-backend";
const SITE = "http://localhost:3099";
const API = "http://localhost:8099";

const desktop = { viewport: { width: 1280, height: 800 } };
// The width of most phones sold in Sri Lanka, with touch.
const phone = { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } };

export default defineConfig<Options>({
  testDir: "e2e",
  outputDir: "test-results",
  fullyParallel: true,
  // Each one is a browser with several people in it: more than two fill a laptop's memory.
  workers: Number(process.env.E2E_WORKERS ?? 2),
  forbidOnly: !!process.env.CI,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: SITE,
    channel: "chrome",
    actionTimeout: 15_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    timezoneId: "Asia/Colombo",
    // Still backgrounds: without a graphics card, drawing the moving ones keeps the whole processor busy.
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    { name: "desktop-en", use: { ...desktop, site: "en" } },
    { name: "desktop-si", use: { ...desktop, site: "si" } },
    { name: "phone-en", use: { ...phone, site: "en" } },
    { name: "phone-si", use: { ...phone, site: "si" } },
    // Counts wrong passwords, so nothing else may run (and forget them) meanwhile.
    {
      name: "limits",
      testDir: "e2e/limits",
      use: { ...desktop, site: "si" },
      dependencies: ["desktop-en", "desktop-si", "phone-en", "phone-si"],
    },
  ].map((project) =>
    project.name === "limits" ? project : { ...project, testIgnore: "limits/**" },
  ) as never,
  globalTeardown: "./e2e/support/stop.ts",
  webServer: [
    {
      command: `${process.platform === "win32" ? ".\\mvnw.cmd" : "./mvnw"} -B -q spring-boot:test-run "-Dspring-boot.run.main-class=com.fixit.backend.support.E2eServer"`,
      cwd: backend,
      url: `${API}/api/health`,
      timeout: 240_000,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npx next build && npx next start --port 3099",
      url: `${SITE}/en`,
      timeout: 240_000,
      reuseExistingServer: !process.env.CI,
      env: { NEXT_PUBLIC_API_URL: API, NEXT_PUBLIC_SITE_URL: SITE },
    },
  ],
});
