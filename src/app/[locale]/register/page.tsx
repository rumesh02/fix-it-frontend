import type { Metadata } from "next";
import { RegisterWizard } from "@/components/auth/register-wizard";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return publicMetadata(ROUTES.register, {
    title: m.register.metaTitle,
    description: m.register.metaDescription,
  });
}

export default function RegisterPage() {
  return <RegisterWizard />;
}
