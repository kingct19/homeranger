import type { Metadata } from "next";
import { ClubComparison, ClubPlan } from "@/components/ClubPlan";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { CouponBoard, OfferTicker } from "@/components/CouponBoard";
import { clubPlan, specialsFinePrint } from "@/content/specials";
import { canonicalUrl, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HVAC Specials and Coupons",
  description:
    "Current Home Ranger Services specials in Dallas–Fort Worth and Greater Austin: $69 AC tune-ups, $69 furnace safety checks, free diagnostics with repair, $500 off a new system, and a $99-a-year Club Membership.",
  path: "/specials",
});

export default function SpecialsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: clubPlan.name,
          serviceType: "HVAC maintenance membership",
          url: canonicalUrl("/specials#club"),
          areaServed: ["Dallas–Fort Worth, TX", "Greater Austin, TX"],
          provider: { "@type": "HVACBusiness", name: site.name },
          offers: {
            "@type": "Offer",
            price: "99",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "99",
              priceCurrency: "USD",
              unitCode: "ANN",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "ANN" },
            },
          },
        }}
      />
      <PageHero
        eyebrow="Ways to save"
        title="Current specials"
        description={`Save on tune-ups, repairs, and new systems. Mention the offer code when you call ${site.phoneDisplay} or book online.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Specials" },
        ]}
      />

      <OfferTicker />

      <section className="bg-cream" id="club">
        <div className="mx-auto max-w-[1200px] px-5 pt-16 lg:pt-20">
          <ClubPlan />
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <h2 className="font-display text-3xl text-navy md:text-4xl">Club Member vs. Non-member</h2>
          <div className="mt-6">
            <ClubComparison />
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker text-copper">Tap · Reveal · Book</p>
              <h2 className="font-display mt-3 text-4xl text-navy md:text-[44px]">Coupons for every season</h2>
              <p className="mt-3 max-w-2xl text-mute">
                Pick an offer, tap to reveal its code, and mention it when you book.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <CouponBoard />
          </div>

          <div className="mt-12 max-w-3xl text-sm leading-relaxed text-mute">
            <h2 className="font-bold text-ink">Offer details</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {specialsFinePrint.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to claim an offer?"
        body="Call or book online and mention the offer code. We confirm the price in writing before any work starts."
      />
    </>
  );
}
