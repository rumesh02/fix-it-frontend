import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import type { SignUpInput } from "@/services/auth";
import type { UserRole } from "@/types/auth";

/* ------------------------------------------------------------------ */
/* Steps                                                              */
/* ------------------------------------------------------------------ */

export type Step =
  | "role"
  | "customerDetails"
  | "customerLocation"
  | "providerDetails"
  | "providerLocation"
  | "providerWork"
  | "providerDocuments";

export const STEPS: Record<UserRole, Step[]> = {
  customer: ["role", "customerDetails", "customerLocation"],
  provider: [
    "role",
    "providerDetails",
    "providerLocation",
    "providerWork",
    "providerDocuments",
  ],
};

/* ------------------------------------------------------------------ */
/* Values                                                             */
/* ------------------------------------------------------------------ */

/* The values are sent in English; the screens show m.register.titles[value] and m.register.experience[value]. */
export type TitleOption = keyof Messages["register"]["titles"];
export const OTHER_TITLE: TitleOption = "Other";
export const TITLE_OPTIONS: TitleOption[] = ["Mr.", "Mrs.", "Dr.", "Prof.", OTHER_TITLE];

export type ExperienceOption = keyof Messages["register"]["experience"];
export const EXPERIENCE_OPTIONS: ExperienceOption[] = [
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "Over 10 years",
];

export type PhotoUpload = {
  file: File;
  /** Object URL for the on-screen preview. Revoke it when the photo is replaced. */
  previewUrl: string;
};

/**
 * Everything the wizard can ask, for both roles. Answers stay here when
 * someone switches role or type, but only the relevant ones are checked
 * and sent.
 */
export type Values = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;

  // Customers
  title: string;
  customTitle: string;
  province: string;
  district: string;
  landmark: string;
  hasOtherContact: boolean;
  otherContactName: string;
  otherContactPhone: string;

  // Professionals
  providerType: "person" | "company";
  photo: PhotoUpload | null;
  companyName: string;
  permanentAddress: string;
  sameAddress: boolean;
  currentAddress: string;
  coverage: string[];
  workFields: string[];
  otherWork: string;
  experience: string;
  employment: "" | "employee" | "contractor";
  employerName: string;
  designation: string;
  nicNumber: string;
  nicFiles: File[];
  brNumber: string;
  brFiles: File[];
  qualificationFiles: File[];
  companyFiles: File[];
  experienceFiles: File[];
};

export type FieldName = keyof Values;
export type Errors = Partial<Record<FieldName, string>>;

/** Names of the fields that hold a given type of value. */
export type FieldsOf<T> = {
  [K in FieldName]: Values[K] extends T ? K : never;
}[FieldName];

export const EMPTY_VALUES: Values = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  password: "",
  title: "",
  customTitle: "",
  province: "",
  district: "",
  landmark: "",
  hasOtherContact: false,
  otherContactName: "",
  otherContactPhone: "",
  providerType: "person",
  photo: null,
  companyName: "",
  permanentAddress: "",
  sameAddress: false,
  currentAddress: "",
  coverage: [],
  workFields: [],
  otherWork: "",
  experience: "",
  employment: "",
  employerName: "",
  designation: "",
  nicNumber: "",
  nicFiles: [],
  brNumber: "",
  brFiles: [],
  qualificationFiles: [],
  companyFiles: [],
  experienceFiles: [],
};

/** What each step needs to show and change the answers. */
export type RegisterForm = {
  values: Values;
  errors: Errors;
  /** Changes some answers and clears their errors. */
  update: (changes: Partial<Values>) => void;
  setError: (name: FieldName, message: string) => void;
  fieldId: (name: FieldName) => string;
};

/* ------------------------------------------------------------------ */
/* Validation                                                         */
/* ------------------------------------------------------------------ */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Sri Lankan mobile numbers: 07X XXX XXXX, or +947X XXX XXXX. */
const MOBILE_PATTERN = /^(?:\+94|0)7\d{8}$/;
/** Any Sri Lankan number, including landlines such as 011 234 5678. */
const PHONE_PATTERN = /^(?:\+94|0)[1-9]\d{8}$/;
/** Old NIC: 9 digits and V or X. New NIC: 12 digits. */
const NIC_PATTERN = /^(?:\d{9}[VX]|\d{12})$/;
export const PASSWORD_MIN = 8;

const normalisePhone = (phone: string) => phone.replace(/[\s-]/g, "");
const normaliseNic = (nic: string) => nic.replace(/\s/g, "").toUpperCase();

type ErrorTexts = Messages["register"]["errors"];

function checkAccount(
  values: Values,
  errors: Errors,
  allowLandline: boolean,
  e: ErrorTexts,
) {
  const phone = normalisePhone(values.phone);
  if (!phone) errors.phone = allowLandline ? e.phoneRequired : e.mobileRequired;
  else if (!(allowLandline ? PHONE_PATTERN : MOBILE_PATTERN).test(phone))
    errors.phone = allowLandline ? e.phoneInvalid : e.mobileInvalid;

  const email = values.email.trim();
  if (!email) errors.email = e.emailRequired;
  else if (!EMAIL_PATTERN.test(email)) errors.email = e.emailInvalid;

  if (values.password.length < PASSWORD_MIN)
    errors.password = fmt(e.passwordShort, { min: PASSWORD_MIN });
}

