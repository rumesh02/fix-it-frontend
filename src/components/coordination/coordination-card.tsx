"use client";

import { useState, type ReactNode } from "react";
import { Compass } from "lucide-react";
import {
  AuditTime,
  ReasonForm,
  useAction,
} from "@/components/admin/admin-parts";
import {
  Busy,
  FormAlert,
  SelectInput,
  TextArea,
} from "@/components/forms/controls";
import {
  CardSkeleton,
  LoadFailed,
  SectionCard,
} from "@/components/profile/parts";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { useLiveEvent } from "@/hooks/use-live";
import { useI18n } from "@/i18n/client";
import { ApiError } from "@/lib/api";
import {
  COORDINATION_LIMITS,
  askForCoordination,
  assignCoordinator,
  closeCoordination,
  getCoordination,
  listCoordinators,
  postCoordinationNote,
  withdrawCoordination,
} from "@/services/coordination";
import type { CoordinationView } from "@/types/coordination";
import type { AppNotification } from "@/types/notification";

type Viewer = "customer" | "worker" | "admin";
type Change = (view: CoordinationView) => void;

/**
 * A FixIT admin following a large job: the customer asks for one, an admin takes the job and posts notes that
 * the customer and the booked worker both see. Shows nothing when there is nothing to say (a small job, or a
 * worker on a job without a coordinator). `version` is anything that changes when the job does.
 */
export function CoordinationCard({
  jobId,
  you,
  version = "",
}: {
  jobId: number;
  you: Viewer;
  version?: string;
}) {
  return <CardLoader key={`${jobId} ${version}`} jobId={jobId} you={you} />;
}

function CardLoader({ jobId, you }: { jobId: number; you: Viewer }) {
  const { result, reload, set } = useApi(() => getCoordination(jobId));
  useLiveEvent<{ notification: AppNotification }>(
    "notification",
    ({ notification }) => {
      if (notification.jobId !== jobId) return;
      if (!notification.type.startsWith("coordination_")) return;
      // Quietly: if it fails, what is on the page stays.
      getCoordination(jobId).then(set, () => {});
    },
  );
  if (result.state === "loading") {
    // Most jobs have no coordination, so a placeholder would only flash; admins always get a card.
    return you === "admin" ? <CardSkeleton /> : null;
  }
  if (result.state === "failed") {
    return result.error instanceof ApiError && result.error.status === 404 ? null : (
      <LoadFailed onRetry={reload} />
    );
  }
  const view = result.data;
  if (you !== "admin" && !view.request && !view.actions.canRequest) return null;
  return you === "admin" ? (
    <AdminCard view={view} onChange={set} />
  ) : (
    <SideCard view={view} you={you} onChange={set} />
  );
}

/** What the customer or the booked worker sees. */
function SideCard({
  view,
  you,
  onChange,
}: {
  view: CoordinationView;
  you: "customer" | "worker";
  onChange: Change;
}) {
  const { busy, problem, run } = useAction();
  const { m, L, t } = useI18n();
  const x = m.coordination;
  const { request, actions } = view;
  const waiting = request?.status === "requested" && !request.startedAt;
  return (
    <SectionCard title={<Title />}>
      {!request && <Text>{x.offer}</Text>}
      {request && (
        <>
          <Text>
            <StatusText view={view} you={you} />
          </Text>
          {request.note && waiting && (
            <p className="mt-3 text-[15px] break-words whitespace-pre-line text-stone-600">
              {t((m) => m.coordination.yourNote, { note: request.note })}
            </p>
          )}
          {!waiting && <Notes view={view} />}
        </>
      )}
      {actions.canRequest && <AskForm view={view} onChange={onChange} />}
      {problem && (
        <div className="mt-4">
          <FormAlert>{problem}</FormAlert>
        </div>
      )}
      {actions.canWithdraw && (
        <Button
          variant="outline"
          className="mt-5"
          disabled={!!busy}
          onClick={() =>
            run("withdraw", async () =>
              onChange(await withdrawCoordination(view.jobId)),
            )
          }
        >
          {busy ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            L((m) => (waiting ? m.coordination.withdraw : m.coordination.stop))
          )}
        </Button>
      )}
    </SectionCard>
  );
}

