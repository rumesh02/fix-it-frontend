/** "customer" posts jobs; "provider" is a professional who does the work. */
export type UserRole = "customer" | "provider";

/** Who a logged-in account is. Admins can't sign up; their accounts are made on the server. */
export type AccountRole = UserRole | "admin";

/** The logged-in user, as kept in the browser session. */
export type SessionUser = {
  name: string;
  email: string;
  role: AccountRole;
  phone?: string;
};
