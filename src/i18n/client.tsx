"use client";

import { createContext, use, useMemo, type ReactNode } from "react";
import type { Locale } from "./config";
import { createI18n, type I18n } from "./core";
import type { Messages } from "./messages";

const I18nContext = createContext<I18n | null>(null);

/** Set once in the root layout with both languages' texts (loaded on the server). */
export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Record<Locale, Messages>;
  children: ReactNode;
}) {
  const value = useMemo(() => createI18n(locale, messages), [locale, messages]);
  return <I18nContext value={value}>{children}</I18nContext>;
}

/** Texts and formatters for a Client Component. */
export function useI18n(): I18n {
  const value = use(I18nContext);
  if (!value) throw new Error("useI18n needs <I18nProvider>");
  return value;
}
