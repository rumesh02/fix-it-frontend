"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import { ROUTES } from "@/constants/routes";
import { useSession } from "@/hooks/use-session";
import { useI18n } from "@/i18n/client";
import Link, { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

const PAGES = [
  { key: "dashboard", href: ROUTES.admin },
  { key: "users", href: ROUTES.adminUsers },
  { key: "verifications", href: ROUTES.adminVerifications },
  { key: "jobs", href: ROUTES.adminJobs },
  { key: "disputes", href: ROUTES.adminDisputes },
  { key: "coordination", href: ROUTES.adminCoordination },
  { key: "reviews", href: ROUTES.adminReviews },
  { key: "categories", href: ROUTES.adminCategories },
  { key: "reports", href: ROUTES.adminReports },
  { key: "audit", href: ROUTES.adminAudit },
  { key: "settings", href: ROUTES.adminSettings },
] as const;

/** The admin area's pages, under the site header. Only admins see it; the API checks who may do what. */
export function AdminNav() {
  const pathname = usePathname();
  const user = useSession();
  const { m, L } = useI18n();
  const current = useRef<HTMLAnchorElement>(null);
  const isAdmin = user?.role === "admin";

  // On a narrow screen the list scrolls sideways: bring the current page into view.
  useEffect(() => {
    const link = current.current;
    const list = link?.closest("ul");
    if (!link || !list) return;
    list.scrollLeft =
      link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [pathname, isAdmin]);

  if (!isAdmin) return null;
  return (
    <nav
      aria-label={m.admin.nav.label}
      className="border-b border-stone-200 bg-white"
    >
      <Container className="max-w-6xl">
        <ul className="relative flex gap-1 overflow-x-auto py-2 [scrollbar-width:thin]">
          {PAGES.map(({ key, href }) => {
            const active =
              href === ROUTES.admin
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={key} className="shrink-0">
                <Link
                  ref={active ? current : undefined}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900",
                  )}
                >
                  {L((m) => m.admin.nav[key])}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
