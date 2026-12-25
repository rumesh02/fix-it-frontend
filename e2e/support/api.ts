import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

/* The API, called directly: to set the scene quickly, and to check what the server itself refuses. */

export const API = "http://localhost:8099";
export const PASSWORD = "browser-tests-only";
export const ADMIN = { email: "admin@example.com", password: PASSWORD };
const MAIL = join(process.env.BACKEND_DIR ?? "../fix-it-backend", "target/e2e/mail");

let count = 0;
/** An address nobody else in this test run has. */
export const newEmail = (name: string) =>
  `${name}.${process.pid}.${Date.now().toString(36)}${count++}@example.com`;

export async function call(
  path: string,
  { token, method = "GET", body }: { token?: string; method?: string; body?: unknown } = {},
) {
  const form = body instanceof FormData;
  const response = await fetch(API + path, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body !== undefined && !form && { "Content-Type": "application/json" }),
    },
    body: form ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

async function must(...args: Parameters<typeof call>) {
  const { status, body } = await call(...args);
  if (status >= 300) throw new Error(`${args[0]} answered ${status}: ${JSON.stringify(body)}`);
  return body.data;
}

export const clearLimits = () =>
  fetch("http://127.0.0.1:8098/clear-limits", { method: "POST" });

const fields = (values: Record<string, string | string[] | Blob>) => {
  const form = new FormData();
  for (const [key, value] of Object.entries(values))
    if (value instanceof Blob) form.append(key, value, value.type === "application/pdf" ? "file.pdf" : "photo.jpg");
    else for (const one of [value].flat()) form.append(key, one);
  return form;
};

export const photo = async () =>
  new Blob([new Uint8Array(await readFile("public/images/service-plumbing.jpeg"))], { type: "image/jpeg" });

/** A real one-page PDF. */
export const PDF = [
  "%PDF-1.4",
  "1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj",
  "2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj",
  "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 200]>>endobj",
  "trailer<</Root 1 0 R>>",
  "%%EOF",
].join("\n");

export type Person = { email: string; password: string; token: string };
export type Worker = Person & { id: number };

async function register(values: Parameters<typeof fields>[0]): Promise<Person> {
  const email = String(values.email);
  const data = await must("/api/auth/register", { method: "POST", body: fields({ ...values, password: PASSWORD }) });
  return { email, password: PASSWORD, token: data.accessToken };
}

/** A customer whose email address is confirmed, through the link in the email. */
export async function customer(name = "Kamal"): Promise<Person> {
  const person = await register({
    role: "customer",
    title: "Mr.",
    firstName: name,
    lastName: "Perera",
    phone: "0771234567",
    email: newEmail(name.toLowerCase()),
    province: "Central",
    district: "Kandy",
    landmark: "Near the clock tower",
  });
  await must("/api/auth/confirm-email", { method: "POST", body: { token: secretIn(await email(person.email)) } });
  return person;
}

/** A plumber in Kandy. Sends an NIC as a PDF; not verified yet. */
export async function newWorker(name = "Sunil"): Promise<Worker> {
  const person = await register({
    role: "provider",
    providerType: "person",
    firstName: name,
    lastName: "Silva",
    phone: "0711234567",
    email: newEmail(name.toLowerCase()),
    photo: await photo(),
    permanentAddress: "12 Temple Road, Kandy",
    currentAddress: "12 Temple Road, Kandy",
    coverage: ["Kandy"],
    workFields: ["plumbing"],
    experience: "3–5 years",
    "employment.status": "contractor",
    nicNumber: "199012345678",
    nicFiles: new Blob([PDF], { type: "application/pdf" }),
  });
  const found = await must(`/api/admin/users?q=${encodeURIComponent(person.email)}`, { token: await admin() });
  return { ...person, id: found.content[0].id };
}

export async function admin() {
  return (await must("/api/auth/login", { method: "POST", body: ADMIN })).accessToken as string;
}

export async function verify(worker: Worker) {
  await must(`/api/admin/workers/${worker.id}/verification`, {
    method: "POST",
    token: await admin(),
    body: { status: "verified" },
  });
}

export async function worker(name = "Sunil") {
  const person = await newWorker(name);
  await verify(person);
  return person;
}

/** A day from today in Sri Lanka, "YYYY-MM-DD". */
export const day = (fromToday: number) =>
  new Date(Date.now() + fromToday * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Colombo" });

export async function job(owner: Person, title = "Fix a leaking kitchen sink", more = "") {
  const posted = await must("/api/jobs", {
    method: "POST",
    token: owner.token,
    body: fields({
      title,
      category: "plumbing",
      description: `The pipe under the kitchen sink leaks whenever the tap is open. ${more}`,
      province: "Central",
      district: "Kandy",
      city: "Peradeniya",
      preferredStartDate: day(5),
      scheduleType: "flexible",
      expectedDuration: "few_hours",
      workersNeeded: "1",
      budgetType: "range",
      budgetMin: "5000",
      budgetMax: "8000",
    }),
  });
  return posted.id as number;
}

export async function quote(from: Person, jobId: number, price = 6500) {
  const sent = await must(`/api/jobs/${jobId}/quotations`, {
    method: "POST",
    token: from.token,
    body: fields({
      price: String(price),
      durationValue: "3",
      durationUnit: "hours",
      proposedStartDate: day(5),
      proposal: "I will replace the seal and the old trap, then test the pipe.",
    }),
  });
  return sent.id as number;
}

/** The customer chooses this quotation and both confirm: the job is booked, and the chat opens. */
export async function book(owner: Person, from: Person, jobId: number, quotationId: number) {
  await must(`/api/quotations/${quotationId}/select`, { method: "POST", token: owner.token });
  await must(`/api/jobs/${jobId}/confirmation/customer`, {
    method: "POST",
    token: owner.token,
    body: { exactAddress: "7/1 Lake Road, Peradeniya", accessNotes: "The gate is green." },
  });
  await must(`/api/jobs/${jobId}/confirmation/worker`, { method: "POST", token: from.token });
}

/** The newest email to this address, as text. Waits for it: emails go out just after the answer. */
export async function email(to: string, after = 0): Promise<string> {
  for (const end = Date.now() + 15_000; Date.now() < end; ) {
    const files = (await readdir(MAIL).catch(() => [])).filter((f) => f.endsWith(` ${to}.txt`)).sort();
    if (files.length > after) return readFile(join(MAIL, files.at(-1)!), "utf8");
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`No email number ${after + 1} to ${to}`);
}

/** The link in an email. */
export function linkIn(text: string) {
  const link = /https?:\/\/\S+#\S+/.exec(text)?.[0];
  if (!link) throw new Error(`No link in: ${text}`);
  return link;
}

export const secretIn = (text: string) => linkIn(text).split("#")[1];
