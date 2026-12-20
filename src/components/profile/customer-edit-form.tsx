"use client";

import { useRouter } from "@/i18n/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import {
  Busy,
  CheckboxRow,
  FormAlert,
  SelectInput,
  TextInput,
} from "@/components/forms/controls";
import { Button, ButtonLink } from "@/components/ui/button";
import { SRI_LANKA_PROVINCES, districtsIn } from "@/constants/districts";
import { ROUTES } from "@/constants/routes";
import { errorMessage, useApi } from "@/hooks/use-api";
import { useI18n } from "@/i18n/client";
import type { Messages } from "@/i18n/messages";
import { districtName, provinceName } from "@/i18n/places";
import { ApiError } from "@/lib/api";
import { getCustomerProfile, updateCustomerProfile } from "@/services/profile";
import type { CustomerProfile } from "@/types/profile";
import { fieldErrorsFromApi as fromApi } from "./labels";
import { CardSkeleton, LoadFailed } from "./parts";

const TITLES = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];
const MOBILE = /^(?:\+94|0)7\d{8}$/;
const PHONE = /^(?:\+94|0)[1-9]\d{8}$/;
const clean = (phone: string) => phone.replace(/[\s-]/g, "");

type Values = {
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  district: string;
  landmark: string;
  businessName: string;
  hasOtherContact: boolean;
  otherName: string;
  otherPhone: string;
};

const toValues = (p: CustomerProfile): Values => ({
  title: p.title,
  firstName: p.firstName,
  lastName: p.lastName,
  phone: p.phone,
  province: p.province,
  district: p.district,
  landmark: p.landmark ?? "",
  businessName: p.businessName ?? "",
  hasOtherContact: !!p.otherContact,
  otherName: p.otherContact?.name ?? "",
  otherPhone: p.otherContact?.phone ?? "",
});

function validate(v: Values, m: Messages) {
  const e = m.profile.edit.errors;
  const errors: Record<string, string> = {};
  if (!v.title.trim()) errors.title = e.title;
  if (!v.firstName.trim()) errors.firstName = e.firstName;
  if (!v.lastName.trim()) errors.lastName = e.lastName;
  if (!MOBILE.test(clean(v.phone))) errors.phone = e.mobile;
  if (!v.province) errors.province = e.province;
  if (!v.district) errors.district = e.district;
  if (v.hasOtherContact) {
    if (!v.otherName.trim()) errors["otherContact.name"] = e.otherName;
    if (!PHONE.test(clean(v.otherPhone))) errors["otherContact.phone"] = e.otherPhone;
  }
  return errors;
}

export function CustomerEditForm() {
  const { result, reload } = useApi(getCustomerProfile);
  if (result.state === "loading") return <CardSkeleton className="h-[36rem]" />;
  if (result.state === "failed") {
    if (result.error instanceof ApiError && result.error.status === 401) {
      return <LoggedOutNote />;
    }
    return <LoadFailed onRetry={reload} />;
  }
  return <EditForm initial={toValues(result.data)} />;
}

function LoggedOutNote() {
  const { m, L } = useI18n();
  return (
    <div className="rounded-3xl bg-white p-8 text-center ring-1 ring-stone-200">
      <p className="text-stone-700">{m.profile.edit.loggedOut}</p>
      <ButtonLink href={ROUTES.login} className="mt-4">
        {L((m) => m.nav.logIn)}
      </ButtonLink>
    </div>
  );
}

