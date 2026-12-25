import { env } from "@/config/env";
import { refreshSession, restoredAccessToken } from "@/lib/session";

/** An error answer from the FixIT API. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Field name to what is wrong with it, for validation errors. */
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiBody<T> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
};

type ApiOptions = {
  /** Send the access token, and renew it once if the API says it has expired. */
  auth?: boolean;
};

/**
 * Calls the FixIT API and returns the `data` of its answer. Throws ApiError on an error answer.
 * Always sends cookies, which the /api/auth endpoints need for the refresh token.
 */
export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
  { auth = false }: ApiOptions = {},
): Promise<T> {
  let response = await send(path, init, auth);
  if (auth && response.status === 401 && (await refreshSession())) {
    response = await send(path, init, auth);
  }

  let body: ApiBody<T> | null = null;
  try {
    body = (await response.json()) as ApiBody<T>;
  } catch {
    // Not JSON (e.g. a proxy error page): handled below.
  }
  if (!response.ok || !body?.success) {
    throw new ApiError(
      body?.message ?? `Request failed with status ${response.status}`,
      response.status,
      body?.errors,
    );
  }
  return body.data as T;
}

/**
 * Downloads a file the API only gives to logged-in users (e.g. a worker's NIC copy for an admin).
 * Kept in memory as a Blob; show it with URL.createObjectURL.
 */
export async function apiBlob(path: string): Promise<Blob> {
  let response = await send(path, {}, true);
  if (response.status === 401 && (await refreshSession())) {
    response = await send(path, {}, true);
  }
  if (!response.ok) {
    throw new ApiError(
      `Request failed with status ${response.status}`,
      response.status,
    );
  }
  return response.blob();
}

/** Sends a value as a JSON request body. */
export function jsonBody(method: string, value: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value),
  };
}

async function send(path: string, init: RequestInit, auth: boolean) {
  const headers = new Headers(init.headers);
  const token = auth ? await restoredAccessToken() : null;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(`${env.apiUrl}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });
}
