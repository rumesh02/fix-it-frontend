import type { Metadata } from "next";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.login, {
    title: m.auth.login.metaTitle,
    description: m.auth.login.metaDescription,
  });
}

export default async function LoginPage() {
  const { m } = await getI18n();
  return (
    <AuthShell
      aside={
        <AuthAside
          image="/images/hero.jpg"
          fitId="login.aside"
          eyebrow={m.auth.login.asideEyebrow}
          title={m.auth.login.asideTitle}
          points={m.auth.login.asidePoints}
        />
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
