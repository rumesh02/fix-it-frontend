import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OptionalMark } from "@/components/ui/form-field";
import { SRI_LANKA_PROVINCES, districtsIn } from "@/constants/districts";
import { useI18n } from "@/i18n/client";
import { AccountFields, NameFields } from "./account-fields";
import { ChipRadioField, SelectField, TextField } from "./fields";
import {
  OTHER_TITLE,
  TITLE_OPTIONS,
  type RegisterForm,
  type TitleOption,
} from "./form";

export function CustomerDetailsStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <ChipRadioField
        form={form}
        name="title"
        label={L((m) => m.register.fields.title, undefined, "start")}
        options={TITLE_OPTIONS}
        optionLabel={(option) => L((m) => m.register.titles[option as TitleOption])}
        className="sm:col-span-2"
      />
      {form.values.title === OTHER_TITLE && (
        <TextField
          form={form}
          name="customTitle"
          label={L((m) => m.register.fields.customTitle, undefined, "start")}
          placeholder={m.register.fields.customTitlePlaceholder}
          autoComplete="honorific-prefix"
          maxLength={20}
          className="sm:col-span-2"
        />
      )}
      <NameFields form={form} />
      <AccountFields form={form} />
    </div>
  );
}

export function CustomerLocationStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  const f = m.register.fields;
  const { province, hasOtherContact } = form.values;

  return (
    <>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <SelectField
          form={form}
          name="province"
          label={L((m) => m.register.fields.province, undefined, "start")}
          placeholder={f.provincePlaceholder}
          options={SRI_LANKA_PROVINCES.map(({ name }) => name)}
          optionLabel={(name) => m.places.provinces[name as keyof typeof m.places.provinces]}
          // The old district isn't in the new province.
          onChange={(value) => form.update({ province: value, district: "" })}
        />
        <SelectField
          form={form}
          name="district"
          label={L((m) => m.register.fields.district, undefined, "start")}
          placeholder={province ? f.districtPlaceholder : f.districtFirst}
          options={districtsIn(province)}
          optionLabel={(name) => m.places.districts[name as keyof typeof m.places.districts]}
          disabled={!province}
        />
        <TextField
          form={form}
          name="landmark"
          label={L((m) => m.register.fields.landmark, undefined, "start")}
          optional
          hint={f.landmarkHint}
          placeholder={f.landmarkPlaceholder}
          className="sm:col-span-2"
        />
      </div>

      <div className="mt-8 border-t border-stone-200 pt-7">
        {hasOtherContact ? (
          <fieldset className="min-w-0">
            <legend className="text-[15px] font-semibold text-stone-900">
              {L((m) => m.register.fields.otherContact, undefined, "start")}
            </legend>
            <p className="mt-1 text-sm text-stone-500">{f.otherContactNote}</p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <TextField
                form={form}
                name="otherContactName"
                label={L((m) => m.register.fields.theirName, undefined, "start")}
                autoComplete="off"
              />
              <TextField
                form={form}
                name="otherContactPhone"
                label={L((m) => m.register.fields.theirPhone, undefined, "start")}
                type="tel"
                inputMode="tel"
                autoComplete="off"
                placeholder="077 123 4567"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                form.update({
                  hasOtherContact: false,
                  otherContactName: "",
                  otherContactPhone: "",
                })
              }
              className="mt-2 min-h-11 text-[15px] font-semibold text-stone-600 transition-colors hover:text-red-700"
            >
              {L((m) => m.register.fields.removePerson, undefined, "start")}
            </button>
          </fieldset>
        ) : (
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-stone-900">
                {L((m) => m.register.fields.otherContact, undefined, "start")}
                <OptionalMark />
              </p>
              <p data-fit="register.otherContact" className="mt-1 text-sm text-stone-500">
                {f.otherContactPrompt}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => form.update({ hasOtherContact: true })}
            >
              <Plus aria-hidden />
              {L((m) => m.register.fields.addPerson)}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
