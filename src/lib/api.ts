import { env } from "@/config/env";
import { getAccessToken, refreshSession } from "@/lib/session";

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

function send(path: string, init: RequestInit, auth: boolean) {
  const headers = new Headers(init.headers);
  const token = auth ? getAccessToken() : null;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(`${env.apiUrl}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });
}
