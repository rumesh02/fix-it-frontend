import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";
import { LanguageLinksScript } from "@/components/layout/language-links-script";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader, SiteHeaderView } from "@/components/layout/site-header";
import { EarlySubmitScript } from "@/components/ui/early-submit-script";
import { env } from "@/config/env";
import { I18nProvider } from "@/i18n/client";
import { LOCALES } from "@/i18n/config";
import { MESSAGES } from "@/i18n/messages";
import { getI18n } from "@/i18n/server";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

/**
 * Noto Sans Sinhala (SIL Open Font License), the "sinhala" subset of the Google Fonts file, which
 * holds Sinhala letters only: Latin letters and digits fall through to Plus Jakarta Sans, so English
 * words look the same on both languages' pages. Loaded locally because only next/font/local can add
 * size-adjust: at the same font-size Sinhala letters stand about 15% taller than Jakarta's lowercase
 * (0.62em vs 0.54em), so they are drawn at 90% to look the same size as the English around them.
 */
const sinhala = localFont({
  src: "../fonts/noto-sans-sinhala.woff2",
  variable: "--font-sinhala",
  weight: "100 900",
  display: "swap",
  declarations: [
    { prop: "size-adjust", value: "90%" },
    { prop: "unicode-range", value: "U+0964-0965, U+0D81-0DF4, U+1CF2, U+200C-200D, U+25CC" },
  ],
  // No Arial stand-in: it would cover Latin letters and change how English text looks.
  adjustFontFallback: false,
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return {
    metadataBase: new URL(env.siteUrl),
    title: { default: m.meta.siteTitle, template: "%s | FixIT" },
    description: m.meta.siteDescription,
  };
}

export default async function RootLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const { locale, m } = await getI18n();
  return (
    // Browser extensions add attributes of their own to <html> before React starts; that isn't an error of ours. This
    // covers <html> itself only: differences anywhere inside it are still reported.
    <html
      lang={locale}
      className={`${jakarta.variable} ${sinhala.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <LanguageLinksScript />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;translate:none!important;scale:none!important}`}</style>
        </noscript>
        <EarlySubmitScript />
        <I18nProvider locale={locale} messages={MESSAGES}>
          <a
            href="#main-content"
            className="sr-only z-100 rounded-full bg-brand-600 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            {m.common.skipToContent}
          </a>
          {/* usePathname may suspend on dynamic routes when cacheComponents is on */}
          <Suspense fallback={<SiteHeaderView pathname={null} />}>
            <SiteHeader />
          </Suspense>
          <main id="main-content" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
