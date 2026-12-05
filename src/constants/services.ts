import type { ServiceCategory } from "@/types/service";

/**
 * Service categories, in display order. The first four also appear in the
 * footer's "Popular services" list.
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "plumbing",
    name: "Plumbing",
    description: "Leaks, pipes, taps, tanks and everything water.",
    image: "/images/service-plumbing.jpeg",
    jobs: ["Leaking taps", "Pipe repairs", "Water tanks", "Bathroom fittings"],
    keywords: ["plumber", "leak", "drain", "toilet", "pump", "water"],
  },
  {
    slug: "electrical",
    name: "Electrical",
    description: "Wiring, sockets, lighting and safe, reliable power.",
    image: "/images/service-electrical.jpeg",
    jobs: ["Wiring", "Sockets & switches", "Lighting", "Breaker faults"],
    keywords: ["electrician", "power", "fan", "light", "solar", "generator"],
  },
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    description: "Installation, servicing and repairs to keep you cool.",
    image: "/images/service-airconditioning.jpg",
    jobs: ["AC service", "Installation", "Gas refill", "Repairs"],
    keywords: ["ac", "a/c", "aircon", "cooling", "hvac"],
  },
  {
    slug: "painting",
    name: "Painting",
    description: "A fresh finish for walls, ceilings and exteriors.",
    image: "/images/service-painting.jpg",
    jobs: ["Interior walls", "Exteriors", "Waterproofing", "Wood polish"],
    keywords: ["painter", "paint", "colour", "color", "damp"],
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    description: "Doors, cabinets, shelving and furniture built to last.",
    image: "/images/service-carpentry.jpg",
    jobs: [
      "Doors & windows",
      "Kitchen cabinets",
      "Furniture repair",
      "Shelving",
    ],
    keywords: ["carpenter", "wood", "wardrobe", "pantry", "termite"],
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    description: "Deep cleans for homes, offices and move-ins.",
    image: "/images/service-cleaning.jpg",
    jobs: ["Deep cleaning", "Move-in / move-out", "Offices", "Sofas & carpets"],
    keywords: ["cleaner", "clean", "housekeeping", "sanitise", "sanitize"],
  },
  {
    slug: "construction",
    name: "Construction & Masonry",
    description: "Extensions, walls, tiling and renovation work.",
    image: "/images/service-masonry.jpeg",
    jobs: ["Tiling", "Wall repairs", "Extensions", "Renovations"],
    keywords: [
      "mason",
      "builder",
      "tiles",
      "cement",
      "plaster",
      "concrete",
      "roof",
    ],
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    description: "Fridges, washing machines and other home appliances.",
    image: "/images/service-appliance.jpeg",
    jobs: ["Fridges", "Washing machines", "Microwaves", "Water heaters"],
    keywords: ["technician", "refrigerator", "oven", "tv", "geyser"],
  },
];
