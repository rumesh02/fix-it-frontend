import type { Locale } from "@/i18n/config";
import { apiRequest, jsonBody } from "@/lib/api";
import type { Me } from "@/types/auth";

/*
 * Confirming an email address and choosing a new password, through links the API sends by email. A link
 * ends in "#secret": browsers keep that part to themselves, so the secret reaches only these calls.
 */

const AUTH = { auth: true } as const;

/** The logged-in user's account, with whether a customer has confirmed their email address. */
export const getMe = () => apiRequest<Me>("/api/users/me", {}, AUTH);

/** Confirms the address a link was sent to. Works without logging in. */
export const confirmEmail = (token: string) =>
  apiRequest<void>("/api/auth/confirm-email", jsonBody("POST", { token }));

/** Sends the logged-in customer their confirmation link again. */
export const sendConfirmation = (language: Locale) =>
  apiRequest<void>(
    "/api/customers/me/email/confirmation",
    jsonBody("POST", { language }),
    AUTH,
  );

/** Corrects an address that isn't confirmed yet, and sends the link to the new one. */
export const changeEmail = (input: {
  email: string;
  password: string;
  language: Locale;
}) => apiRequest<Me>("/api/customers/me/email", jsonBody("PUT", input), AUTH);

/** Sends a link to choose a new password, if the address has an account. The answer never says whether. */
export const forgotPassword = (email: string, language: Locale) =>
  apiRequest<void>(
    "/api/auth/forgot-password",
    jsonBody("POST", { email, language }),
  );

/** Sets a new password through a link, and logs the account out everywhere. */
export const resetPassword = (input: {
  token: string;
  password: string;
  language: Locale;
}) => apiRequest<void>("/api/auth/reset-password", jsonBody("POST", input));
