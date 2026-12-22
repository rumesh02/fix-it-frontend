"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Busy, FormAlert, TextInput } from "@/components/forms/controls";
import { SectionCard } from "@/components/profile/parts";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import { getSettings, saveSettings } from "@/services/admin";
import type { AdminSettings } from "@/types/admin";
import { AdminHeading, AdminLoad, useAction } from "./admin-parts";

const MAX_AMOUNT = 100_000_000;

/** /admin/settings: what admins can change for the whole platform. */
export function SettingsPage() {
  const { result, reload, set } = useApi(getSettings);
  const { m } = useI18n();
  return (
    <div className="space-y-6">
      <AdminHeading title={m.admin.settings.title} intro={m.admin.settings.intro} />
      <AdminLoad result={result} reload={reload}>
        {(settings) => <SettingsForm settings={settings} onChange={set} />}
      </AdminLoad>
    </div>
  );
}

function SettingsForm({
  settings,
  onChange,
}: {
  settings: AdminSettings;
  onChange: (settings: AdminSettings) => void;
}) {
  const [amount, setAmount] = useState(String(settings.coordinationMinBudget));
  const [error, setError] = useState<string>();
  const [saved, setSaved] = useState(false);
  const { busy, problem, run } = useAction();
  const { m, L, t, f } = useI18n();
  const x = m.admin.settings;

  function submit(event: FormEvent) {
    event.preventDefault();
    const digits = amount.replace(/[,\s]/g, "");
    if (!/^\d{1,9}$/.test(digits) || Number(digits) > MAX_AMOUNT) {
      setError(x.wrong);
      return;
    }
    run("save", async () => {
      onChange(await saveSettings(Number(digits)));
      setSaved(true);
    });
  }

  return (
    <SectionCard title={x.coordination}>
      <form noValidate onSubmit={submit} className="max-w-xl space-y-5">
        <TextInput
          label={L((m) => m.admin.settings.amount, undefined, "start")}
          hint={x.amountHint}
          inputMode="numeric"
          maxLength={12}
          value={amount}
          onChange={(value) => {
            setAmount(value);
            setError(undefined);
            setSaved(false);
          }}
          error={error}
        />
        {problem && <FormAlert>{problem}</FormAlert>}
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={!!busy}>
            {busy ? (
              <Busy>{L((m) => m.common.saving)}</Busy>
            ) : (
              L((m) => m.common.saveChanges)
            )}
          </Button>
          <p
            role="status"
            className="flex items-center gap-1.5 text-[15px] font-semibold text-emerald-700"
          >
            {saved && (
              <>
                <Check className="size-4" aria-hidden />
                {x.saved}
              </>
            )}
          </p>
        </div>
        <p className="text-sm text-stone-500">
          {settings.updatedBy === "system"
            ? x.neverChanged
            : t((m) => m.admin.settings.changed, {
                date: f.date(settings.updatedAt),
                who: settings.updatedBy,
              })}
        </p>
      </form>
    </SectionCard>
  );
}
