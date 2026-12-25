import { LOCALES, LOCALE_COOKIE } from "@/i18n/config";

/*
 * What a click on a language link (LanguageSwitcher) does: it goes to the page in the address bar, with its query and
 * anchor, in that language, and remembers the choice for links that come without a language.
 */
const SCRIPT = `document.addEventListener("click", function (event) {
  var link = event.target.closest && event.target.closest("a[data-language-link]");
  if (!link) return;
  document.cookie = "${LOCALE_COOKIE}=" + link.lang + "; path=/; max-age=31536000; samesite=lax";
  var path = location.pathname.replace(/^\\/(${LOCALES.join("|")})(?=\\/|$)/, "");
  link.href = "/" + link.lang + path + location.search + location.hash;
}, true);`;

/**
 * In the page itself, not in a click handler: pages are built ahead of time, so the header first arrives without
 * knowing its page, and can be clicked before React is there (see "Preventing flash before hydration" in the Next.js
 * docs). It listens on the document, so it also covers headers that arrive or change later.
 */
export function LanguageLinksScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