function EditForm({ initial }: { initial: Values }) {
  const router = useRouter();
  const { m, L } = useI18n();
  const x = m.profile.edit;
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const update = (patch: Partial<Values>) =>
    setValues((v) => ({ ...v, ...patch }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values, m);
    setErrors(found);
    setFailure(null);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      await updateCustomerProfile({
        title: values.title.trim(),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phone: clean(values.phone),
        province: values.province,
        district: values.district,
        landmark: values.landmark.trim() || undefined,
        businessName: values.businessName.trim() || undefined,
        otherContact: values.hasOtherContact
          ? { name: values.otherName.trim(), phone: clean(values.otherPhone) }
          : null,
      });
      router.push(ROUTES.profile);
    } catch (error) {
      if (error instanceof ApiError && Object.keys(error.fieldErrors).length) {
        setErrors(fromApi(error.fieldErrors));
      }
      setFailure(errorMessage(error, x.saveFailed));
      setSaving(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="rounded-3xl bg-white p-6 ring-1 ring-stone-200 sm:p-10"
    >
      <h1 className="text-3xl font-bold tracking-tight text-stone-900">
        {x.title}
      </h1>
      <p className="mt-2 text-lg text-stone-600">{x.intro}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <SelectInput
          label={L((m) => m.profile.edit.personTitle, undefined, "start")}
          value={values.title}
          onChange={(title) => update({ title })}
          options={(TITLES.includes(values.title) ? TITLES : [...TITLES, values.title]).map(
            (title) => ({
              value: title,
              label: (m.register.titles as Record<string, string>)[title] ?? title,
            }),
          )}
          error={errors.title}
          className="sm:col-span-2 sm:max-w-xs"
        />
        <TextInput
          label={L((m) => m.profile.edit.firstName, undefined, "start")}
          autoComplete="given-name"
          value={values.firstName}
          onChange={(firstName) => update({ firstName })}
          error={errors.firstName}
        />
        <TextInput
          label={L((m) => m.profile.edit.lastName, undefined, "start")}
          autoComplete="family-name"
          value={values.lastName}
          onChange={(lastName) => update({ lastName })}
          error={errors.lastName}
        />
        <TextInput
          label={L((m) => m.profile.edit.mobile, undefined, "start")}
          type="tel"
          autoComplete="tel"
          placeholder="077 123 4567"
          value={values.phone}
          onChange={(phone) => update({ phone })}
          error={errors.phone}
        />
        <TextInput
          label={L((m) => m.profile.edit.business, undefined, "start")}
          optional
          hint={x.businessHint}
          value={values.businessName}
          onChange={(businessName) => update({ businessName })}
          error={errors.businessName}
        />
        <SelectInput
          label={L((m) => m.profile.edit.province, undefined, "start")}
          value={values.province}
          onChange={(province) => update({ province, district: "" })}
          options={SRI_LANKA_PROVINCES.map((p) => ({
            value: p.name,
            label: provinceName(m, p.name),
          }))}
          error={errors.province}
        />
        <SelectInput
          label={L((m) => m.profile.edit.district, undefined, "start")}
          value={values.district}
          onChange={(district) => update({ district })}
          options={districtsIn(values.province).map((d) => ({
            value: d,
            label: districtName(m, d),
          }))}
          placeholder={values.province ? m.common.choose : x.provinceFirst}
          error={errors.district}
        />
        <TextInput
          label={L((m) => m.profile.edit.landmark, undefined, "start")}
          optional
          value={values.landmark}
          onChange={(landmark) => update({ landmark })}
          error={errors.landmark}
          className="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <CheckboxRow
            checked={values.hasOtherContact}
            onChange={(hasOtherContact) => update({ hasOtherContact })}
          >
            {L((m) => m.profile.edit.addOther, undefined, "start")}
          </CheckboxRow>
        </div>
        {values.hasOtherContact && (
          <>
            <TextInput
              label={L((m) => m.profile.edit.otherName, undefined, "start")}
              value={values.otherName}
              onChange={(otherName) => update({ otherName })}
              error={errors["otherContact.name"]}
            />
            <TextInput
              label={L((m) => m.profile.edit.otherPhone, undefined, "start")}
              type="tel"
              value={values.otherPhone}
              onChange={(otherPhone) => update({ otherPhone })}
              error={errors["otherContact.phone"]}
            />
          </>
        )}
      </div>

      {failure && (
        <div className="mt-6">
          <FormAlert>{failure}</FormAlert>
        </div>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <ButtonLink
          href={ROUTES.profile}
          variant="outline"
          size="lg"
          fullWidthOnMobile
        >
          <ArrowLeft aria-hidden />
          {L((m) => m.common.cancel)}
        </ButtonLink>
        <Button type="submit" size="lg" fullWidthOnMobile disabled={saving}>
          {saving ? (
            <Busy>{L((m) => m.common.saving)}</Busy>
          ) : (
            <>
              {L((m) => m.profile.edit.save)}
              <Check aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
