import { clearSession, saveSession } from "@/lib/session";
import type { SessionUser } from "@/types/auth";

export type LogInInput = {
  email: string;
  password: string;
};

type AccountDetails = {
  phone: string;
  email: string;
  password: string;
};

export type CustomerSignUp = AccountDetails & {
  role: "customer";
  /** "Mr.", "Mrs.", "Dr.", "Prof.", or whatever they typed for "Other". */
  title: string;
  firstName: string;
  lastName: string;
  province: string;
  district: string;
  landmark?: string;
  /** Someone else we can call about their jobs. */
  otherContact?: { name: string; phone: string };
};

type ProviderDetails = AccountDetails & {
  role: "provider";
  /** Profile photo, or the company's logo. */
  photo: File;
  permanentAddress: string;
  currentAddress: string;
  /** Districts they take jobs in. */
  coverage: string[];
  /** Slugs from WORK_FIELDS, e.g. "plumbing". */
  workFields: string[];
  /** Other work, in their own words. */
  otherWork?: string;
  experience: string;
  /** Service letters and other proof of past work. */
  experienceFiles: File[];
};

export type PersonSignUp = ProviderDetails & {
  providerType: "person";
  firstName: string;
  lastName: string;
  employment:
    | { status: "contractor" }
    | { status: "employee"; employerName: string; designation: string };
  nicNumber: string;
  nicFiles: File[];
  qualificationFiles: File[];
};

export type CompanySignUp = ProviderDetails & {
  providerType: "company";
  companyName: string;
  /** Business registration (BR) number. */
  brNumber: string;
  brFiles: File[];
  /** Company profile, CIDA registration and similar. */
  companyFiles: File[];
};

export type ProviderSignUp = PersonSignUp | CompanySignUp;

export type SignUpInput = CustomerSignUp | ProviderSignUp;

/*
 * TODO: replace the mock below with calls to the FixIT API
 * (e.g. POST /api/auth/login and a multipart POST /api/auth/register that
 * carries the photo and documents). Until then any email and password are accepted.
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

function displayName(input: SignUpInput) {
  return input.role === "provider" && input.providerType === "company"
    ? input.companyName
    : `${input.firstName} ${input.lastName}`;
}

/** Creates an account and starts a session. Throws if it fails. */
export async function signUp(input: SignUpInput): Promise<SessionUser> {
  await wait(900);
  const user: SessionUser = {
    name: displayName(input),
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
