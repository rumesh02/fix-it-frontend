import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { LEGAL_TEXTS } from "@/components/legal/texts";
import { ROUTES } from "@/constants/routes";
import { publicMetadata } from "@/i18n/metadata";
import { getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { title, metaDescription } = LEGAL_TEXTS[await getLocale()].privacy;
  return publicMetadata(ROUTES.privacy, { title, description: metaDescription });
}

export default function Page() {
  return <LegalPage page="privacy" />;
}
