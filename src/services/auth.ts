import { clearSession, saveSession } from "@/lib/session";
import type { SessionUser } from "@/types/auth";

export type LogInInput = {
  email: string;
  password: string;
};

type AccountDetails = {
  fullName: string;
  phone: string;
  email: string;
  password: string;
};

export type CustomerSignUp = AccountDetails & { role: "customer" };

export type ProviderSignUp = AccountDetails & {
  role: "provider";
  /** Service category slugs, e.g. "plumbing". */
  services: string[];
  district: string;
  experience: string;
  nicNumber: string;
  nicFront: File;
  nicBack: File;
};

export type SignUpInput = CustomerSignUp | ProviderSignUp;

/*
 * TODO: replace the mock below with calls to the FixIT API
 * (e.g. POST /api/auth/login and a multipart POST /api/auth/register that
 * carries the NIC photos). Until then any email and password are accepted.
 */

const MOCK_ACCOUNTS_KEY = "fixit.mock-accounts";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function readMockAccounts(): Record<string, SessionUser> {
  try {
    return JSON.parse(localStorage.getItem(MOCK_ACCOUNTS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

/** "kamal.perera@example.com" -> "Kamal Perera" */
function nameFromEmail(email: string) {
  return email
    .split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

/** Logs the user in and starts a session. Throws if it fails. */
export async function logIn({ email }: LogInInput): Promise<SessionUser> {
  await wait(600);
  const key = email.toLowerCase();
  const user: SessionUser = readMockAccounts()[key] ?? {
    name: nameFromEmail(email) || "FixIT user",
    email,
    role: "customer",
  };
  saveSession(user);
  return user;
}

/** Creates an account and starts a session. Throws if it fails. */
export async function signUp(input: SignUpInput): Promise<SessionUser> {
  await wait(900);
  const user: SessionUser = {
    name: input.fullName,
    email: input.email,
    phone: input.phone,
    role: input.role,
  };
  const accounts = readMockAccounts();
  accounts[input.email.toLowerCase()] = user;
  localStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(accounts));
  saveSession(user);
  return user;
}

export function logOut() {
  clearSession();
}
