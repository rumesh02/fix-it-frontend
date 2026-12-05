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
  },
  {
    slug: "electrical",
    name: "Electrical",
    description: "Wiring, sockets, lighting and safe, reliable power.",
    image: "/images/service-electrical.jpeg",
  },
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    description: "Installation, servicing and repairs to keep you cool.",
    image: "/images/service-airconditioning.jpg",
  },
  {
    slug: "painting",
    name: "Painting",
    description: "A fresh finish for walls, ceilings and exteriors.",
    image: "/images/service-painting.jpg",
  },
  {
    slug: "carpentry",
    name: "Carpentry",
    description: "Doors, cabinets, shelving and furniture built to last.",
    image: "/images/service-carpentry.jpg",
  },
  {
    slug: "cleaning",
    name: "Cleaning",
    description: "Deep cleans for homes, offices and move-ins.",
    image: "/images/service-cleaning.jpg",
  },
  {
    slug: "construction",
    name: "Construction & Masonry",
    description: "Extensions, walls, tiling and renovation work.",
    image: "/images/service-masonry.jpeg",
  },
  {
    slug: "appliance-repair",
    name: "Appliance Repair",
    description: "Fridges, washing machines and other home appliances.",
    image: "/images/service-appliance.jpeg",
  },
];
