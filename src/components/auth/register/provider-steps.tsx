import {
  Building2,
  HardHat,
  IdCard,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { ALL_DISTRICTS, SRI_LANKA_PROVINCES } from "@/constants/districts";
import { useWorkFields } from "@/hooks/use-options";
import { useI18n } from "@/i18n/client";
import { AccountFields, NameFields } from "./account-fields";
import {
  CardRadioField,
  ChipRadioField,
  ChoiceCard,
  ChoiceGroup,
  Chip,
  TextAreaField,
  TextField,
  type CardOption,
} from "./fields";
import {
  EXPERIENCE_OPTIONS,
  type ExperienceOption,
  type RegisterForm,
} from "./form";
import { DocumentsField, PhotoField } from "./upload-fields";

type Fields = ReturnType<typeof useI18n>["m"]["register"]["fields"];
type Labeller = ReturnType<typeof useI18n>["L"];

/** Card options whose title and description are StableLabels of register.fields[key]. */
const cardOptions = (
  L: Labeller,
  options: { value: string; icon: CardOption["icon"]; key: "person" | "company" | "contractor" | "employee" }[],
): CardOption[] =>
  options.map(({ value, icon, key }) => ({
    value,
    icon,
    title: L((m) => (m.register.fields[key] as Fields["person"]).title, undefined, "start"),
    description: L((m) => (m.register.fields[key] as Fields["person"]).description, undefined, "start"),
  }));

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

export function ProviderDetailsStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  const f = m.register.fields;
  const isCompany = form.values.providerType === "company";

  return (
    <div className="mt-8 space-y-7">
      <CardRadioField
        form={form}
        name="providerType"
        label={L((m) => m.register.fields.providerType, undefined, "start")}
        options={cardOptions(L, [
          { value: "person", icon: UserRound, key: "person" },
          { value: "company", icon: Building2, key: "company" },
        ])}
      />
      <PhotoField
        form={form}
        label={L(
          (m) => (isCompany ? m.register.fields.companyLogo : m.register.fields.profilePhoto),
          undefined,
          "start",
        )}
        hint={isCompany ? f.logoHint : f.photoHint}
        shape={isCompany ? "logo" : "person"}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {isCompany ? (
          <TextField
            form={form}
            name="companyName"
            label={L((m) => m.register.fields.companyName, undefined, "start")}
            autoComplete="organization"
            className="sm:col-span-2"
          />
        ) : (
          <NameFields form={form} />
        )}
        <AccountFields form={form} isCompany={isCompany} />
      </div>
    </div>
  );
}

export function ProviderLocationStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  const f = m.register.fields;
  const { providerType, sameAddress } = form.values;
  const isCompany = providerType === "company";

  return (
    <div className="mt-8 space-y-7">
      <TextAreaField
        form={form}
        name="permanentAddress"
        label={L((m) => m.register.fields.permanentAddress, undefined, "start")}
        autoComplete="street-address"
        placeholder={f.addressPlaceholder}
      />
      <div>
        <p className="text-[15px] font-semibold text-stone-900">
          {L(
            (m) => (isCompany ? m.register.fields.whereCompanyNow : m.register.fields.whereLiveNow),
            undefined,
            "start",
          )}
        </p>
        <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-stone-700">
          <input
            type="checkbox"
            name="sameAddress"
            checked={sameAddress}
            onChange={(e) => form.update({ sameAddress: e.target.checked })}
            className="size-5 shrink-0 cursor-pointer accent-brand-600"
          />
          {L((m) => m.register.fields.sameAddress, undefined, "start")}
        </label>
        {!sameAddress && (
          <TextAreaField
            form={form}
            name="currentAddress"
            label={L(
              (m) =>
                isCompany
                  ? m.register.fields.currentLocation
                  : m.register.fields.currentLivingLocation,
              undefined,
              "start",
            )}
            autoComplete="off"
            placeholder={f.addressPlaceholder}
            className="mt-3"
          />
        )}
      </div>
      <CoverageField form={form} />
    </div>
  );
}

/** Districts grouped by province, with shortcuts for whole areas. */
function CoverageField({ form }: { form: RegisterForm }) {
  const { m, L, t } = useI18n();
  const { coverage } = form.values;
  const hasAll = (districts: string[]) =>
    districts.every((district) => coverage.includes(district));
  const toggleAll = (districts: string[]) =>
    form.update({
      coverage: hasAll(districts)
        ? coverage.filter((district) => !districts.includes(district))
        : [...new Set([...coverage, ...districts])],
    });

  return (
    <ChoiceGroup
      form={form}
      name="coverage"
      label={L((m) => m.register.fields.coverage, undefined, "start")}
      hint={m.register.fields.coverageHint}
    >
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p aria-live="polite" className="text-[15px] text-stone-700">
          {coverage.length === ALL_DISTRICTS.length
            ? L((m) => m.register.fields.allChosen, undefined, "start")
            : L(
                (m) => m.register.fields.someChosen,
                { count: coverage.length, total: ALL_DISTRICTS.length },
                "start",
              )}
        </p>
        <button
          type="button"
          onClick={() => toggleAll(ALL_DISTRICTS)}
          className="min-h-11 text-[15px] font-semibold text-brand-700 hover:underline"
        >
          {hasAll(ALL_DISTRICTS)
            ? L((m) => m.register.fields.clearAll, undefined, "end")
            : L((m) => m.register.fields.chooseAllSriLanka, undefined, "end")}
        </button>
      </div>
      <div className="divide-y divide-stone-200 rounded-2xl px-4 ring-1 ring-stone-200">
        {SRI_LANKA_PROVINCES.map(({ name, districts }) => {
          const provinceName = t((m) => m.places.province, {
            name: m.places.provinces[name as keyof typeof m.places.provinces],
          });
          return (
          <div
            key={name}
            role="group"
            aria-label={provinceName}
            className="py-3"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-stone-600">
                {L((m) => m.places.provinces[name as keyof typeof m.places.provinces], undefined, "start")}
              </p>
              <button
                type="button"
                onClick={() => toggleAll(districts)}
                aria-label={t(
                  (m) => (hasAll(districts) ? m.register.fields.clearIn : m.register.fields.chooseAllIn),
                  { province: provinceName },
                )}
                className="min-h-9 text-sm font-semibold text-brand-700 hover:underline"
              >
                {hasAll(districts)
                  ? L((m) => m.register.fields.clear, undefined, "end")
                  : L((m) => m.register.fields.chooseAll, undefined, "end")}
              </button>
            </div>
            <div className="mt-1 flex flex-wrap gap-2">
              {districts.map((district) => (
                <Chip
                  key={district}
                  type="checkbox"
                  name="coverage"
                  value={district}
                  label={L((m) => m.places.districts[district as keyof typeof m.places.districts])}
                  checked={coverage.includes(district)}
                  invalid={!!form.errors.coverage}
                  onChange={() =>
                    form.update({ coverage: toggle(coverage, district) })
                  }
                />
              ))}
            </div>
          </div>
          );
        })}
      </div>
    </ChoiceGroup>
  );
}

