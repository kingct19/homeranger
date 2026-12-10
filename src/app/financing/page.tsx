import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { site } from "@/content/site";
import { servicePath } from "@/lib/paths";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HVAC Financing",
  description:
    "Ask Home Ranger Services about financing when we quote a repair or a new heating and cooling system in Dallas–Fort Worth or Greater Austin.",
  path: "/financing",
});

const steps = [
  {
    title: "Get the price in writing",
    body: "We quote the repair or new system before any work starts.",
  },
  {
    title: "Ask about financing",
    body: `Ask your technician, or call ${site.phoneDisplay}, and we will walk you through the options for that job.`,
  },
  {
    title: "Read the terms before you sign",
    body: "Any financing terms are the ones written on your paperwork for that job.",
  },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Financing"
        title="Pay for a new system over time"
        description="Ask about financing when we quote your repair or replacement. The price and the terms are in writing before anything starts."
        crumbs={[{ label: "Home", href: "/" }, { label: "Financing" }]}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <p className="kicker text-copper">How it works</p>
          <h2 className="font-display mt-3 text-3xl text-navy md:text-4xl">Three steps, all in writing</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Card className="h-full gap-2 p-6 ring-line">
                  <span className="display text-3xl text-copper">{i + 1}</span>
                  <CardTitle className="text-lg font-bold text-navy">
                    <h3>{step.title}</h3>
                  </CardTitle>
                  <CardDescription className="leading-relaxed text-mute">{step.body}</CardDescription>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <p className="kicker text-copper">Lower the price first</p>
          <h2 className="font-display mt-3 text-3xl text-navy md:text-4xl">Savings that stack with your quote</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card className="gap-2 p-6 ring-line">
              <CardTitle className="text-lg font-bold text-navy">
                <h3>$500 off a new system</h3>
              </CardTitle>
              <CardDescription className="leading-relaxed text-mute">
                Use code NEWFRONTIER500 on a new system replacement.
              </CardDescription>
              <Link href="/specials" className="learn-more mt-2 w-fit">See all specials</Link>
            </Card>
            <Card className="gap-2 p-6 ring-line">
              <CardTitle className="text-lg font-bold text-navy">
                <h3>Club fees toward a new system</h3>
              </CardTitle>
              <CardDescription className="leading-relaxed text-mute">
                Club Members put 100% of annual fees toward a full system replacement, or 50% toward a partial replacement.
              </CardDescription>
              <Link href={servicePath("maintenance-plans")} className="learn-more mt-2 w-fit">About Club Membership</Link>
            </Card>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ask about financing"
        body="Call or book online. We quote the job in writing and walk you through the financing options before any work starts."
      />
    </>
  );
}