function Title() {
  const { m } = useI18n();
  return (
    <span className="flex items-center gap-2.5">
      <Compass className="size-5 shrink-0 text-brand-600" aria-hidden />
      {m.coordination.title}
    </span>
  );
}

const Text = ({ children }: { children: ReactNode }) => (
  <p className="text-[15px] break-words whitespace-pre-line text-stone-700">
    {children}
  </p>
);

function StatusText({ view, you }: { view: CoordinationView; you: Viewer }) {
  const { m, t } = useI18n();
  const x = m.coordination;
  const request = view.request!;
  const reason = request.closeNote ?? "";
  switch (request.status) {
    case "requested":
      return x.waiting;
    case "active":
      return you === "worker" ? x.activeWorker : x.activeCustomer;
    case "declined":
      return t((m) => m.coordination.declined, { reason });
    case "withdrawn":
      return you === "customer" ? x.withdrawnCustomer : x.withdrawnOther;
    default:
      return reason ? t((m) => m.coordination.endedWhy, { reason }) : x.ended;
  }
}

function AskForm({
  view,
  onChange,
}: {
  view: CoordinationView;
  onChange: Change;
}) {
  const [note, setNote] = useState("");
  const { busy, problem, run } = useAction();
  const { m, L } = useI18n();
  return (
    <div className="mt-5 space-y-4">
      <TextArea
        label={L((m) => m.coordination.note, undefined, "start")}
        optional
        rows={3}
        maxLength={COORDINATION_LIMITS.askMax}
        placeholder={m.coordination.notePlaceholder}
        value={note}
        onChange={setNote}
      />
      {problem && <FormAlert>{problem}</FormAlert>}
      <Button
        disabled={!!busy}
        onClick={() =>
          run("ask", async () =>
            onChange(await askForCoordination(view.jobId, note)),
          )
        }
      >
        {busy ? (
          <Busy>{L((m) => m.common.saving)}</Busy>
        ) : (
          L((m) => (view.request ? m.coordination.askAgain : m.coordination.ask))
        )}
      </Button>
    </div>
  );
}

