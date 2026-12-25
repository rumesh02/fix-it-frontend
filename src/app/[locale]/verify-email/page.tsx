import type { Metadata } from "next";
import { AuthAside, AuthShell } from "@/components/auth/auth-shell";
import { VerifyEmail } from "@/components/auth/verify-email";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return { title: m.auth.verify.metaTitle, robots: { index: false }, referrer: "no-referrer" };
}

export default async function Page() {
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
      <VerifyEmail />
    </AuthShell>
  );
}
