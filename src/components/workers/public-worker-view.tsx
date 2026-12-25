"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import {
  BadgeCheck,
  CalendarDays,
  Clock,
  MapPin,
  Plane,
  SearchX,
} from "lucide-react";
import { RatingBadge } from "@/components/reviews/stars";
import { WorkerReviews } from "@/components/reviews/worker-reviews";
import { ButtonLink } from "@/components/ui/button";
import {
  Avatar,
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { WEEKDAYS, workFieldName } from "@/components/profile/labels";
import { ROUTES } from "@/constants/routes";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { districtName } from "@/i18n/places";
import { ApiError } from "@/lib/api";
import { getPublicWorker } from "@/services/profile";
import type { PublicWorker } from "@/types/profile";

export function PublicWorkerView() {
  const { id } = useParams<{ id: string }>();
  const { result, reload } = useApi(() => getPublicWorker(id), !!id);

  if (result.state === "loading") {
    return (
      <div className="space-y-6">
        <CardSkeleton className="h-56" />
        <CardSkeleton className="h-72" />
      </div>
    );
  }
  if (result.state === "failed") {
    if (result.error instanceof ApiError && result.error.status === 404)
      return <NotFound />;
    return <LoadFailed onRetry={reload} />;
  }
  return <Profile worker={result.data} />;
}

function NotFound() {
  const { m, L } = useI18n();
  const x = m.publicWorker;
  return (
    <div className="flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-stone-200">
      <SearchX className="size-10 text-stone-500" aria-hidden />
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900">
        {x.notFound}
      </h1>
      <p className="mt-2 max-w-sm text-stone-600">{x.notFoundText}</p>
      <ButtonLink href={ROUTES.services} className="mt-6">
        {L((m) => m.publicWorker.browse)}
      </ButtonLink>
    </div>
  );
}

function Profile({ worker }: { worker: PublicWorker }) {
  const others = worker.workFields.filter((f) => f !== worker.primaryCategory);
  const today = new Date().toISOString().slice(0, 10);
  const awayNow = worker.timeOff.find(
    (t) => t.startsOn <= today && t.endsOn >= today,
  );
  const { m, L, t, f } = useI18n();
  const x = m.publicWorker;

  return (
    <div className="space-y-6">
      <div className="relative isolate overflow-hidden rounded-3xl bg-stone-950 p-6 text-white sm:p-10">
        <div
          aria-hidden
          className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-600/40 blur-3xl"
        />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar
            name={worker.name}
            photoUrl={worker.photoUrl}
            className="size-24"
          />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-emerald-300 uppercase">
              <BadgeCheck className="size-4" aria-hidden />
              {L((m) => m.publicWorker.verified, undefined, "start")}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              {worker.name}
            </h1>
            <p className="mt-2 text-lg text-white/85">
              {workFieldName(m, worker.primaryCategory)}
              {worker.experience &&
                ` · ${(m.register.experience as Record<string, string>)[worker.experience] ?? worker.experience}`}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-white/75">
              {(worker.baseCity || worker.baseDistrict) && (
                <li className="flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden />
                  {[worker.baseCity, worker.baseDistrict && districtName(m, worker.baseDistrict)]
                    .filter(Boolean)
                    .join(", ")}
                </li>
              )}
              {worker.workType && (
                <li className="flex items-center gap-2">
                  <Clock className="size-4" aria-hidden />
                  {m.labels.workType[worker.workType]}
                </li>
              )}
              <li className="flex items-center gap-2">
                <CalendarDays className="size-4" aria-hidden />
                {t((m) => m.publicWorker.since, { date: f.date(worker.memberSince) })}
              </li>
            </ul>
            <a
              href="#reviews"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 hover:bg-white/15"
            >
              <RatingBadge rating={worker.rating} dark />
            </a>
          </div>
        </div>
      </div>

      {awayNow && (
        <p className="rounded-2xl bg-amber-50 p-5 text-amber-900 ring-1 ring-amber-200">
          {t((m) => m.publicWorker.away, { date: f.date(awayNow.endsOn) })}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {worker.description && (
            <SectionCard title={x.about}>
              <p className="whitespace-pre-line text-stone-700">
                {worker.description}
              </p>
            </SectionCard>
          )}
          <div id="reviews" className="scroll-mt-24">
            <WorkerReviews workerId={worker.id} workerName={worker.name} />
          </div>
          <SectionCard title={x.pastWork}>
            {worker.portfolio.length === 0 ? (
              <p className="text-stone-600">{x.noPhotos}</p>
            ) : (
              <ul className="space-y-8">
                {worker.portfolio.map((item) => (
                  <li key={item.id}>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-500">
                      {[
                        workFieldName(m, item.category),
                        item.completedOn && f.date(item.completedOn),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.description && (
                      <p className="mt-2 text-stone-700">{item.description}</p>
                    )}
                    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {item.images.map((image, i) => (
                        <li key={image.id} className="relative aspect-[4/3]">
                          <Image
                            src={image.url}
                            alt={t((m) => m.publicWorker.photoAlt, { title: item.title, n: i + 1 })}
                            fill
                            unoptimized
                            className="rounded-xl object-cover ring-1 ring-stone-200"
                          />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title={x.services}>
            <ul className="flex flex-wrap gap-2">
              {[worker.primaryCategory, ...others]
                .filter(Boolean)
                .map((slug) => (
                  <li
                    key={slug}
                    className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800 ring-1 ring-brand-100"
                  >
                    {workFieldName(m, slug)}
                  </li>
                ))}
            </ul>
            {worker.otherWork && (
              <p className="mt-3 text-sm text-stone-600">
                {t((m) => m.publicWorker.also, { text: worker.otherWork })}
              </p>
            )}
          </SectionCard>
          <SectionCard title={x.areas}>
            <p className="text-stone-700">
              {worker.coverage.map((d) => districtName(m, d)).join(", ")}
            </p>
            {worker.travelAvailable && (
              <p className="mt-3 flex items-center gap-2 text-sm text-stone-600">
                <Plane className="size-4" aria-hidden />
                {x.travel}
              </p>
            )}
          </SectionCard>
          {worker.workingHours.length > 0 && (
            <SectionCard title={x.hours}>
              <dl className="space-y-2 text-[15px]">
                {WEEKDAYS.map((day) => {
                  const h = worker.workingHours.find((wh) => wh.day === day);
                  return (
                    <div key={day} className="flex justify-between gap-4">
                      <dt className="text-stone-600">{m.labels.weekdays[day]}</dt>
                      <dd className={h ? "text-stone-900" : "text-stone-500"}>
                        {h
                          ? t((m) => m.publicWorker.timeRange, {
                              start: f.timeOfDay(h.start),
                              end: f.timeOfDay(h.end),
                            })
                          : x.closed}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}
