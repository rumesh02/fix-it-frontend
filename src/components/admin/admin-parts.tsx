"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Inbox, Search } from "lucide-react";
import {
  Busy,
  ChipToggle,
  FormAlert,
  TextArea,
} from "@/components/forms/controls";
import { clockTime, dayLabel } from "@/components/notifications/time";
import { workFieldName } from "@/components/profile/labels";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { inputBase, inputState } from "@/components/ui/form-field";
import { ROUTES, adminJobHref, adminUserHref } from "@/constants/routes";
import { errorMessage, type Loadable } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { AuditItem } from "@/types/admin";
import type { Page } from "@/types/profile";

/** The white list the admin pages share. */
export const adminList =
  "divide-y divide-stone-100 overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200";

export function AdminHeading({
  title,
  intro,
  action,
}: {
  title: string;
  intro: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-lg text-stone-600">{intro}</p>
      </div>
      {action}
    </div>
  );
}

export function BackButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <ButtonLink href={href} variant="outline">
      <ArrowLeft aria-hidden />
      {children}
    </ButtonLink>
  );
}

/** A centred message in place of a page's content. */
export function AdminMessage({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
      <p className="text-stone-700">{children}</p>
    </div>
  );
}

/** Loading, "only for the FixIT team", "no such …" and "try again", then the content. */
export function AdminLoad<T>({
  result,
  reload,
  noSuch,
  skeleton = "h-64",
  children,
}: {
  result: Loadable<T>;
  reload: () => void;
  /** What a 404 means here. */
  noSuch?: string;
  skeleton?: string;
  children: (data: T) => ReactNode;
}) {
  const { m } = useI18n();
  if (result.state === "loading") return <CardSkeleton className={skeleton} />;
  if (result.state === "failed") {
    const status =
      result.error instanceof ApiError ? result.error.status : undefined;
    if (status === 401 || status === 403)
      return <AdminMessage>{m.admin.teamOnly}</AdminMessage>;
    if (status === 404 && noSuch) return <AdminMessage>{noSuch}</AdminMessage>;
    return <LoadFailed onRetry={reload} />;
  }
  return <>{children(result.data)}</>;
}

/** Pill-shaped choices, one at a time, above a list. */
export function FilterChips<V extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: V;
  /** `label` is usually a StableLabel. */
  options: { value: V; label: ReactNode }[];
  onChange: (value: V) => void;
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <ChipToggle
            key={option.value}
            type="radio"
            name={name}
            value={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}

/** A search box that searches on Enter or its button. */
export function SearchBox({
  label,
  onSearch,
}: {
  label: string;
  onSearch: (query: string) => void;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const { L } = useI18n();
  function submit(event: FormEvent) {
    event.preventDefault();
    onSearch(query.trim());
  }
  return (
    <form role="search" onSubmit={submit} className="flex gap-3">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative min-w-0 flex-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-stone-500"
          aria-hidden
        />
        <input
          id={id}
          type="search"
          value={query}
          maxLength={100}
          placeholder={label}
          onChange={(e) => {
            setQuery(e.target.value);
            // The browser's own "clear" button empties the box: show everything again.
            if (!e.target.value) onSearch("");
          }}
          className={cn(inputBase, "h-13 pl-12", inputState(false))}
        />
      </div>
      <Button type="submit" className="h-13">
        {L((m) => m.common.search)}
      </Button>
    </form>
  );
}

export function EmptyList({ filtered }: { filtered?: boolean }) {
  const { m } = useI18n();
  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
      <Inbox className="size-8 text-brand-600" aria-hidden />
      <p className="mt-4 text-lg font-semibold text-stone-900">
        {filtered ? m.admin.shared.noMatch : m.admin.shared.nothing}
      </p>
    </div>
  );
}

/** Previous and next, when there is more than one page. */
export function Pager({
  page,
  onPage,
}: {
  page: Page<unknown>;
  onPage: (page: number) => void;
}) {
  const { L, t } = useI18n();
  if (page.totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="outline"
        disabled={page.first}
        onClick={() => onPage(page.page - 1)}
      >
        {L((m) => m.common.previous)}
      </Button>
      <span className="text-sm text-stone-600">
        {t((m) => m.common.pageOf, {
          page: page.page + 1,
          total: page.totalPages,
        })}
      </span>
      <Button
        variant="outline"
        disabled={page.last}
        onClick={() => onPage(page.page + 1)}
      >
        {L((m) => m.common.next)}
      </Button>
    </div>
  );
}

