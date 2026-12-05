/** "customer" posts jobs; "provider" is a professional who does the work. */
export type UserRole = "customer" | "provider";

/** The logged-in user, as kept in the browser session. */
export type SessionUser = {
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
};
