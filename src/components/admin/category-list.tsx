"use client";

import { Busy, FormAlert } from "@/components/forms/controls";
import { Button } from "@/components/ui/button";
import { WORK_FIELDS } from "@/constants/work-fields";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { listCategories, setCategory } from "@/services/admin";
import type { AdminCategory } from "@/types/admin";
import { AdminHeading, AdminLoad, adminList, useAction } from "./admin-parts";

/** /admin/categories: turn kinds of work on and off for new jobs and sign-ups. */
export function CategoryList() {
  const { result, reload, set } = useApi(listCategories);
  const { m } = useI18n();
  return (
    <div className="space-y-6">
      <AdminHeading
        title={m.admin.categories.title}
        intro={m.admin.categories.intro}
      />
      <AdminLoad result={result} reload={reload} skeleton="h-[40rem]">
        {(categories) => (
          <CategoryRows categories={categories} onChange={set} />
        )}
      </AdminLoad>
    </div>
  );
}

function CategoryRows({
  categories,
  onChange,
}: {
  categories: AdminCategory[];
  onChange: (categories: AdminCategory[]) => void;
}) {
  const { busy, problem, run } = useAction();
  const { m, L, t, p } = useI18n();
  return (
    <>
      {problem && <FormAlert>{problem}</FormAlert>}
      <ul className={adminList}>
        {WORK_FIELDS.map(({ slug, icon: Icon }) => {
          const category = categories.find((c) => c.code === slug);
          if (!category) return null;
          const { active } = category;
          const name = m.workFields[slug];
          return (
            <li
              key={slug}
              className="flex flex-wrap items-center gap-x-4 gap-y-3 p-5 sm:px-8"
            >
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-xl",
                  active
                    ? "bg-brand-50 text-brand-600"
                    : "bg-stone-100 text-stone-400",
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block font-semibold",
                    active ? "text-stone-900" : "text-stone-500",
                  )}
                >
                  {name}
                </span>
                <span className="block text-sm text-stone-500">
                  {p((m) => m.admin.categories.jobs, category.openJobs)} ·{" "}
                  {p((m) => m.admin.categories.workers, category.workers)}
                </span>
              </span>
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ring-1",
                  active
                    ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
                    : "bg-stone-100 text-stone-600 ring-stone-200",
                )}
              >
                {L((m) =>
                  active ? m.admin.categories.on : m.admin.categories.off,
                )}
              </span>
              <Button
                variant="outline"
                disabled={!!busy}
                aria-label={t(
                  (m) =>
                    active
                      ? m.admin.categories.turnOffName
                      : m.admin.categories.turnOnName,
                  { name },
                )}
                onClick={() =>
                  run(slug, async () =>
                    onChange(await setCategory(slug, !active)),
                  )
                }
              >
                {busy === slug ? (
                  <Busy>{L((m) => m.common.saving)}</Busy>
                ) : (
                  L((m) =>
                    active
                      ? m.admin.categories.turnOff
                      : m.admin.categories.turnOn,
                  )
                )}
              </Button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