/** A reason or note, checked for length, and a button that sends it. Empties itself once sent. */
export function ReasonForm({
  label,
  hint,
  min,
  max,
  submitLabel,
  rows = 3,
  onSubmit,
  onCancel,
}: {
  label: ReactNode;
  hint?: string;
  min: number;
  max: number;
  submitLabel: ReactNode;
  rows?: number;
  onSubmit: (text: string) => Promise<void>;
  onCancel?: () => void;
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();
  const [problem, setProblem] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { m, L, t } = useI18n();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setProblem(null);
    if (text.trim().length < min) {
      setError(t((m) => m.admin.shared.minChars, { min }));
      return;
    }
    setSaving(true);
    try {
      await onSubmit(text.trim());
      setText("");
    } catch (err) {
      setProblem(errorMessage(err, m.admin.shared.failed));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <TextArea
        label={label}
        hint={hint}
        rows={rows}
        maxLength={max}
        value={text}
        onChange={(value) => {
          setText(value);
          setError(undefined);
        }}
        error={error}
      />
      {problem && <FormAlert>{problem}</FormAlert>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? <Busy>{L((m) => m.common.saving)}</Busy> : submitLabel}
        </Button>
        {onCancel && (
          <Button variant="outline" onClick={onCancel} disabled={saving}>
            {L((m) => m.common.cancel)}
          </Button>
        )}
      </div>
    </form>
  );
}

/** Something that saves with one click, and what went wrong if it fails. */
export function useAction() {
  const [busy, setBusy] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const { m } = useI18n();
  async function run(key: string, action: () => Promise<void>) {
    setBusy(key);
    setProblem(null);
    try {
      await action();
    } catch (error) {
      setProblem(errorMessage(error, m.admin.shared.failed));
    } finally {
      setBusy(null);
    }
  }
  return { busy, problem, run };
}

/** "Suspended Kamal Perera", with a link to the account, job or page it was done to. */
function AuditSentence({ item }: { item: AuditItem }) {
  const { m, r } = useI18n();
  const link = "font-semibold text-stone-900 hover:text-brand-700 hover:underline";
  const target =
    item.targetType === "category"
      ? workFieldName(m, item.targetLabel)
      : item.targetType === "settings"
        ? m.admin.audit.settings
        : item.targetLabel;
  const href =
    item.targetType === "category"
      ? ROUTES.adminCategories
      : item.targetType === "settings"
        ? ROUTES.adminSettings
        : item.targetId === null
          ? null
          : item.targetType === "job"
            ? adminJobHref(item.targetId)
            : adminUserHref(item.targetId);
  return r((m) => m.admin.audit.did[item.action], {
    target: href ? (
      <Link href={href} className={link}>
        {target}
      </Link>
    ) : (
      <span className="font-semibold text-stone-900">{target}</span>
    ),
  });
}

/** "Today, 2:05 PM". */
export function AuditTime({ at }: { at: string }) {
  const { m, t, f } = useI18n();
  return (
    <time dateTime={at}>
      {t((m) => m.time.dayAtTime, {
        day: dayLabel(at, { m, f }),
        time: clockTime(at, { f }),
      })}
    </time>
  );
}

/** Audit log entries, newest first. */
export function AuditEntries({ items }: { items: AuditItem[] }) {
  const { m } = useI18n();
  if (items.length === 0) {
    return <p className="text-stone-600">{m.admin.shared.noHistory}</p>;
  }
  return (
    <ol className="divide-y divide-stone-100">
      {items.map((item) => (
        <li key={item.id} className="py-3 text-[15px] first:pt-0 last:pb-0">
          <p className="break-words text-stone-700">
            <AuditSentence item={item} />
          </p>
          <p className="mt-0.5 text-sm text-stone-500">
            {item.adminName} · <AuditTime at={item.at} />
          </p>
          {item.detail && (
            <p className="mt-1 break-words whitespace-pre-line text-stone-700">
              {item.detail}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
