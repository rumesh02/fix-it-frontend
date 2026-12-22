"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { useI18n } from "@/i18n/client";
import Link from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ChartPoint } from "@/types/admin";

/** Posted and completed. The two colours are checked for colour-blind readers, in this order. */
const SERIES = [
  { key: "posted", className: "bg-brand-600" },
  { key: "completed", className: "bg-[#0369a1]" },
] as const;

/** Round steps for the axis, so that at most four of them cover `max`. */
function axis(max: number) {
  let step = 1;
  for (let power = 1; step * 4 < max; power *= 10) {
    for (const base of [1, 2, 5]) {
      step = base * power;
      if (step * 4 >= max) break;
    }
  }
  const top = Math.max(Math.ceil(max / step), 1) * step;
  return Array.from({ length: top / step + 1 }, (_, i) => i * step);
}

/** Jobs posted and completed, a pair of columns for each day or month. */
export function ActivityChart({
  points,
  step = "day",
}: {
  points: ChartPoint[];
  step?: "day" | "month";
}) {
  const [active, setActive] = useState<number | null>(null);
  const { m, L, f } = useI18n();
  const x = m.admin.chart;
  const max = Math.max(...points.flatMap((p) => [p.posted, p.completed]), 0);
  if (max === 0) return <p className="text-stone-600">{x.none}</p>;

  const ticks = axis(max);
  const top = ticks[ticks.length - 1];
  const name = (point: ChartPoint) =>
    step === "month" ? f.month(point.date) : f.date(point.date);
  const shortName = (point: ChartPoint) =>
    step === "month" ? f.month(point.date) : f.shortDate(point.date);
  /** Where a point's middle is, in % of the width. Text placed there is shifted by the same %, so it stays inside. */
  const at = (index: number) => ((index + 0.5) / points.length) * 100;
  const every = Math.max(1, Math.ceil(points.length / 5));
  const chosen = active === null ? null : points[active];

  function point(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(
      ((event.clientX - box.left) / box.width) * points.length,
    );
    setActive(Math.min(Math.max(index, 0), points.length - 1));
  }

  function move(event: KeyboardEvent) {
    const from = active ?? points.length - 1;
    const to =
      event.key === "ArrowLeft"
        ? from - 1
        : event.key === "ArrowRight"
          ? from + 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? points.length - 1
              : null;
    if (to === null) return;
    event.preventDefault();
    setActive(Math.min(Math.max(to, 0), points.length - 1));
  }

  return (
    <div>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-600">
        {SERIES.map((s) => (
          <li key={s.key} className="flex items-center gap-2">
            <span
              className={cn("size-3 rounded-[3px]", s.className)}
              aria-hidden
            />
            {x[s.key]}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-3">
        <div className="relative h-52 w-7 shrink-0" aria-hidden>
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2 text-xs text-stone-500 tabular-nums"
              style={{ bottom: `${(tick / top) * 100}%` }}
            >
              {f.number(tick)}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1">
          <div
            role="group"
            aria-label={x.aria}
            tabIndex={0}
            className="relative h-52 rounded-sm"
            onPointerMove={point}
            onPointerDown={point}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive((i) => i ?? points.length - 1)}
            onBlur={() => setActive(null)}
            onKeyDown={move}
          >
            {ticks.map((tick) => (
              <span
                key={tick}
                aria-hidden
                className={cn(
                  "absolute inset-x-0 h-px",
                  tick === 0 ? "bg-stone-300" : "bg-stone-100",
                )}
                style={{ bottom: `${(tick / top) * 100}%` }}
              />
            ))}
            <div className="absolute inset-0 flex" aria-hidden>
              {points.map((p, i) => (
                <div
                  key={p.date}
                  className={cn(
                    "flex h-full min-w-0 flex-1 items-end justify-center gap-0.5 px-px",
                    i === active && "bg-stone-900/5",
                  )}
                >
                  {SERIES.map((s) => (
                    <span
                      key={s.key}
                      className={cn(
                        "min-w-0 max-w-6 flex-1 rounded-t-sm sm:rounded-t",
                        s.className,
                      )}
                      style={{ height: `${(p[s.key] / top) * 100}%` }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div
              role="status"
              className={cn(
                "pointer-events-none absolute bottom-full z-10 mb-2 rounded-xl bg-white px-3 py-2 text-sm whitespace-nowrap shadow-lg ring-1 ring-stone-200",
                !chosen && "sr-only",
              )}
              style={
                chosen
                  ? {
                      left: `${at(active!)}%`,
                      transform: `translateX(-${at(active!)}%)`,
                    }
                  : undefined
              }
            >
              {chosen && (
                <>
                  <p className="text-stone-500">{name(chosen)}</p>
                  {SERIES.map((s) => (
                    <p
                      key={s.key}
                      className="mt-1 flex items-center gap-2 text-stone-600"
                    >
                      <span
                        className={cn("h-0.5 w-3 rounded-full", s.className)}
                        aria-hidden
                      />
                      <strong className="text-stone-900">
                        {f.number(chosen[s.key])}
                      </strong>
                      {x[s.key]}
                    </p>
                  ))}
                </>
              )}
            </div>
          </div>
          <div className="relative mt-2 h-4 text-xs text-stone-500" aria-hidden>
            {points.map(
              (p, i) =>
                (points.length - 1 - i) % every === 0 && (
                  <span
                    key={p.date}
                    className={cn(
                      "absolute whitespace-nowrap",
                      // On a phone there is room for every other one.
                      ((points.length - 1 - i) / every) % 2 === 1 &&
                        "hidden sm:inline",
                    )}
                    style={{
                      left: `${at(i)}%`,
                      transform: `translateX(-${at(i)}%)`,
                    }}
                  >
                    {shortName(p)}
                  </span>
                ),
            )}
          </div>
        </div>
      </div>
      <details className="mt-5 text-[15px]">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-brand-700 hover:text-brand-800">
          {L((m) => m.admin.chart.asTable, undefined, "start")}
        </summary>
        <div className="mt-2 max-h-72 overflow-auto rounded-2xl ring-1 ring-stone-200">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-stone-50 text-stone-600">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">
                  {step === "month" ? x.month : x.date}
                </th>
                {SERIES.map((s) => (
                  <th
                    key={s.key}
                    scope="col"
                    className="px-4 py-2 text-right font-semibold"
                  >
                    {x[s.key]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {points.map((p) => (
                <tr key={p.date}>
                  <th
                    scope="row"
                    className="px-4 py-2 font-normal text-stone-700"
                  >
                    {name(p)}
                  </th>
                  {SERIES.map((s) => (
                    <td
                      key={s.key}
                      className="px-4 py-2 text-right text-stone-900 tabular-nums"
                    >
                      {f.number(p[s.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

/** Horizontal bars with a name before and a number after each. Every row opens a page. */
export function BarList({
  rows,
}: {
  rows: { key: string; label: string; value: number; href: string }[];
}) {
  const { f } = useI18n();
  const max = Math.max(...rows.map((row) => row.value), 1);
  return (
    <ul className="space-y-1">
      {rows.map((row) => (
        <li key={row.key}>
          <Link
            href={row.href}
            className="grid min-h-11 grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-4 rounded-xl px-2 transition-colors hover:bg-stone-50"
          >
            <span className="text-[15px] text-stone-700">{row.label}</span>
            <span className="flex items-center gap-3">
              <span
                className="h-4 min-w-1 rounded-r bg-brand-600"
                style={{ width: `calc((100% - 3rem) * ${row.value / max})` }}
                aria-hidden
              />
              <span className="text-[15px] font-semibold text-stone-900 tabular-nums">
                {f.number(row.value)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
