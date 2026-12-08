import {
  Building2,
  HardHat,
  IdCard,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { ALL_DISTRICTS, SRI_LANKA_PROVINCES } from "@/constants/districts";
import { WORK_FIELDS } from "@/constants/work-fields";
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
import { EXPERIENCE_OPTIONS, type RegisterForm } from "./form";
import { DocumentsField, PhotoField } from "./upload-fields";

const PROVIDER_TYPES: CardOption[] = [
  {
    value: "person",
    icon: UserRound,
    title: "Person",
    description: "I work under my own name",
  },
  {
    value: "company",
    icon: Building2,
    title: "Company",
    description: "We are a registered business",
  },
];

const EMPLOYMENT_OPTIONS: CardOption[] = [
  {
    value: "contractor",
    icon: HardHat,
    title: "Contractor",
    description: "I work for myself",
  },
  {
    value: "employee",
    icon: IdCard,
    title: "Employee",
    description: "I work for an employer",
  },
];

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

export function ProviderDetailsStep({ form }: { form: RegisterForm }) {
  const isCompany = form.values.providerType === "company";

  return (
    <div className="mt-8 space-y-7">
      <CardRadioField
        form={form}
        name="providerType"
        label="Are you a person or a company?"
        options={PROVIDER_TYPES}
      />
      <PhotoField
        form={form}
        label={isCompany ? "Company logo" : "Profile photo"}
        hint={
          isCompany
            ? "Customers will see this on your profile."
            : "A clear photo of your face. Customers will see it."
        }
        shape={isCompany ? "logo" : "person"}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {isCompany ? (
          <TextField
            form={form}
            name="companyName"
            label="Company name"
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
  const { providerType, sameAddress } = form.values;
  const isCompany = providerType === "company";

  return (
    <div className="mt-8 space-y-7">
      <TextAreaField
        form={form}
        name="permanentAddress"
        label="Permanent address"
        autoComplete="street-address"
        placeholder="House number, street, town"
      />
      <div>
        <p className="text-[15px] font-semibold text-stone-900">
          {isCompany ? "Where is your company now?" : "Where do you live now?"}
        </p>
        <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-stone-700">
          <input
            type="checkbox"
            name="sameAddress"
            checked={sameAddress}
            onChange={(e) => form.update({ sameAddress: e.target.checked })}
            className="size-5 shrink-0 cursor-pointer accent-brand-600"
          />
          Same as permanent address
        </label>
        {!sameAddress && (
          <TextAreaField
            form={form}
            name="currentAddress"
            label={isCompany ? "Current location" : "Current living location"}
            autoComplete="off"
            placeholder="House number, street, town"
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
      label="Which districts do you take jobs in?"
      hint="Tap every district you can travel to."
    >
      <div className="flex min-h-11 items-center justify-between gap-4">
        <p aria-live="polite" className="text-[15px] text-stone-700">
          {coverage.length === ALL_DISTRICTS.length
            ? "All 25 districts chosen"
            : `${coverage.length} of ${ALL_DISTRICTS.length} chosen`}
        </p>
        <button
          type="button"
          onClick={() => toggleAll(ALL_DISTRICTS)}
          className="min-h-11 text-[15px] font-semibold text-brand-700 hover:underline"
        >
          {hasAll(ALL_DISTRICTS) ? "Clear all" : "Choose all of Sri Lanka"}
        </button>
      </div>
      <div className="divide-y divide-stone-200 rounded-2xl px-4 ring-1 ring-stone-200">
        {SRI_LANKA_PROVINCES.map(({ name, districts }) => (
          <div
            key={name}
            role="group"
            aria-label={`${name} Province`}
            className="py-3"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-stone-600">{name}</p>
              <button
                type="button"
                onClick={() => toggleAll(districts)}
                aria-label={`${hasAll(districts) ? "Clear" : "Choose all in"} ${name} Province`}
                className="min-h-9 text-sm font-semibold text-brand-700 hover:underline"
              >
                {hasAll(districts) ? "Clear" : "Choose all"}
              </button>
            </div>
            <div className="mt-1 flex flex-wrap gap-2">
              {districts.map((district) => (
                <Chip
                  key={district}
                  type="checkbox"
                  name="coverage"
                  value={district}
                  checked={coverage.includes(district)}
                  invalid={!!form.errors.coverage}
                  onChange={() =>
                    form.update({ coverage: toggle(coverage, district) })
                  }
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChoiceGroup>
  );
}

export function ProviderWorkStep({ form }: { form: RegisterForm }) {
  const { providerType, workFields, employment } = form.values;
  const isCompany = providerType === "company";

  return (
    <div className="mt-8 space-y-7">
      <ChoiceGroup
        form={form}
        name="workFields"
        label={isCompany ? "Your company's fields" : "Your fields"}
        hint="Tap every type of work you do."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {WORK_FIELDS.map(({ slug, name, icon }) => (
            <ChoiceCard
              key={slug}
              type="checkbox"
              name="workFields"
              option={{ value: slug, icon, title: name }}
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
        label="Any other work you do?"
        optional
        placeholder="Like solar panels or pool cleaning"
      />
      <ChipRadioField
        form={form}
        name="experience"
        label="Years of experience"
        options={EXPERIENCE_OPTIONS}
      />
      {/* A company is always a contractor, so only people are asked this. */}
      {!isCompany && (
        <CardRadioField
          form={form}
          name="employment"
          label="How do you work now?"
          options={EMPLOYMENT_OPTIONS}
        />
      )}
      {!isCompany && employment === "employee" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            form={form}
            name="employerName"
            label="Current employer"
            placeholder="Company name"
            autoComplete="organization"
          />
          <TextField
            form={form}
            name="designation"
            label="Your job title"
            placeholder="Like Senior Technician"
            autoComplete="organization-title"
          />
        </div>
      )}
    </div>
  );
}

export function ProviderDocumentsStep({ form }: { form: RegisterForm }) {
  const isCompany = form.values.providerType === "company";

  return (
    <>
      <p className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-4 text-[15px] text-brand-900 ring-1 ring-brand-100">
        <ShieldCheck
          className="mt-0.5 size-5 shrink-0 text-brand-600"
          aria-hidden
        />
        Your documents are kept private. We only use them to check your
        account.
      </p>
      <div className="mt-7 space-y-7">
        {isCompany ? (
          <>
            <TextField
              form={form}
              name="brNumber"
              label="Business registration (BR) number"
              hint="You'll find it on your BR certificate."
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={30}
              inputClassName="tracking-wider uppercase"
            />
            <DocumentsField
              form={form}
              name="brFiles"
              label="Copy of your BR certificate"
              hint="A scan or a clear photo of every page."
            />
            <DocumentsField
              form={form}
              name="companyFiles"
              label="Company profile and proof"
              optional
              hint="Your company profile, CIDA registration or other certificates."
            />
          </>
        ) : (
          <>
            <TextField
              form={form}
              name="nicNumber"
              label="NIC number"
              hint="12 numbers (like 198512345678), or 9 numbers and a V (like 851234567V)."
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              maxLength={14}
              inputClassName="tracking-wider uppercase"
            />
            <DocumentsField
              form={form}
              name="nicFiles"
              label="Copy of your NIC"
              hint="Show both the front and the back. You can add two photos or one scan."
            />
            <DocumentsField
              form={form}
              name="qualificationFiles"
              label="Qualifications"
              optional
              hint="NVQ, diploma, licence or other certificates."
            />
          </>
        )}
        <DocumentsField
          form={form}
          name="experienceFiles"
          label="Proof of work experience"
          optional
          hint="Service letters, or letters from past customers."
        />
      </div>
    </>
  );
}
