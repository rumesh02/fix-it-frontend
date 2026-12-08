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

export type WorkField = { slug: string; name: string; icon: LucideIcon };

/**
 * Fields of work a professional can sign up for. This list is wider than
 * SERVICE_CATEGORIES (the services shown to customers); where the two
 * overlap they share a slug, so jobs can be matched to professionals.
 */
export const WORK_FIELDS: WorkField[] = [
  { slug: "construction", name: "Civil & construction works", icon: BrickWall },
  { slug: "electrical", name: "Electrical works", icon: Zap },
  { slug: "plumbing", name: "Plumbing & sanitary works", icon: Droplets },
  {
    slug: "air-conditioning",
    name: "HVAC & refrigeration works",
    icon: AirVent,
  },
  { slug: "carpentry", name: "Carpentry & wood works", icon: Hammer },
  { slug: "painting", name: "Painting & finishing works", icon: PaintRoller },
  {
    slug: "cleaning",
    name: "Cleaning & janitorial services",
    icon: BrushCleaning,
  },
  { slug: "landscaping", name: "Landscaping & gardening works", icon: Trees },
  { slug: "security", name: "Security & surveillance systems", icon: Cctv },
  {
    slug: "metal-fabrication",
    name: "Aluminium, steel & fabrication",
    icon: Anvil,
  },
  { slug: "it-networking", name: "IT & networking", icon: Network },
  {
    slug: "property-management",
    name: "Building & property management",
    icon: Building2,
  },
  { slug: "interior-design", name: "Interior design & fit-out", icon: Sofa },
  {
    slug: "consultancy",
    name: "Professional & consultancy services",
    icon: BriefcaseBusiness,
  },
];
