// Current specials. Edit prices, terms, and the end date here; every page
// that shows an offer reads from this file.

/** Shown on every offer. Change both lines together when the promotion window changes. */
export const specialsValidThrough = "January 31, 2027";
/** The same end date as a timestamp (Central time), used for the live countdown. */
export const specialsEndsAt = "2027-01-31T23:59:59-06:00";

export type SpecialCategory = "cooling" | "heating" | "repair" | "thanks";

export const specialCategories: { id: SpecialCategory | "all"; label: string }[] = [
  { id: "all", label: "All offers" },
  { id: "cooling", label: "Cooling" },
  { id: "heating", label: "Heating" },
  { id: "repair", label: "Repair & replace" },
  { id: "thanks", label: "Thank-you discounts" },
];

export type Special = {
  /** The big number or word on the card, e.g. "$69". */
  headline: string;
  title: string;
  body: string;
  /** Short code the customer mentions when booking, so we can track which offer brought them in. */
  code: string;
  category: SpecialCategory;
};

export const specials: Special[] = [
  {
    headline: "$69",
    title: "AC tune-up",
    body: "Clean, test, and check the cooling system before it has to carry a Texas summer.",
    code: "COOLTRAIL69",
    category: "cooling",
  },
  {
    headline: "$69",
    title: "Furnace safety check",
    body: "Burners, flame sensor, venting, and a carbon monoxide check before the first cold night.",
    code: "CAMPFIRE69",
    category: "heating",
  },
  {
    headline: "Free",
    title: "Diagnostic with repair",
    body: "Approve the repair or refrigerant we quote and the diagnostic fee comes off the bill.",
    code: "SCOUTSFREE",
    category: "repair",
  },
  {
    headline: "$500 off",
    title: "New system replacement",
    body: "Off a full system replacement. Options and the price in writing before any work starts.",
    code: "NEWFRONTIER500",
    category: "repair",
  },
  {
    headline: "10% off",
    title: "Refrigerant for military & veterans",
    body: "A thank-you to active-duty service members and veterans. Ask when you book.",
    code: "SALUTE10",
    category: "thanks",
  },
  {
    headline: "10% off",
    title: "Refrigerant for teachers",
    body: "For classroom teachers and school staff. Ask when you book.",
    code: "HALLPASS10",
    category: "thanks",
  },
];

export const heroPlan = {
  name: "Home Ranger Hero Plan",
  audience: "Free for veterans, active military, police, and firefighters",
  intro: "A thank-you for serving the country and the communities we work in.",
  perks: [
    {
      title: "Free system tune-ups",
      body: "Every system in the house, up to two visits a year.",
    },
    {
      title: "No diagnostic fee on breakdowns",
      body: "You never pay to find out what failed.",
    },
    {
      title: "25% off parts and refrigerant",
      body: "On any repair we quote and you approve.",
    },
    {
      title: "48-hour priority service",
      body: "You move to the front of the schedule. We will be at the house within 48 hours of your request.",
    },
  ],
};

export const specialsFinePrint = [
  `Offers valid through ${specialsValidThrough}.`,
  "One offer per household per visit. Offers cannot be combined with each other or with other discounts.",
  "Mention the offer code when you call or book. Offers apply to residential service in Dallas–Fort Worth and Greater Austin.",
  "Tune-up and safety-check prices are per system. Parts, refrigerant, and repairs found during a visit are quoted separately and need your approval.",
  "Hero Plan enrollment requires proof of service or employment. Plan terms are confirmed in writing when you join.",
];
