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
  name: "Club Membership",
  price: "$99",
  period: "per year, per home",
  renewal: "Auto-renews yearly until canceled.",
  perks: [
    {
      title: "Two tune-ups a year",
      body: "One 18-point furnace/heater tune-up and one 26-point A/C tune-up per year.",
    },
    { title: "Priority service", body: "Members go to the front of the schedule." },
    {
      title: "Two-hour arrival window",
      body: "Guaranteed arrival within a two-hour service window.",
    },
    {
      title: "10% off",
      body: "Repairs, indoor air quality products, and Wi-Fi thermostats.",
    },
    {
      title: "Extended repair warranty",
      body: "For as long as you stay a member. Excludes compressors, heat exchangers, coils, and refrigerant leaks.",
    },
    {
      title: "Fees toward a new system",
      body: "100% of annual fees toward a full system replacement; 50% toward a partial replacement.",
    },
    {
      title: "Transfers with you",
      body: "If you move within our service area.",
    },
  ],
  comparison: [
    { feature: "18-point furnace/heater tune-up, once a year", member: "Included", nonMember: false },
    { feature: "26-point A/C tune-up, once a year", member: "Included", nonMember: false },
    { feature: "Priority service", member: true, nonMember: false },
    { feature: "Guaranteed arrival within a two-hour service window", member: true, nonMember: false },
    { feature: "Repairs, indoor air quality products, and Wi-Fi thermostats", member: "10% off", nonMember: false },
    { feature: "Extended repair warranty while you are a member", member: true, nonMember: false },
    { feature: "Annual fees toward a full system replacement", member: "100%", nonMember: false },
    { feature: "Annual fees toward a partial replacement", member: "50%", nonMember: false },
    { feature: "Transfers if you move within our service area", member: true, nonMember: false },
  ] as { feature: string; member: string | boolean; nonMember: string | boolean }[],
};

export const specialsFinePrint = [
  "Offers and prices may change or end without notice. The offer shown when you book is the one we honor.",
  "One offer per household per visit. Offers cannot be combined with each other or with other discounts.",
  "Mention the offer code when you call or book. Offers apply to residential service in Dallas–Fort Worth and Greater Austin.",
  "Tune-up and safety-check prices are per system. Parts, refrigerant, and repairs found during a visit are quoted separately and need your approval.",
  "Club Membership is $99 per year per home and auto-renews yearly until canceled. The extended repair warranty lasts as long as you stay a member and excludes compressors, heat exchangers, coils, and refrigerant leaks. Membership transfers if you move within our service area.",
];
