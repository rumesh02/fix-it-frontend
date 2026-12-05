import {
  AirVent,
  BrickWall,
  Droplets,
  Hammer,
  PaintRoller,
  Sparkles,
  WashingMachine,
  Zap,
} from "lucide-react";
import type { ServiceCategory } from "@/types/service";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "electrical",
    name: "Electrical",
    description: "Wiring, sockets, lighting and safe, reliable power.",
    icon: Zap,
  },
  {
    slug: "plumbing",
    name: "Plumbing",
    description: "Leaks, pipes, taps, tanks and everything water.",
    icon: Droplets,
  },
  {
    slug: "painting",
    name: "Painting",
    description: "A fresh finish for walls, ceilings and exteriors.",
    icon: PaintRoller,
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    description: "Doors, cabinets, shelving and furniture built to last.",
    icon: Hammer,
  },
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    description: "Installation, servicing and repairs to keep you cool.",
    icon: AirVent,
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    description: "Deep cleans for homes, offices and move-ins.",
    icon: Sparkles,
  },
  {
    slug: "construction",
    name: "Construction & Masonry",
    description: "Extensions, walls, tiling and renovation work.",
    icon: BrickWall,
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    description: "Fridges, washing machines and other home appliances.",
    icon: WashingMachine,
  },
];
