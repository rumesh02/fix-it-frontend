import type { Metadata } from "next";
import { RegisterWizard } from "@/components/auth/register-wizard";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.becomeProvider, {
    title: m.register.providerMetaTitle,
    description: m.register.providerMetaDescription,
  });
}

/** Sign-up, starting on the professional's first step: where every "Become a Provider" button leads. */
export default function BecomeProviderPage() {
  return <RegisterWizard initialRole="provider" />;
}
