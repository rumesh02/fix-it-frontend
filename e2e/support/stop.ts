/** Ends the API properly, with its database. Playwright would only kill it, and leave the database running. */
export default async function stop() {
  if (process.env.E2E_KEEP) return;
  await fetch("http://127.0.0.1:8098/stop", { method: "POST" }).catch(() => {});
  await new Promise((resolve) => setTimeout(resolve, 3000));
}
