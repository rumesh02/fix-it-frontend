import { Fragment, type ReactNode } from "react";
import type { Locale } from "./config";
import { fmt, formatters, plural, type Formatters } from "./format";
import type { Messages } from "./messages";
import { StableLabel } from "./stable-label";

type Vars = Record<string, string | number>;
/** Placeholder values; a function when they differ by language (a translated word). */
type VarsArg = Vars | ((m: Messages) => Vars);
const varsFor = (vars: VarsArg | undefined, m: Messages) =>
  typeof vars === "function" ? vars(m) : vars;
export type Pick<T = string> = (m: Messages) => T;

export type I18n = {
  locale: Locale;
  /** This language's texts, for long text and attributes: `m.home.hero.title`. */
  m: Messages;
  /** Both languages' texts, e.g. to search in either. */
  all: Record<Locale, Messages>;
  /** Short UI text that keeps the same size in both languages: `L((m) => m.nav.home)`. */
  L: (pick: Pick, vars?: VarsArg, align?: "start" | "center" | "end") => React.ReactElement;
  /** Fills {placeholders}: `t((m) => m.jobs.posted, { when })`. */
  t: (pick: Pick, vars?: VarsArg) => string;
  /** One/other forms by count: `p((m) => m.reviews.count, 3)`. */
  p: (pick: Pick<{ one: string; other: string }>, count: number, vars?: Vars) => string;
  /** A StableLabel of a one/other text: `Lp((m) => m.jobs.quoteCount, 3)`. */
  Lp: (
    pick: Pick<{ one: string; other: string }>,
    count: number,
    vars?: Vars,
    align?: "start" | "center" | "end",
  ) => React.ReactElement;
  /**
   * A sentence with elements (links, bold words) in it, wherever each language puts them:
   * `r((m) => m.register.agree, { terms: <Link …>{m.register.terms}</Link> })`.
   */
  r: (pick: Pick, parts: Record<string, ReactNode>) => ReactNode;
  f: Formatters;
};

/** The same helpers for Server Components (getI18n) and Client Components (useI18n). */
export function createI18n(
  locale: Locale,
  all: Record<Locale, Messages>,
): I18n {
  const m = all[locale];
  return {
    locale,
    m,
    all,
    L: (pick, vars, align) => (
      <StableLabel
        en={fmt(pick(all.en), varsFor(vars, all.en))}
        si={fmt(pick(all.si), varsFor(vars, all.si))}
        active={locale}
        align={align}
      />
    ),
    t: (pick, vars) => fmt(pick(m), varsFor(vars, m)),
    p: (pick, count, vars) => plural(locale, pick(m), count, vars),
    Lp: (pick, count, vars, align) => (
      <StableLabel
        en={plural("en", pick(all.en), count, vars)}
        si={plural("si", pick(all.si), count, vars)}
        active={locale}
        align={align}
      />
    ),
    r: (pick, parts) =>
      pick(m)
        .split(/(\{\w+\})/)
        .map((piece, index) => {
          const name = /^\{(\w+)\}$/.exec(piece)?.[1];
          return (
            <Fragment key={index}>
              {name && name in parts ? parts[name] : piece}
            </Fragment>
          );
        }),
    f: formatters(locale),
  };
}
