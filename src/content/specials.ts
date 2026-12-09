// Current specials. Edit prices, terms, and the end date here; every page
// that shows an offer reads from this file.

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

export const clubPlan = {
  name: "Home Ranger Club Membership",
  price: "$99",
  period: "per year",
  renewal: "Renews automatically each year.",
  intro:
    "Two full tune-ups a year, faster service when something breaks, and savings that keep paying off, down to the day you replace the system.",
  visits: [
    { points: "18-point", title: "Furnace tune-up", season: "Fall" },
    { points: "26-point", title: "A/C tune-up", season: "Spring" },
  ],
  perks: [
    {
      title: "Priority service",
      body: "Members move to the front of the schedule when the board is full.",
    },
    {
      title: "Guaranteed 2-hour arrival window",
      body: "You get a two-hour window, not an all-day wait.",
    },
    {
      title: "10% off repairs",
      body: "Also 10% off air quality products and Wi-Fi thermostats.",
    },
    {
      title: "Extended repair warranty",
      body: "Repairs stay covered for as long as you stay a member.",
    },
    {
      title: "Plan moves with you",
      body: "Sell the house and take your membership to the next one.",
    },
  ],
  credit: {
    title: "Your fees come back when you replace",
    body: "Every annual fee you have paid goes toward a new system.",
    tiers: [
      { amount: "100%", label: "toward a full system replacement" },
      { amount: "50%", label: "toward a partial replacement" },
    ],
  },
};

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
  "Offers and prices may change or end without notice. The offer shown when you book is the one we honor.",
  "One offer per household per visit. Offers cannot be combined with each other or with other discounts.",
  "Mention the offer code when you call or book. Offers apply to residential service in Dallas–Fort Worth and Greater Austin.",
  "Tune-up and safety-check prices are per system. Parts, refrigerant, and repairs found during a visit are quoted separately and need your approval.",
  "Club Membership is $99 per year and renews automatically. The extended repair warranty lasts while your membership is active and excludes compressors, heat exchangers, coils, and refrigerant leaks. Annual fees paid apply toward a new system: 100% for a full replacement, 50% for a partial replacement. Membership transfers with you if you move.",
  "Hero Plan enrollment requires proof of service or employment. Plan terms are confirmed in writing when you join.",
];
