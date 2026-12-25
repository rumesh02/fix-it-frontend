"use client";

import Link from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  Menu,
  MessagesSquare,
  UserRound,
  X,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Logo } from "@/components/layout/logo";
import { MAIN_NAV, isActivePath } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { useCounts, useCountsSync } from "@/hooks/use-live";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { useSession } from "@/hooks/use-session";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/** Pages whose first section is a full-bleed image the header sits on top of. */
const OVERLAY_ROUTES: string[] = [ROUTES.home];

export function SiteHeader() {
  return <SiteHeaderView pathname={usePathname()} />;
}

/**
 * Header markup. `pathname` is null while it is unknown (e.g. the Suspense
 * fallback during prerendering), in which case no link is marked active.
 */
export function SiteHeaderView({ pathname }: { pathname: string | null }) {
  const { m, L, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolledPast(24);
  const user = useSession();
  const loggedIn = !!user;
  useCountsSync(loggedIn);
  const counts = useCounts();
  // Admins have no chats; everyone has notifications.
  const inbox = user
    ? [
        ...(user.role === "admin"
          ? []
          : [
              {
                href: ROUTES.messages,
                label: m.nav.messages,
                key: "messages" as const,
                icon: MessagesSquare,
                count: counts?.messages ?? 0,
              },
            ]),
        {
          href: ROUTES.notifications,
          label: m.nav.notifications,
          key: "notifications" as const,
          icon: Bell,
          count: counts?.notifications ?? 0,
        },
      ]
    : [];
  const unreadAny = inbox.some((item) => item.count > 0);
  const account = loggedIn
    ? { href: ROUTES.profile, key: "myProfile" as const }
    : { href: ROUTES.login, key: "logIn" as const };

  const overlay = pathname !== null && OVERLAY_ROUTES.includes(pathname);
  // Transparent only while sitting on top of a hero image.
  const transparent = overlay && !scrolled && !menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        overlay ? "fixed" : "sticky",
        transparent
          ? "bg-transparent"
          : // Frosted glass: the page shows through, blurred
            "bg-white/65 shadow-[0_1px_0_0] shadow-stone-900/10 backdrop-blur-xl backdrop-saturate-150",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo tone={transparent ? "light" : "dark"} />

        {/* Desktop navigation */}
        <nav aria-label={m.nav.mainLabel} className="hidden header:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href} className="flex">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3 py-2 text-[15px] font-medium transition-colors xl:px-3.5",
                      active
                        ? transparent
                          ? "text-brand-400"
                          : "text-brand-600"
                        : transparent
                          ? "text-white/90 hover:bg-white/10 hover:text-white"
                          : "text-stone-700 hover:bg-stone-100 hover:text-stone-900",
                    )}
                  >
                    {L((m) => m.nav[item.key])}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 header:flex">
          <LanguageSwitcher pathname={pathname} tone={transparent ? "light" : "dark"} />
          {inbox.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={
                item.count > 0
                  ? t((m) => m.nav.unreadLabel, {
                      label: item.label,
                      count: item.count,
                    })
                  : item.label
              }
              title={item.label}
              className={cn(
                "relative grid size-11 place-items-center rounded-full transition-colors",
                transparent
                  ? "text-white hover:bg-white/10"
                  : "text-stone-800 hover:bg-stone-100",
              )}
            >
              <item.icon className="size-5" aria-hidden />
              {item.count > 0 && <CountBadge count={item.count} />}
            </Link>
          ))}
          {/* Logged in, there are more icons: "My profile" is one of them until there is room for its name. */}
          <Link
            href={account.href}
            title={loggedIn ? m.nav.myProfile : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
              loggedIn && "max-xl:size-11 max-xl:justify-center max-xl:px-0",
              transparent
                ? "text-white hover:bg-white/10"
                : "text-stone-800 hover:bg-stone-100",
            )}
          >
            {loggedIn && <UserRound className="size-5 xl:size-4.5" aria-hidden />}
            <span className={cn(loggedIn && "max-xl:sr-only")}>
              {L((m) => m.nav[account.key])}
            </span>
          </Link>
          <ButtonLink href={ROUTES.postJob}>
            {L((m) => m.nav.postJob)}
            <ArrowUpRight aria-hidden />
          </ButtonLink>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? m.nav.closeMenu : m.nav.openMenu}
          className={cn(
            "relative grid size-11 place-items-center rounded-full transition-colors header:hidden",
            transparent
              ? "text-white hover:bg-white/10"
              : "text-stone-900 hover:bg-stone-100",
          )}
        >
          {menuOpen ? (
            <X className="size-6" aria-hidden />
          ) : (
            <Menu className="size-6" aria-hidden />
          )}
          {!menuOpen && unreadAny && (
            <span
              aria-hidden
              className="absolute top-2 right-2 size-2.5 rounded-full bg-brand-600 ring-2 ring-white"
            />
          )}
        </button>
      </Container>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-stone-200 bg-white header:hidden"
      >
        <Container className="py-4">
          <nav aria-label={m.nav.mobileLabel}>
            <ul className="flex flex-col">
              {MAIN_NAV.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-base font-medium",
                        active
                          ? "bg-brand-50 text-brand-700"
                          : "text-stone-800 hover:bg-stone-100",
                      )}
                    >
                      {L((m) => m.nav[item.key], undefined, "start")}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-4 grid gap-3 border-t border-stone-200 pt-4">
            <div className="flex items-center justify-between gap-4 px-4">
              <span className="text-base font-medium text-stone-700">
                {L((m) => m.language.label, undefined, "start")}
              </span>
              <LanguageSwitcher pathname={pathname} />
            </div>
            <ButtonLink href={ROUTES.postJob} size="lg" onClick={closeMenu}>
              {L((m) => m.nav.postJob)}
              <ArrowUpRight aria-hidden />
            </ButtonLink>
            {inbox.map((item) => (
              <ButtonLink
                key={item.href}
                href={item.href}
                size="lg"
                variant="outline"
                onClick={closeMenu}
              >
                <item.icon aria-hidden />
                {L((m) => m.nav[item.key])}
                {item.count > 0 && (
                  <span className="rounded-full bg-brand-600 px-2 py-0.5 text-sm text-white">
                    {item.count}
                    <span className="sr-only"> {m.nav.unread}</span>
                  </span>
                )}
              </ButtonLink>
            ))}
            <ButtonLink
              href={account.href}
              size="lg"
              variant="outline"
              onClick={closeMenu}
            >
              {loggedIn && <UserRound aria-hidden />}
              {L((m) => m.nav[account.key])}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}

/** A small unread count on a header icon. */
function CountBadge({ count }: { count: number }) {
  return (
    <span
      aria-hidden
      className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white ring-2 ring-white"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
