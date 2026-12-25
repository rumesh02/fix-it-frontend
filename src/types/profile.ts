/** Shapes the FixIT API sends for profiles, portfolios and verification. */
import type { Rating } from "@/types/review";

export type VerificationStatus =
  "not_submitted" | "pending" | "verified" | "rejected" | "needs_more_info";

export type WorkType = "full_time" | "part_time";

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

/** Times are "HH:mm" (the API may add seconds). */
export type WorkingHours = { day: Weekday; start: string; end: string };

/** Dates are "YYYY-MM-DD". */
export type TimeOff = {
  startsOn: string;
  endsOn: string;
  reason?: string | null;
};

export type CustomerProfile = {
  id: number;
  name: string;
  email: string;
  phone: string;
  title: string;
  firstName: string;
  lastName: string;
  province: string;
  district: string;
  landmark: string | null;
  businessName: string | null;
  otherContact: { name: string; phone: string } | null;
  photoUrl: string | null;
  memberSince: string;
};

export type CustomerProfileInput = {
  title: string;
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  district: string;
  landmark?: string;
  businessName?: string;
  otherContact: { name: string; phone: string } | null;
};

export type DocumentType =
  "nic" | "qualification" | "br" | "company_profile" | "experience";

export type WorkerDocument = {
  id: number;
  type: DocumentType;
  filename: string | null;
  contentType: string | null;
  sizeBytes: number;
  uploadedAt: string;
};

/** Fields shared by a worker's own profile and the public one. */
type WorkerProfileFields = {
  id: number;
  providerType: "person" | "company";
  name: string;
  photoUrl: string | null;
  primaryCategory: string | null;
  workFields: string[];
  otherWork: string | null;
  experience: string | null;
  description: string | null;
  baseDistrict: string | null;
  baseCity: string | null;
  coverage: string[];
  travelAvailable: boolean;
  workType: WorkType | null;
  workingHours: WorkingHours[];
  memberSince: string;
};

export type WorkerProfile = WorkerProfileFields & {
  timeOff: TimeOff[];
  email: string;
  phone: string;
  firstName: string | null;
  lastName: string | null;
  companyName: string | null;
  verificationStatus: VerificationStatus;
  verificationNote: string | null;
  verificationUpdatedAt: string | null;
  profileComplete: boolean;
  documents: WorkerDocument[];
  portfolioCount: number;
};

export type WorkerProfileInput = {
  primaryCategory: string;
  skills: string[];
  otherWork?: string;
  experience: string;
  description: string;
  baseDistrict: string;
  baseCity: string;
  coverage: string[];
  travelAvailable: boolean;
  workType: WorkType;
  workingHours: WorkingHours[];
  timeOff: TimeOff[];
};

export type PortfolioItem = {
  id: number;
  title: string;
  description: string | null;
  category: string | null;
  completedOn: string | null;
  images: { id: number; url: string }[];
  createdAt: string;
};

export type PortfolioDetails = {
  title: string;
  description?: string;
  category?: string;
  completedOn?: string;
};

export type PublicWorker = WorkerProfileFields & {
  /** When they are away; why is their own business, and the API doesn't say. */
  timeOff: Omit<TimeOff, "reason">[];
  verified: true;
  portfolio: PortfolioItem[];
  rating: Rating;
};

export type Page<T> = {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
};

export type AdminWorkerSummary = {
  id: number;
  name: string;
  email: string;
  providerType: "person" | "company";
  verificationStatus: VerificationStatus;
  statusSince: string;
  documentCount: number;
  profileComplete: boolean;
  registeredAt: string;
};

export type AdminWorkerDetail = {
  id: number;
  providerType: "person" | "company";
  name: string;
  email: string;
  phone: string;
  active: boolean;
  photoUrl: string | null;
  firstName: string | null;
  lastName: string | null;
  nicNumber: string | null;
  employmentStatus: string | null;
  employerName: string | null;
  designation: string | null;
  companyName: string | null;
  brNumber: string | null;
  permanentAddress: string;
  currentAddress: string;
  coverage: string[];
  workFields: string[];
  otherWork: string | null;
  experience: string;
  verificationStatus: VerificationStatus;
  verificationNote: string | null;
  verificationUpdatedAt: string | null;
  profileComplete: boolean;
  documents: WorkerDocument[];
  history: {
    id: number;
    fromStatus: VerificationStatus;
    toStatus: VerificationStatus;
    note: string | null;
    adminName: string;
    decidedAt: string;
  }[];
  registeredAt: string;
};

export type VerificationDecision = "verified" | "rejected" | "needs_more_info";
