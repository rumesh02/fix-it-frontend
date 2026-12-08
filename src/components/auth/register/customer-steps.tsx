import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SRI_LANKA_PROVINCES, districtsIn } from "@/constants/districts";
import { AccountFields, NameFields } from "./account-fields";
import { ChipRadioField, SelectField, TextField } from "./fields";
import { OTHER_TITLE, TITLE_OPTIONS, type RegisterForm } from "./form";

export function CustomerDetailsStep({ form }: { form: RegisterForm }) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <ChipRadioField
        form={form}
        name="title"
        label="Title"
        options={TITLE_OPTIONS}
        className="sm:col-span-2"
      />
      {form.values.title === OTHER_TITLE && (
        <TextField
          form={form}
          name="customTitle"
          label="Your title"
          placeholder="Like Ms. or Rev."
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
  const { province, hasOtherContact } = form.values;

  return (
    <>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <SelectField
          form={form}
          name="province"
          label="Province"
          placeholder="Choose your province"
          options={SRI_LANKA_PROVINCES.map(({ name }) => name)}
          // The old district isn't in the new province.
          onChange={(value) => form.update({ province: value, district: "" })}
        />
        <SelectField
          form={form}
          name="district"
          label="District"
          placeholder={
            province ? "Choose your district" : "Choose a province first"
          }
          options={districtsIn(province)}
          disabled={!province}
        />
        <TextField
          form={form}
          name="landmark"
          label="Nearest landmark"
          optional
          hint="A well-known place nearby helps professionals find you."
          placeholder="Like “next to the Maharagama post office”"
          className="sm:col-span-2"
        />
      </div>

      <div className="mt-8 border-t border-stone-200 pt-7">
        {hasOtherContact ? (
          <fieldset className="min-w-0">
            <legend className="text-[15px] font-semibold text-stone-900">
              Other contact person
            </legend>
            <p className="mt-1 text-sm text-stone-500">
              We&apos;ll call them only if we can&apos;t reach you.
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <TextField
                form={form}
                name="otherContactName"
                label="Their name"
                autoComplete="off"
              />
              <TextField
                form={form}
                name="otherContactPhone"
                label="Their phone number"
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
              Remove this person
            </button>
          </fieldset>
        ) : (
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[15px] font-semibold text-stone-900">
                Other contact person
                <span className="ml-1.5 font-normal text-stone-500">
                  (optional)
                </span>
              </p>
              <p className="mt-1 text-sm text-stone-500">
                Someone we can call if we can&apos;t reach you.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => form.update({ hasOtherContact: true })}
            >
              <Plus aria-hidden />
              Add a person
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
