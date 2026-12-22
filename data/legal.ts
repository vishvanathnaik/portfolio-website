/**
 * Impressum details (§ 5 DDG). A full postal address where you can be reached
 * is legally required in Germany before the newsletter or analytics go live.
 * Fill these in before merging to production.
 */
export const legal = {
  name: "Vishvanath Naik",
  street: "Barnimstraße 38",
  city: "10249 Berlin",
  country: "Germany",
  email: "naik.vishvanath.17@gmail.com",
  phone: "",
  updated: "22 December 2026",
};

export const legalComplete = Boolean(legal.street && legal.city);
