import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaActions } from "@/components/CtaActions";
import { CtaBand } from "@/components/CtaBand";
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

const callHref = site.phoneTel ? `tel:${site.phoneTel}` : "/contact";

const uses = [
  {
    label: "New system",
    title: "Full AC or furnace replacement",
    body: "Spread the cost of a new heating and cooling system over monthly payments.",
  },
  {
    label: "Heat pumps & ductless",
    title: "Heat pump and mini-split installs",
    body: "Upgrade the house, or cool an addition, without paying it all up front.",
  },
  {
    label: "Big repairs",
    title: "Major repairs",
    body: "When a compressor or coil fails in July, ask whether that repair can be financed.",
  },
];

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
      {/* Hero: big headline with an orange offer card */}
      <section className="relative overflow-hidden bg-navy text-white">
        <Image
          src="/photos/condenser-row.jpg"
          alt=""
          aria-hidden="true"
          fill
          preload
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-10 md:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Financing" }]} tone="light" />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="kicker text-orange">Financing</p>
            <h1 className="display mt-4 text-4xl uppercase text-white md:text-6xl">
              Take advantage of our financing
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
              Big repairs and new systems shouldn&rsquo;t break your budget. Ask about monthly
              payments when we quote your job, so you can get comfortable now and pay over time.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-white bg-gradient-to-br from-[#ff9a2f] to-[#ff6a00] px-6 py-8 text-center shadow-2xl md:px-10">
            <p className="display text-3xl uppercase text-white md:text-5xl">Financing available</p>
            <p className="mt-3 text-base font-semibold text-navy md:text-lg">
              On new systems, heat pumps, and major repairs
            </p>
            <a href={callHref} className="btn btn-light mt-6 w-full sm:w-auto sm:px-12">
              Ask about financing
            </a>
          </div>
        </div>
      </section>

      {/* What you can finance */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
          <div className="text-center">
            <p className="kicker text-copper">What you can finance</p>
            <h2 className="font-display mt-3 text-3xl text-navy md:text-4xl">Comfort now, payments over time</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {uses.map((use) => (
              <Card key={use.title} className="h-full gap-0 overflow-hidden p-0 text-center ring-line">
                <div className="bg-navy px-6 py-5">
                  <p className="display text-xl uppercase text-white">{use.label}</p>
                </div>
                <div className="flex flex-1 flex-col items-center gap-3 p-6">
                  <CardTitle className="text-lg font-bold text-navy">
                    <h3>{use.title}</h3>
                  </CardTitle>
                  <CardDescription className="leading-relaxed text-mute">{use.body}</CardDescription>
                  <a href={callHref} className="btn btn-primary mt-auto w-full">
                    Ask about financing
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stress-free comfort band */}
      <section className="relative overflow-hidden">
        <Image
          src="/photos/yard-unit.jpg"
          alt=""
          aria-hidden="true"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-16 text-center lg:py-20">
          <h2 className="display text-4xl uppercase text-navy md:text-5xl">Stress-free comfort starts here</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-mute">
            A repair or a full system install shouldn&rsquo;t hold you back. With financing through
            {" "}{site.name}, you can upgrade your home&rsquo;s comfort without the full cost up front.
          </p>
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-white bg-gradient-to-br from-[#ff9a2f] to-[#ff6a00] px-6 py-8 shadow-xl md:px-10">
            <p className="display text-3xl uppercase text-white md:text-4xl">
              Clear terms.
              <br />
              Monthly payments.
            </p>
            <CtaActions
              className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center"
              callClassName="btn btn-light w-full sm:w-auto"
              scheduleClassName="btn bg-navy text-white border-navy w-full sm:w-auto"
              scheduleLabel="Book a visit"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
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

      {/* Savings */}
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
