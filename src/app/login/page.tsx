import type { Metadata } from "next";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to FixIT to manage your jobs, quotations and messages.",
};

export default function LoginPage() {
  return (
    <AuthShell
      aside={
        <AuthAside
          image="/images/hero.jpg"
          eyebrow="Good to see you again"
          title="Your jobs and messages, all in one place."
          points={[
            "Pick up where you left off",
            "Reply to quotations and messages",
            "Keep track of every job",
          ]}
        />
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
