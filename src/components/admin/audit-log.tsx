"use client";

import { useState } from "react";
import { SelectInput, TextInput } from "@/components/forms/controls";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { listAudit, listUsers } from "@/services/admin";
import { AUDIT_ACTIONS, type AuditAction } from "@/types/admin";
import {
  AdminHeading,
  AdminLoad,
  AuditEntries,
  EmptyList,
  Pager,
} from "./admin-parts";

const NO_FILTERS = { action: "", adminId: "", from: "", to: "" };

/** /admin/audit: every decision an admin has made, newest first. */
export function AuditLogPage() {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [page, setPage] = useState(0);
  const { result, reload } = useApi(() =>
    listAudit({ ...filters, action: filters.action as AuditAction | "" }, page),
  );
  // Suspended admins too: what they did stays in the log.
  const admins = useApi(() => listUsers({ role: "admin" }, 0, 50)).result;
  const { m, L } = useI18n();
  const x = m.admin.audit;

  function change(patch: Partial<typeof NO_FILTERS>) {
    setFilters((current) => ({ ...current, ...patch }));
    setPage(0);
    reload();
  }

  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectInput
          label={L((m) => m.admin.audit.what, undefined, "start")}
          placeholder={x.anything}
          value={filters.action}
          onChange={(action) => change({ action })}
          options={AUDIT_ACTIONS.map((value) => ({
            value,
            label: x.names[value],
          }))}
        />
        <SelectInput
          label={L((m) => m.admin.audit.who, undefined, "start")}
          placeholder={x.anyone}
          value={filters.adminId}
          onChange={(adminId) => change({ adminId })}
          options={
            admins.state === "ready"
              ? admins.data.content.map((admin) => ({
                  value: String(admin.id),
                  label: `${admin.name} (${admin.email})`,
                }))
              : []
          }
        />
        <TextInput
          label={L((m) => m.admin.reports.from, undefined, "start")}
          type="date"
          max={filters.to || undefined}
          value={filters.from}
          onChange={(from) => change({ from })}
        />
        <TextInput
          label={L((m) => m.admin.reports.to, undefined, "start")}
          type="date"
          min={filters.from || undefined}
          value={filters.to}
          onChange={(to) => change({ to })}
        />
      </div>
      <AdminLoad result={result} reload={reload}>
        {(entries) =>
          entries.content.length === 0 ? (
            <EmptyList filtered={Object.values(filters).some(Boolean)} />
          ) : (
            <>
              <div className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-8">
                <AuditEntries items={entries.content} />
              </div>
              <Pager
                page={entries}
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
