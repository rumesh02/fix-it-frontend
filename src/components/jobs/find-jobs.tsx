"use client";

import { useState, type FormEvent } from "react";
import { Search, SearchX } from "lucide-react";
import { CheckboxRow, SelectInput } from "@/components/forms/controls";
import { CardSkeleton, LoadFailed } from "@/components/profile/parts";
import { Button, ButtonLink } from "@/components/ui/button";
import { inputBase, inputState } from "@/components/ui/form-field";
import { ALL_DISTRICTS } from "@/constants/districts";
import { ROUTES } from "@/constants/routes";
import { WORK_FIELDS } from "@/constants/work-fields";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { cn } from "@/lib/cn";
import { searchJobs } from "@/services/jobs";
import type { JobSearch, JobSummary } from "@/types/job";
import { JobCard } from "./job-card";
import { JobsFrame, Notice, RoleGate } from "./role-gate";

const PAGE_SIZE = 10;
const BUDGET_STEPS = [5_000, 20_000, 50_000, 100_000, 500_000];
type Filters = Required<
  Pick<JobSearch, "q" | "category" | "district" | "forMe" | "sort">
> & {
  minBudget: string;
};

const toSearch = (f: Filters, page: number): JobSearch => ({
  q: f.q.trim() || undefined,
  category: f.category || undefined,
  district: f.district || undefined,
  minBudget: f.minBudget ? Number(f.minBudget) : undefined,
  forMe: f.forMe,
  sort: f.sort,
  page,
  size: PAGE_SIZE,
});

function Results({
  filters,
  onShowAll,
}: {
  filters: Filters;
  onShowAll: () => void;
}) {
  const [more, setMore] = useState<JobSummary[]>([]);
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const { result, reload } = useApi(() => searchJobs(toSearch(filters, 0)));
  const { m, L, p } = useI18n();

  if (result.state === "loading") {
    return (
      <div className="space-y-4">
        <CardSkeleton className="h-36" />
        <CardSkeleton className="h-36" />
        <CardSkeleton className="h-36" />
      </div>
    );
  }
  if (result.state === "failed") return <LoadFailed onRetry={reload} />;

  const first = result.data;
  const jobs = [...first.content, ...more];
  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-stone-300 bg-white/60 px-6 py-16 text-center">
        <SearchX className="size-8 text-brand-600" aria-hidden />
        <h2 className="mt-4 text-xl font-bold text-stone-900">{m.jobs.find.noneTitle}</h2>
        <p className="mt-2 max-w-sm text-stone-600">
          {filters.forMe ? m.jobs.find.noneMine : m.jobs.find.noneAll}
        </p>
        {filters.forMe && (
          <Button variant="outline" className="mt-6" onClick={onShowAll}>
            {L((m) => m.jobs.find.showAll)}
          </Button>
        )}
      </div>
    );
  }

  async function loadMore() {
    setLoadingMore(true);
    try {
      const next = await searchJobs(toSearch(filters, page + 1));
      setMore((m) => [...m, ...next.content]);
      setPage((p) => p + 1);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <>
      <p aria-live="polite" className="mb-4 text-[15px] text-stone-600">
        {p((m) => m.jobs.find.count, first.totalElements)}
      </p>
      <ul className="space-y-4">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </ul>
      {jobs.length < first.totalElements && (
        <div className="mt-6 text-center">
          <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
            {L((m) => (loadingMore ? m.common.loading : m.common.showMore))}
          </Button>
        </div>
      )}
    </>
  );
}

function FindJobsView() {
  const [filters, setFilters] = useState<Filters>({
    q: "",
    category: "",
    district: "",
    minBudget: "",
    forMe: true,
    sort: "newest",
  });
  const [query, setQuery] = useState("");
  const { m, L, f } = useI18n();
  const x = m.jobs.find;
  const set = (patch: Partial<Filters>) =>
    setFilters((f) => ({ ...f, ...patch }));

  function search(event: FormEvent) {
    event.preventDefault();
    set({ q: query });
  }

  return (
    <JobsFrame wide>
      <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
        {x.title}
      </h1>
      <p className="mt-2 text-lg text-stone-600">{x.intro}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr]">
        <aside
          aria-label={x.filters}
          className="space-y-6 self-start rounded-3xl bg-white p-6 ring-1 ring-stone-200"
        >
          <CheckboxRow
            checked={filters.forMe}
            onChange={(forMe) => set({ forMe })}
          >
            {L((m) => m.jobs.find.onlyMine, undefined, "start")}
          </CheckboxRow>
          <SelectInput
            label={L((m) => m.jobs.find.typeOfWork, undefined, "start")}
            optional
            placeholder={m.common.any}
            value={filters.category}
            onChange={(category) => set({ category })}
            options={WORK_FIELDS.map((w) => ({ value: w.slug, label: m.workFields[w.slug] }))}
          />
          <SelectInput
            label={L((m) => m.jobs.find.district, undefined, "start")}
            optional
            placeholder={m.common.any}
            value={filters.district}
            onChange={(district) => set({ district })}
            options={ALL_DISTRICTS.map((d) => ({ value: d, label: districtName(m, d) }))}
          />
          <SelectInput
            label={L((m) => m.jobs.find.minBudget, undefined, "start")}
            optional
            placeholder={x.anyBudget}
            value={filters.minBudget}
            onChange={(minBudget) => set({ minBudget })}
            options={BUDGET_STEPS.map((b) => ({
              value: String(b),
              label: f.lkr(b),
            }))}
          />
          <SelectInput
            label={L((m) => m.jobs.find.sortBy, undefined, "start")}
            placeholder={x.newest}
            value={filters.sort === "newest" ? "" : filters.sort}
            onChange={(sort) =>
              set({ sort: (sort || "newest") as Filters["sort"] })
            }
            options={[
              { value: "start_date", label: x.soonest },
              { value: "budget", label: x.highest },
            ]}
          />
        </aside>

        <div>
          <form role="search" onSubmit={search} className="mb-6 flex gap-3">
            <label htmlFor="job-search" className="sr-only">
              {x.searchLabel}
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-stone-500"
                aria-hidden
              />
              <input
                id="job-search"
                type="search"
                value={query}
                maxLength={100}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={x.placeholder}
                className={cn(inputBase, "h-13 pl-12", inputState(false))}
              />
            </div>
            <Button type="submit" className="h-13">
              {L((m) => m.common.search)}
            </Button>
          </form>
          <Results
            key={JSON.stringify(filters)}
            filters={filters}
            onShowAll={() => set({ forMe: false })}
          />
        </div>
      </div>
    </JobsFrame>
  );
}

export function FindJobs() {
  const { m, L } = useI18n();
  const g = m.jobs.gate;
  return (
    <RoleGate
      roles={["provider"]}
      loggedOut={{ title: g.findTitle, text: g.findText }}
      wrongRole={
        <Notice
          title={g.professionalsOnly}
          actions={
            <ButtonLink href={ROUTES.myJobs} size="lg" fullWidthOnMobile>
              {L((m) => m.jobs.gate.goToMyJobs)}
            </ButtonLink>
          }
        >
          {g.professionalsOnlyText}
        </Notice>
      }
    >
      {() => <FindJobsView />}
    </RoleGate>
  );
}
