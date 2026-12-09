import type { Metadata } from "next";
import { ClubPlan } from "@/components/ClubPlan";
import { CtaBand } from "@/components/CtaBand";
import { CtaActions } from "@/components/CtaActions";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { site } from "@/content/site";
import { CouponBoard, OfferTicker } from "@/components/CouponBoard";
import { heroPlan, specialsFinePrint } from "@/content/specials";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HVAC Specials and Coupons",
  description:
    "Current Home Ranger Services specials in Dallas–Fort Worth and Greater Austin: $69 AC tune-ups, $69 furnace safety checks, free diagnostics with repair, $500 off a new system, and a $99-a-year Club Membership.",
  path: "/specials",
});

export default function SpecialsPage() {
  return (
    <>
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
          <div className="overflow-hidden rounded-2xl bg-navy text-white">
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Badge className="float-soft h-7 gap-2 bg-apricot px-3 text-xs font-bold uppercase tracking-wider text-navy">
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                    <path d="m12 2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" />
                  </svg>
                  Free plan
                </Badge>
                <p className="kicker mt-5 text-apricot">{heroPlan.audience}</p>
                <h2 className="display mt-4 text-4xl text-white md:text-5xl">{heroPlan.name}</h2>
                <p className="mt-5 max-w-md text-lg text-white/80">{heroPlan.intro}</p>
                <CtaActions
                  className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                  callClassName="btn btn-primary"
                  scheduleClassName="btn btn-light"
                  scheduleLabel="Join online"
                />
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {heroPlan.perks.map((perk) => (
                  <li key={perk.title}>
                    <Card className="h-full gap-2 bg-white/[0.04] p-5 text-white ring-white/15 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] hover:ring-apricot/60">
                      <CardTitle className="text-lg font-bold text-white">
                        <h3>{perk.title}</h3>
                      </CardTitle>
                      <CardDescription className="leading-relaxed text-white/75">{perk.body}</CardDescription>
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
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
