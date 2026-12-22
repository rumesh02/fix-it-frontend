"use client";

import { useState, type FormEvent } from "react";
import { Download } from "lucide-react";
import { Busy, FormAlert, TextInput } from "@/components/forms/controls";
import { workFieldName } from "@/components/profile/labels";
import { SectionCard } from "@/components/profile/parts";
import { formatStars } from "@/components/reviews/stars";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { cn } from "@/lib/cn";
import {
  ADMIN_LIMITS,
  downloadJobsCsv,
  getReport,
  type Period,
} from "@/services/admin";
import type { Report, ReportRow } from "@/types/admin";
import { AdminHeading, AdminLoad, FilterChips, useAction } from "./admin-parts";
import { ActivityChart } from "./charts";

const PRESETS = ["days7", "days30", "days90", "year", "custom"] as const;
type Preset = (typeof PRESETS)[number];

const DAY_MS = 24 * 60 * 60 * 1000;
/** "YYYY-MM-DD" of a moment in Sri Lanka, where the reports' days are counted. */
const dayInSriLanka = (time: number) =>
  new Date(time).toLocaleDateString("en-CA", { timeZone: "Asia/Colombo" });

function periodOf(preset: Exclude<Preset, "custom">): Period {
  const now = Date.now();
  const to = dayInSriLanka(now);
  if (preset === "year") return { from: `${to.slice(0, 4)}-01-01`, to };
  const days = { days7: 7, days30: 30, days90: 90 }[preset];
  return { from: dayInSriLanka(now - (days - 1) * DAY_MS), to };
}

/** /admin/reports: what happened in a period, on screen and as a CSV of its jobs. */
export function Reports() {
  const [preset, setPreset] = useState<Preset>("days30");
  const [period, setPeriod] = useState(() => periodOf("days30"));
  const { result, reload } = useApi(() => getReport(period));
  // While another period loads, the last report stays on the page, dimmed, so nothing jumps.
  const [last, setLast] = useState<Report | null>(null);
  if (result.state === "ready" && result.data !== last) setLast(result.data);
  const { m, L } = useI18n();
  const x = m.admin.reports;

  function show(next: Period) {
    setPeriod(next);
    reload();
  }

  return (
    <div className="space-y-6">
      <AdminHeading title={x.title} intro={x.intro} />
      <FilterChips
        legend={x.period}
        name="period"
        value={preset}
        options={PRESETS.map((value) => ({
          value,
          label: L((m) => m.admin.reports[value]),
        }))}
        onChange={(next) => {
          setPreset(next);
          if (next !== "custom") show(periodOf(next));
        }}
      />
      {preset === "custom" && <CustomDates first={period} onShow={show} />}
      {result.state === "loading" && last ? (
        <div className="space-y-6 opacity-50" aria-busy>
          <ReportView report={last} />
        </div>
      ) : (
        <AdminLoad result={result} reload={reload} skeleton="h-[40rem]">
          {(report) => <ReportView report={report} />}
        </AdminLoad>
      )}
    </div>
  );
}

function CustomDates({
  first,
  onShow,
}: {
  first: Period;
  onShow: (period: Period) => void;
}) {
  const [from, setFrom] = useState(first.from);
  const [to, setTo] = useState(first.to);
  const [problem, setProblem] = useState<string | null>(null);
  const { m, L } = useI18n();
  const x = m.admin.reports;

  function submit(event: FormEvent) {
    event.preventDefault();
    const days =
      from && to ? (Date.parse(to) - Date.parse(from)) / DAY_MS + 1 : null;
    const wrong =
      days === null
        ? x.bothDates
        : days < 1
          ? x.order
          : days > ADMIN_LIMITS.reportDays
            ? x.tooLong
            : null;
    setProblem(wrong);
    if (!wrong) onShow({ from, to });
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="rounded-3xl bg-white p-6 ring-1 ring-stone-200"
    >
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <TextInput
          label={L((m) => m.admin.reports.from, undefined, "start")}
          type="date"
          value={from}
          onChange={setFrom}
        />
        <TextInput
          label={L((m) => m.admin.reports.to, undefined, "start")}
          type="date"
          value={to}
          onChange={setTo}
        />
        <Button type="submit" className="h-13">
          {L((m) => m.admin.reports.apply)}
        </Button>
      </div>
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
    </form>
  );
}

