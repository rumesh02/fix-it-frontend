"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { CheckboxRow } from "@/components/forms/controls";
import { Avatar, StatusBadge } from "@/components/profile/parts";
import { adminUserHref } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { listUsers } from "@/services/admin";
import type { AccountRole } from "@/types/auth";
import {
  AdminHeading,
  AdminLoad,
  EmptyList,
  FilterChips,
  Pager,
  SearchBox,
  adminList,
} from "./admin-parts";

const ROLES = ["", "customer", "provider", "admin"] as const;
type RoleFilter = (typeof ROLES)[number];

/** /admin/users: every account. ?role= and ?status=suspended choose what it starts with. */
export function UserList() {
  const params = useSearchParams();
  const role = params.get("role") as RoleFilter | null;
  return (
    <UserListView
      key={params.toString()}
      firstRole={role && ROLES.includes(role) ? role : ""}
      firstSuspended={params.get("status") === "suspended"}
    />
  );
}

export function SuspendedBadge() {
  const { L } = useI18n();
  return (
    <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-800 ring-1 ring-red-200">
      {L((m) => m.admin.users.suspended)}
    </span>
  );
}

function UserListView({
  firstRole,
  firstSuspended,
}: {
  firstRole: RoleFilter;
  firstSuspended: boolean;
}) {
  const [role, setRole] = useState<RoleFilter>(firstRole);
  const [suspended, setSuspended] = useState(firstSuspended);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() =>
    listUsers(
      { role: role as AccountRole | "", status: suspended ? "suspended" : "", q },
      page,
    ),
  );
  const { m, L, t, f } = useI18n();
  const x = m.admin.users;

  /** Applies a filter and starts again from the first page. */
  function change(apply: () => void) {
    apply();
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <SearchBox
        label={x.searchLabel}
        onSearch={(next) => change(() => setQ(next))}
      />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <FilterChips
          legend={m.admin.shared.show}
          name="role"
          value={role}
          options={ROLES.map((value) => ({
            value,
            label: L((m) => m.admin.users[value === "" ? "everyone" : value]),
          }))}
          onChange={(next) => change(() => setRole(next))}
        />
        <CheckboxRow
          checked={suspended}
          onChange={(next) => change(() => setSuspended(next))}
        >
          {L((m) => m.admin.users.suspendedOnly, undefined, "start")}
        </CheckboxRow>
      </div>
      <AdminLoad result={result} reload={reload}>
        {(users) =>
          users.content.length === 0 ? (
            <EmptyList filtered />
          ) : (
            <>
              <ul className={adminList}>
                {users.content.map((u) => (
                  <li key={u.id}>
                    <Link
                      href={adminUserHref(u.id)}
                      className="flex items-center gap-4 p-5 transition-colors hover:bg-stone-50 sm:px-8"
                    >
                      <Avatar name={u.name} className="size-11 text-base" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-semibold text-stone-900">
                          {u.name}
                        </span>
                        <span className="block truncate text-sm text-stone-500">
                          {[
                            m.profile.roles[u.role],
                            u.email,
                            u.phone,
                            t((m) => m.admin.users.joined, {
                              date: f.date(u.createdAt),
                            }),
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                        {!u.active && (
                          <span className="mt-2 block sm:hidden">
                            <SuspendedBadge />
                          </span>
                        )}
                      </span>
                      <span className="hidden sm:block">
                        {!u.active ? (
                          <SuspendedBadge />
                        ) : (
                          u.verificationStatus && (
                            <StatusBadge status={u.verificationStatus} />
                          )
                        )}
                      </span>
                      <ChevronRight
                        className="size-5 shrink-0 text-stone-500"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <Pager
                page={users}
                onPage={(next) => {
                  setPage(next);
                  reload();
                }}
              />
            </>
          )
        }
      </AdminLoad>
    </div>
  );
}
