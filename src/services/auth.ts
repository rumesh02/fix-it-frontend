import type { Locale } from "@/i18n/config";
import { apiRequest } from "@/lib/api";
import {
  announceSessionChange,
  clearSession,
  saveSession,
  type AuthPayload,
} from "@/lib/session";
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
 * Calls to the FixIT API (fix-it-backend). Field names match the API exactly; see its docs/api.md.
 * Successful register and login start a session: the access token stays in memory and the API sets the
 * refresh token as an httpOnly cookie (see src/lib/session.ts).
 */

/** Logs the user in and starts a session. Throws ApiError if it fails (401 for a wrong email or password). */
export async function logIn({
  email,
  password,
}: LogInInput): Promise<SessionUser> {
  const payload = await apiRequest<AuthPayload>("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  saveSession(payload);
  announceSessionChange();
  return payload.user;
}

/**
 * Creates an account and starts a session. Throws ApiError if it fails (409 if the email is taken).
 * Customers get an email, in `language`, with a link to confirm their address.
 */
export async function signUp(
  input: SignUpInput,
  language: Locale,
): Promise<SessionUser> {
  const payload = await apiRequest<AuthPayload>("/api/auth/register", {
    method: "POST",
    // No Content-Type: the browser sets multipart/form-data with its boundary.
    body: toFormData(input, language),
  });
  saveSession(payload);
  announceSessionChange();
  return payload.user;
}

/** Ends the session here and on the server (revokes the refresh token and clears its cookie). */
export async function logOut() {
  clearSession();
  try {
    await apiRequest<void>("/api/auth/logout", { method: "POST" });
  } catch {
    // Already logged out here; the refresh token expires on its own if the API was unreachable.
  }
  announceSessionChange();
}

/** The multipart form the API expects: nested fields with dots, lists as repeated fields. */
function toFormData(input: SignUpInput, language: Locale): FormData {
  const form = new FormData();
  const add = (name: string, value?: string) => {
    if (value) form.append(name, value);
  };
  const addFiles = (name: string, files: File[]) =>
    files.forEach((file) => form.append(name, file));

  add("role", input.role);
  add("phone", input.phone);
  add("email", input.email);
  add("password", input.password);

  if (input.role === "customer") {
    add("language", language);
    add("title", input.title);
    add("firstName", input.firstName);
    add("lastName", input.lastName);
    add("province", input.province);
    add("district", input.district);
    add("landmark", input.landmark);
    if (input.otherContact) {
      add("otherContact.name", input.otherContact.name);
      add("otherContact.phone", input.otherContact.phone);
    }
    return form;
  }

  add("providerType", input.providerType);
  form.append("photo", input.photo);
  add("permanentAddress", input.permanentAddress);
  add("currentAddress", input.currentAddress);
  input.coverage.forEach((district) => form.append("coverage", district));
  input.workFields.forEach((slug) => form.append("workFields", slug));
  add("otherWork", input.otherWork);
  add("experience", input.experience);
  addFiles("experienceFiles", input.experienceFiles);

  if (input.providerType === "company") {
    add("companyName", input.companyName);
    add("brNumber", input.brNumber);
    addFiles("brFiles", input.brFiles);
    addFiles("companyFiles", input.companyFiles);
  } else {
    add("firstName", input.firstName);
    add("lastName", input.lastName);
    add("employment.status", input.employment.status);
    if (input.employment.status === "employee") {
      add("employment.employerName", input.employment.employerName);
      add("employment.designation", input.employment.designation);
    }
    add("nicNumber", input.nicNumber);
    addFiles("nicFiles", input.nicFiles);
    addFiles("qualificationFiles", input.qualificationFiles);
  }
  return form;
}