function ReportView({ report }: { report: Report }) {
  const { busy, problem, run } = useAction();
  const { m, L, t, f } = useI18n();
  const x = m.admin.reports;
  const s = report.summary;
  const tiles = [
    { label: x.jobsPosted, value: f.number(s.jobsPosted) },
    { label: x.jobsBooked, value: f.number(s.jobsBooked) },
    { label: x.jobsCompleted, value: f.number(s.jobsCompleted) },
    { label: x.jobsCancelled, value: f.number(s.jobsCancelled) },
    { label: x.completedValue, value: f.lkr(s.completedValue) },
    { label: x.quotationsSent, value: f.number(s.quotationsSent) },
    { label: x.newCustomers, value: f.number(s.newCustomers) },
    { label: x.newWorkers, value: f.number(s.newWorkers) },
    { label: x.workersVerified, value: f.number(s.workersVerified) },
    { label: x.disputesOpened, value: f.number(s.disputesOpened) },
    { label: x.disputesSettled, value: f.number(s.disputesSettled) },
    { label: x.reviews, value: f.number(s.reviews) },
    {
      label: x.averageRating,
      value: s.reviews > 0 ? formatStars(s.averageRating) : "–",
    },
  ];

  const download = () =>
    run("csv", async () => {
      const { from, to } = report;
      const url = URL.createObjectURL(await downloadJobsCsv({ from, to }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `fixit-jobs-${from}-to-${to}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

  return (
    <>
      <SectionCard
        title={t((m) => m.admin.reports.range, {
          from: f.date(report.from),
          to: f.date(report.to),
        })}
        action={
          <Button variant="outline" onClick={download} disabled={!!busy}>
            {busy ? (
              <Busy>{L((m) => m.admin.reports.downloading)}</Busy>
            ) : (
              <>
                <Download aria-hidden />
                {L((m) => m.admin.reports.download)}
              </>
            )}
          </Button>
        }
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          {tiles.map(({ label, value }) => (
            <div key={label} className="flex min-w-0 flex-col-reverse justify-end">
              <dt className="text-sm text-stone-600">{label}</dt>
              <dd className="text-2xl font-bold tracking-tight break-words text-stone-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {problem && (
          <div className="mt-5">
            <FormAlert>{problem}</FormAlert>
          </div>
        )}
        <p className="mt-6 text-sm text-stone-500">{x.downloadHint}</p>
      </SectionCard>
      <SectionCard title={x.chart}>
        <ActivityChart points={report.series} step={report.step} />
      </SectionCard>
      <SectionCard title={x.byCategory}>
        <ReportTable
          heading={x.category}
          rows={report.categories}
          name={(code) => workFieldName(m, code)}
        />
      </SectionCard>
      <SectionCard title={x.byDistrict}>
        <ReportTable
          heading={x.district}
          rows={report.districts}
          name={(code) => districtName(m, code)}
        />
      </SectionCard>
    </>
  );
}

function ReportTable({
  heading,
  rows,
  name,
}: {
  heading: string;
  rows: ReportRow[];
  name: (code: string) => string;
}) {
  const { m, f } = useI18n();
  const x = m.admin.reports;
  if (rows.length === 0) {
    return <p className="text-stone-600">{x.nothing}</p>;
  }
  const columns = ["posted", "booked", "completed", "cancelled"] as const;
  const cell = "px-3 py-3 text-right first:pl-0 last:pr-0";
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={heading}>
      <table className="w-full min-w-[36rem] text-[15px]">
        <thead className="border-b border-stone-200 text-sm text-stone-600">
          <tr>
            <th scope="col" className="py-2 pr-3 text-left font-semibold">
              {heading}
            </th>
            {columns.map((key) => (
              <th key={key} scope="col" className={cn(cell, "py-2 font-semibold")}>
                {x[key]}
              </th>
            ))}
            <th scope="col" className={cn(cell, "py-2 font-semibold")}>
              {x.value}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {rows.map((row) => (
            <tr key={row.code}>
              <th
                scope="row"
                className="py-3 pr-3 text-left font-medium text-stone-900"
              >
                {name(row.code)}
              </th>
              {columns.map((key) => (
                <td key={key} className={cn(cell, "text-stone-700 tabular-nums")}>
                  {f.number(row[key])}
                </td>
              ))}
              <td
                className={cn(
                  cell,
                  "font-semibold whitespace-nowrap text-stone-900 tabular-nums",
                )}
              >
                {f.lkr(row.completedValue)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
