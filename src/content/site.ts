/**
 * Launch settings. Fill phone, license, email, and url before the site goes live.
 * phoneTel is E.164 (+1 and digits), used for tel: links.
 * phoneSchema is the hyphenated E.164 form used in JSON-LD telephone fields.
 * Leave the phone fields blank to hide the number.
 */
export const site = {
  name: "Home Ranger Services",
  tagline: "Your Home. Ranger Protected.™",
  url: "https://homerangerservices.com",
  email: "service@homerangerservices.com",
  phoneTel: "+15128664585",
  phoneDisplay: "(512) 866-4585",
  phoneSchema: "+1-512-866-4585",
  bookingUrl:
    "https://book.housecallpro.com/book/Home-Ranger-Services/d658c4f56ca1480b88f57e41de32b52d?v2=true",
  hours: "8 a.m.–7 p.m.",
  license: "TACLB00157809E",
  description:
    "Home Ranger Services repairs, maintains, and replaces heating and cooling systems for homes and small businesses in Dallas–Fort Worth and Greater Austin.",
} as const;

export const regions = {
  dallas: {
    id: "dallas" as const,
    name: "Dallas–Fort Worth",
    short: "DFW",
    summary:
      "Hot attics, long cooling seasons, and cold snaps that show up after the furnace has sat idle all summer. North Texas homes need repairs that respect both.",
  },
  austin: {
    id: "austin" as const,
    name: "Greater Austin",
    short: "Austin",
    summary:
      "A longer cooling season, older central homes without ductwork, and a lot of newer all-electric houses. Cedar season makes indoor air part of the comfort problem.",
  },
};