export function ProviderWorkStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  const f = m.register.fields;
  const { providerType, workFields, employment } = form.values;
  const isCompany = providerType === "company";
  const choices = useWorkFields();

  return (
    <div className="mt-8 space-y-7">
      <ChoiceGroup
        form={form}
        name="workFields"
        label={L(
          (m) => (isCompany ? m.register.fields.companyFields : m.register.fields.yourFields),
          undefined,
          "start",
        )}
        hint={f.fieldsHint}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {choices.map(({ slug, icon }) => (
            <ChoiceCard
              key={slug}
              type="checkbox"
              name="workFields"
              option={{ value: slug, icon, title: L((m) => m.workFields[slug], undefined, "start") }}
              checked={workFields.includes(slug)}
              invalid={!!form.errors.workFields}
              onChange={() =>
                form.update({ workFields: toggle(workFields, slug) })
              }
            />
          ))}
        </div>
      </ChoiceGroup>
      <TextField
        form={form}
        name="otherWork"
        label={L((m) => m.register.fields.otherWork, undefined, "start")}
        optional
        placeholder={f.otherWorkPlaceholder}
      />
      <ChipRadioField
        form={form}
        name="experience"
        label={L((m) => m.register.fields.experience, undefined, "start")}
        options={EXPERIENCE_OPTIONS}
        optionLabel={(option) => L((m) => m.register.experience[option as ExperienceOption])}
      />
      {/* A company is always a contractor, so only people are asked this. */}
      {!isCompany && (
        <CardRadioField
          form={form}
          name="employment"
          label={L((m) => m.register.fields.employment, undefined, "start")}
          options={cardOptions(L, [
            { value: "contractor", icon: HardHat, key: "contractor" },
            { value: "employee", icon: IdCard, key: "employee" },
          ])}
        />
      )}
      {!isCompany && employment === "employee" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            form={form}
            name="employerName"
            label={L((m) => m.register.fields.employer, undefined, "start")}
            placeholder={f.employerPlaceholder}
            autoComplete="organization"
          />
          <TextField
            form={form}
            name="designation"
            label={L((m) => m.register.fields.designation, undefined, "start")}
            placeholder={f.designationPlaceholder}
            autoComplete="organization-title"
          />
        </div>
      )}
    </div>
  );
}

export function ProviderDocumentsStep({ form }: { form: RegisterForm }) {
  const { m, L } = useI18n();
  const f = m.register.fields;
  const isCompany = form.values.providerType === "company";

  return (
    <>
      <p className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900 ring-1 ring-brand-100">
        <ShieldCheck
          className="mt-0.5 size-5 shrink-0 text-brand-600"
          aria-hidden
        />
        <span data-fit="register.docsPrivate" className="min-w-0 flex-1">
          {f.docsPrivate}
        </span>
      </p>
      <div className="mt-7 space-y-7">
        {isCompany ? (
          <>
            <TextField
              form={form}
              name="brNumber"
              label={L((m) => m.register.fields.brNumber, undefined, "start")}
              hint={f.brHint}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={30}
              inputClassName="tracking-wider uppercase"
            />
            <DocumentsField
              form={form}
              name="brFiles"
              label={L((m) => m.register.fields.brFiles, undefined, "start")}
              hint={f.brFilesHint}
            />
            <DocumentsField
              form={form}
              name="companyFiles"
              label={L((m) => m.register.fields.companyFiles, undefined, "start")}
              optional
              hint={f.companyFilesHint}
            />
          </>
        ) : (
          <>
            <TextField
              form={form}
              name="nicNumber"
              label={L((m) => m.register.fields.nicNumber, undefined, "start")}
              hint={f.nicHint}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={14}
              inputClassName="tracking-wider uppercase"
            />
            <DocumentsField
              form={form}
              name="nicFiles"
              label={L((m) => m.register.fields.nicFiles, undefined, "start")}
              hint={f.nicFilesHint}
            />
            <DocumentsField
              form={form}
              name="qualificationFiles"
              label={L((m) => m.register.fields.qualifications, undefined, "start")}
              optional
              hint={f.qualificationsHint}
            />
          </>
        )}
        <DocumentsField
          form={form}
          name="experienceFiles"
          label={L((m) => m.register.fields.experienceFiles, undefined, "start")}
          optional
          hint={f.experienceFilesHint}
        />
      </div>
    </>
  );
}
