/** Sri Lanka's 9 provinces and the 25 districts inside them. */
export const SRI_LANKA_PROVINCES = [
  { name: "Western", districts: ["Colombo", "Gampaha", "Kalutara"] },
  { name: "Central", districts: ["Kandy", "Matale", "Nuwara Eliya"] },
  { name: "Southern", districts: ["Galle", "Hambantota", "Matara"] },
  {
    name: "Northern",
    districts: ["Jaffna", "Kilinochchi", "Mannar", "Mullaitivu", "Vavuniya"],
  },
  { name: "Eastern", districts: ["Ampara", "Batticaloa", "Trincomalee"] },
  { name: "North Western", districts: ["Kurunegala", "Puttalam"] },
  { name: "North Central", districts: ["Anuradhapura", "Polonnaruwa"] },
  { name: "Uva", districts: ["Badulla", "Monaragala"] },
  { name: "Sabaragamuwa", districts: ["Kegalle", "Ratnapura"] },
];

export const ALL_DISTRICTS = SRI_LANKA_PROVINCES.flatMap(
  (province) => province.districts,
);

export const districtsIn = (provinceName: string) =>
  SRI_LANKA_PROVINCES.find((province) => province.name === provinceName)
    ?.districts ?? [];