function checkName(values: Values, errors: Errors, e: ErrorTexts) {
  if (!values.firstName.trim()) errors.firstName = e.firstName;
  if (!values.lastName.trim()) errors.lastName = e.lastName;
}

/** Errors for one step, in on-screen order (the first one gets focus), in the page's language. */
export function validateStep(step: Step, values: Values, m: Messages): Errors {
  const errors: Errors = {};
  const e = m.register.errors;
  const isCompany = values.providerType === "company";

  switch (step) {
    case "role":
      break;

    case "customerDetails":
      if (!values.title) errors.title = e.title;
      else if (values.title === OTHER_TITLE && !values.customTitle.trim())
        errors.customTitle = e.customTitle;
      checkName(values, errors, e);
      checkAccount(values, errors, false, e);
      break;

    case "customerLocation":
      if (!values.province) errors.province = e.province;
      if (!values.district)
        errors.district = values.province ? e.district : e.provinceFirst;
      if (values.hasOtherContact) {
        if (!values.otherContactName.trim()) errors.otherContactName = e.otherName;
        if (!PHONE_PATTERN.test(normalisePhone(values.otherContactPhone)))
          errors.otherContactPhone = e.otherPhone;
      }
      break;

    case "providerDetails":
      if (!values.photo) errors.photo = isCompany ? e.logo : e.photo;
      if (!isCompany) checkName(values, errors, e);
      else if (!values.companyName.trim()) errors.companyName = e.companyName;
      checkAccount(values, errors, isCompany, e);
      break;

    case "providerLocation":
      if (!values.permanentAddress.trim())
        errors.permanentAddress = isCompany ? e.companyAddress : e.address;
      if (!values.sameAddress && !values.currentAddress.trim())
        errors.currentAddress = isCompany ? e.companyNow : e.liveNow;
      if (values.coverage.length === 0) errors.coverage = e.coverage;
      break;

    case "providerWork":
      if (values.workFields.length === 0) errors.workFields = e.workFields;
      if (!values.experience) errors.experience = e.experience;
      if (!isCompany) {
        if (!values.employment) errors.employment = e.employment;
        if (values.employment === "employee") {
          if (!values.employerName.trim()) errors.employerName = e.employer;
          if (!values.designation.trim()) errors.designation = e.designation;
        }
      }
      break;

    case "providerDocuments":
      if (isCompany) {
        if (!values.brNumber.trim()) errors.brNumber = e.brNumber;
        if (values.brFiles.length === 0) errors.brFiles = e.brFiles;
      } else {
        const nic = normaliseNic(values.nicNumber);
        if (!nic) errors.nicNumber = e.nicNumber;
        else if (!NIC_PATTERN.test(nic)) errors.nicNumber = e.nicInvalid;
        if (values.nicFiles.length === 0) errors.nicFiles = e.nicFiles;
      }
      break;
  }

  return errors;
}

/* ------------------------------------------------------------------ */
/* Sending                                                            */
/* ------------------------------------------------------------------ */

/** Turns checked answers into what the API needs, leaving out the rest. */
export function toSignUpInput(role: UserRole, values: Values): SignUpInput {
  const account = {
    phone: normalisePhone(values.phone),
    email: values.email.trim(),
    password: values.password,
  };
  const name = {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
  };

  if (role === "customer") {
    return {
      ...account,
      ...name,
      role,
      title:
        values.title === OTHER_TITLE ? values.customTitle.trim() : values.title,
      province: values.province,
      district: values.district,
      landmark: values.landmark.trim() || undefined,
      otherContact: values.hasOtherContact
        ? {
            name: values.otherContactName.trim(),
            phone: normalisePhone(values.otherContactPhone),
          }
        : undefined,
    };
  }

  if (!values.photo) throw new Error("A photo or logo is required.");
  const permanentAddress = values.permanentAddress.trim();
  const provider = {
    ...account,
    role,
    photo: values.photo.file,
    permanentAddress,
    currentAddress: values.sameAddress
      ? permanentAddress
      : values.currentAddress.trim(),
    coverage: values.coverage,
    workFields: values.workFields,
    otherWork: values.otherWork.trim() || undefined,
    experience: values.experience,
    experienceFiles: values.experienceFiles,
  };

  if (values.providerType === "company") {
    return {
      ...provider,
      providerType: "company",
      companyName: values.companyName.trim(),
      brNumber: values.brNumber.trim().toUpperCase(),
      brFiles: values.brFiles,
      companyFiles: values.companyFiles,
    };
  }

  return {
    ...provider,
    ...name,
    providerType: "person",
    employment:
      values.employment === "employee"
        ? {
            status: "employee",
            employerName: values.employerName.trim(),
            designation: values.designation.trim(),
          }
        : { status: "contractor" },
    nicNumber: normaliseNic(values.nicNumber),
    nicFiles: values.nicFiles,
    qualificationFiles: values.qualificationFiles,
  };
}