function Notes({ view }: { view: CoordinationView }) {
  const { m } = useI18n();
  const x = m.coordination;
  return (
    <div className="mt-5">
      <h3 className="text-[15px] font-semibold text-stone-900">{x.notes}</h3>
      {view.notes.length === 0 ? (
        <p className="mt-2 text-[15px] text-stone-600">{x.noNotes}</p>
      ) : (
        <ol className="mt-3 space-y-3">
          {view.notes.map((note) => (
            <li
              key={note.id}
              className="rounded-2xl bg-stone-50 px-4 py-3 ring-1 ring-stone-200"
            >
              <p className="text-[15px] break-words whitespace-pre-line text-stone-800">
                {note.body}
              </p>
              <p className="mt-1 text-sm text-stone-500">
                <AuditTime at={note.at} />
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** For admins: take the job, give it away, post notes, decline or end. */
function AdminCard({
  view,
  onChange,
}: {
  view: CoordinationView;
  onChange: Change;
}) {
  const [closing, setClosing] = useState(false);
  const { m, L, t, f } = useI18n();
  const x = m.coordination.admin;
  const { request, actions } = view;
  if (!request) {
    return (
      <SectionCard title={<Title />}>
        <Text>{x.none}</Text>
      </SectionCard>
    );
  }
  const taken = request.status === "active";
  return (
    <SectionCard title={<Title />}>
      <Text>
        {request.status === "requested"
          ? t((m) => m.coordination.admin.asked, {
              date: f.date(request.requestedAt),
            })
          : taken
            ? request.mine
              ? x.mine
              : t((m) => m.coordination.admin.by, {
                  name: request.coordinator ?? "",
                })
            : <StatusText view={view} you="admin" />}
      </Text>
      {request.note && (
        <p className="mt-3 text-[15px] break-words whitespace-pre-line text-stone-600">
          {t((m) => m.coordination.admin.theyWrote, { note: request.note })}
        </p>
      )}
      {actions.canAssign && (
        <AssignForm key={request.coordinator} view={view} onChange={onChange} />
      )}
      {(request.startedAt || view.notes.length > 0) && <Notes view={view} />}
      {actions.canPostNote && (
        <div className="mt-5">
          <ReasonForm
            label={L((m) => m.coordination.admin.newNote, undefined, "start")}
            hint={x.newNoteHint}
            min={COORDINATION_LIMITS.noteMin}
            max={COORDINATION_LIMITS.noteMax}
            submitLabel={L((m) => m.coordination.admin.post)}
            onSubmit={async (body) =>
              onChange(await postCoordinationNote(request.id, body))
            }
          />
        </div>
      )}
      {actions.canClose && (
        <div className="mt-5 border-t border-stone-200 pt-5">
          {closing ? (
            <ReasonForm
              label={L((m) => m.coordination.admin.why, undefined, "start")}
              hint={x.whyHint}
              min={COORDINATION_LIMITS.closeMin}
              max={COORDINATION_LIMITS.closeMax}
              submitLabel={L((m) =>
                taken ? m.coordination.admin.end : m.coordination.admin.decline,
              )}
              onSubmit={async (note) => {
                onChange(await closeCoordination(request.id, note));
                setClosing(false);
              }}
              onCancel={() => setClosing(false)}
            />
          ) : (
            <Button variant="outline" onClick={() => setClosing(true)}>
              {L((m) =>
                taken ? m.coordination.admin.end : m.coordination.admin.decline,
              )}
            </Button>
          )}
        </div>
      )}
    </SectionCard>
  );
}

function AssignForm({
  view,
  onChange,
}: {
  view: CoordinationView;
  onChange: Change;
}) {
  const { result } = useApi(listCoordinators);
  const [other, setOther] = useState("");
  const { busy, problem, run } = useAction();
  const { L } = useI18n();
  const request = view.request!;
  const admins = result.state === "ready" ? result.data : [];
  const me = admins.find((admin) => admin.me);
  // Names can be the same, so the coordinator is only left out of the list when it is the viewer.
  const others = admins.filter((admin) => !admin.me);
  const assign = (key: string, adminId: number) =>
    run(key, async () => onChange(await assignCoordinator(request.id, adminId)));
  return (
    <div className="mt-5 space-y-4">
      {me && !request.mine && (
        <Button disabled={!!busy} onClick={() => assign("me", me.id)}>
          {busy === "me" ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            L((m) =>
              request.status === "active"
                ? m.coordination.admin.takeOver
                : m.coordination.admin.take,
            )
          )}
        </Button>
      )}
      {others.length > 0 && (
        <div className="flex flex-wrap items-end gap-3">
          <SelectInput
            label={L((m) => m.coordination.admin.giveTo, undefined, "start")}
            className="min-w-56 flex-1"
            value={other}
            onChange={setOther}
            options={others.map((admin) => ({
              value: String(admin.id),
              label: admin.name,
            }))}
          />
          <Button
            variant="outline"
            className="h-13"
            disabled={!!busy || !other}
            onClick={() => assign("other", Number(other))}
          >
            {busy === "other" ? (
              <Busy>{L((m) => m.common.saving)}</Busy>
            ) : (
              L((m) => m.coordination.admin.give)
            )}
          </Button>
        </div>
      )}
      {problem && <FormAlert>{problem}</FormAlert>}
    </div>
  );
}
