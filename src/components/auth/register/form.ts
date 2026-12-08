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

export const STEP_LABELS: Record<Step, string> = {
  role: "Account type",
  customerDetails: "Your details",
  customerLocation: "Your location",
  providerDetails: "Your details",
  providerLocation: "Where you work",
  providerWork: "Your work",
  providerDocuments: "Documents",
};

/* ------------------------------------------------------------------ */
/* Values                                                             */
/* ------------------------------------------------------------------ */

export const OTHER_TITLE = "Other";
export const TITLE_OPTIONS = ["Mr.", "Mrs.", "Dr.", "Prof.", OTHER_TITLE];

export const EXPERIENCE_OPTIONS = [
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

function checkAccount(values: Values, errors: Errors, allowLandline: boolean) {
  const phone = normalisePhone(values.phone);
  const label = allowLandline ? "phone number" : "mobile number";
  if (!phone) errors.phone = `Please enter your ${label}.`;
  else if (!(allowLandline ? PHONE_PATTERN : MOBILE_PATTERN).test(phone))
    errors.phone = `Please check your ${label}, like ${allowLandline ? "011 234 5678" : "077 123 4567"}.`;

  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email))
    errors.email = "Please check your email, like name@example.com.";

  if (values.password.length < PASSWORD_MIN)
    errors.password = `Your password needs at least ${PASSWORD_MIN} characters.`;
}

function checkName(values: Values, errors: Errors) {
  if (!values.firstName.trim())
    errors.firstName = "Please enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Please enter your last name.";
}

/** Errors for one step, in on-screen order (the first one gets focus). */
export function validateStep(step: Step, values: Values): Errors {
  const errors: Errors = {};
  const isCompany = values.providerType === "company";

  switch (step) {
    case "role":
      break;

    case "customerDetails":
      if (!values.title) errors.title = "Please choose your title.";
      else if (values.title === OTHER_TITLE && !values.customTitle.trim())
        errors.customTitle = "Please enter your title.";
      checkName(values, errors);
      checkAccount(values, errors, false);
      break;

    case "customerLocation":
      if (!values.province) errors.province = "Please choose your province.";
      if (!values.district)
        errors.district = values.province
          ? "Please choose your district."
          : "Choose your province first, then your district.";
      if (values.hasOtherContact) {
        if (!values.otherContactName.trim())
          errors.otherContactName = "Please enter their name.";
        if (!PHONE_PATTERN.test(normalisePhone(values.otherContactPhone)))
          errors.otherContactPhone =
            "Please enter their number, like 077 123 4567.";
      }
      break;

    case "providerDetails":
      if (!values.photo)
        errors.photo = isCompany
          ? "Please add your company logo."
          : "Please add a photo of yourself.";
      if (!isCompany) checkName(values, errors);
      else if (!values.companyName.trim())
        errors.companyName = "Please enter your company name.";
      checkAccount(values, errors, isCompany);
      break;

    case "providerLocation":
      if (!values.permanentAddress.trim())
        errors.permanentAddress = isCompany
          ? "Please enter your company's permanent address."
          : "Please enter your permanent address.";
      if (!values.sameAddress && !values.currentAddress.trim())
        errors.currentAddress = isCompany
          ? "Please enter where your company is now."
          : "Please enter where you live now.";
      if (values.coverage.length === 0)
        errors.coverage = "Please choose at least one district.";
      break;

    case "providerWork":
      if (values.workFields.length === 0)
        errors.workFields = "Please choose at least one type of work.";
      if (!values.experience)
        errors.experience = "Please choose your years of experience.";
      if (!isCompany) {
        if (!values.employment)
          errors.employment = "Please choose how you work now.";
        if (values.employment === "employee") {
          if (!values.employerName.trim())
            errors.employerName = "Please enter your employer's name.";
          if (!values.designation.trim())
            errors.designation = "Please enter your job title.";
        }
      }
      break;

    case "providerDocuments":
      if (isCompany) {
        if (!values.brNumber.trim())
          errors.brNumber = "Please enter your BR number.";
        if (values.brFiles.length === 0)
          errors.brFiles = "Please add a copy of your BR certificate.";
      } else {
        const nic = normaliseNic(values.nicNumber);
        if (!nic) errors.nicNumber = "Please enter your NIC number.";
        else if (!NIC_PATTERN.test(nic))
          errors.nicNumber =
            "Please check your NIC number. It has 12 numbers, or 9 numbers and a V or X.";
        if (values.nicFiles.length === 0)
          errors.nicFiles = "Please add a copy of your NIC.";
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
