import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { CtaActions } from "@/components/CtaActions";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { heroPlan, specials, specialsFinePrint, specialsValidThrough } from "@/content/specials";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HVAC Specials and Coupons",
  description:
    "Current Home Ranger Services specials in Dallas–Fort Worth and Greater Austin: $69 AC tune-ups, $69 furnace safety checks, free diagnostics with repair, and $500 off a new system.",
  path: "/specials",
});

export default function SpecialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Limited-time offers"
        title="Current specials"
        description={`Save on tune-ups, repairs, and new systems. Mention the offer code when you call ${site.phoneDisplay} or book online. Offers end ${specialsValidThrough}.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Specials" },
        ]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <div className="overflow-hidden rounded-2xl bg-navy text-white">
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="kicker text-apricot">{heroPlan.audience}</p>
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
                  <li key={perk.title} className="rounded-xl border border-white/20 p-5">
                    <h3 className="text-lg font-bold text-white">{perk.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{perk.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="font-display mt-20 text-4xl text-foreground md:text-[44px]">Coupons for every season</h2>
          <p className="mt-3 max-w-2xl text-mute">Valid through {specialsValidThrough}. One offer per visit.</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specials.map((offer) => (
              <li
                key={offer.code}
                className="flex flex-col rounded-2xl border-2 border-dashed border-copper/60 bg-background p-7"
              >
                <p className="display text-5xl text-copper">{offer.headline}</p>
                <h3 className="mt-3 text-xl font-bold text-foreground">{offer.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{offer.body}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                  <span className="text-mute">
                    Code <strong className="font-bold tracking-wide text-ink">{offer.code}</strong>
                  </span>
                  <a href={site.bookingUrl} className="font-bold text-ink underline underline-offset-4">
                    Claim offer
                  </a>
                </div>
              </li>
            ))}
          </ul>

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
        title="Claim an offer before it ends"
        body="Call or book online and mention the offer code. We confirm the price in writing before any work starts."
      />
    </>
  );
}
