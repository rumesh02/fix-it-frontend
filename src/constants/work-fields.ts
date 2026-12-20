import {
  AirVent,
  Anvil,
  BrickWall,
  BriefcaseBusiness,
  BrushCleaning,
  Building2,
  Cctv,
  Droplets,
  Hammer,
  Network,
  PaintRoller,
  Sofa,
  Trees,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { Messages } from "@/i18n/messages";

export type WorkFieldSlug = keyof Messages["workFields"];
/** The names are in the dictionaries: m.workFields[slug]. */
export type WorkField = { slug: WorkFieldSlug; icon: LucideIcon };

/**
 * Fields of work a professional can sign up for. This list is wider than
 * SERVICE_CATEGORIES (the services shown to customers); where the two
 * overlap they share a slug, so jobs can be matched to professionals.
 */
export const WORK_FIELDS: WorkField[] = [
  { slug: "construction", icon: BrickWall },
  { slug: "electrical", icon: Zap },
  { slug: "plumbing", icon: Droplets },
  { slug: "air-conditioning", icon: AirVent },
  { slug: "carpentry", icon: Hammer },
  { slug: "painting", icon: PaintRoller },
  { slug: "cleaning", icon: BrushCleaning },
  { slug: "landscaping", icon: Trees },
  { slug: "security", icon: Cctv },
  { slug: "metal-fabrication", icon: Anvil },
  { slug: "it-networking", icon: Network },
  { slug: "property-management", icon: Building2 },
  { slug: "interior-design", icon: Sofa },
  { slug: "consultancy", icon: BriefcaseBusiness },
];
