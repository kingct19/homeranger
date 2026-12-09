import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandIcon, type BrandIconName } from "@/components/BrandIcon";
import { CtaActions } from "@/components/CtaActions";
import { InquirySteps } from "@/components/InquirySteps";
import { JsonLd } from "@/components/JsonLd";
import { ServiceMap } from "@/components/ServiceMap";
import { SpecialsStrip } from "@/components/SpecialsStrip";
import { CtaSection } from "@/components/facade/cta-section";
import { FaqSection } from "@/components/facade/faq-section";
import { HeroLocalBusiness } from "@/components/facade/hero-local-business";
import { ProcessSteps } from "@/components/facade/process-steps";
import { StatsBand } from "@/components/facade/stats-band";
import { cities } from "@/content/cities";
import { coordinatesFor } from "@/content/city-coordinates";
import { services as catalog } from "@/content/services";
import { site } from "@/content/site";
import { cityPath, servicePath } from "@/lib/paths";
import { businessSchema, canonicalUrl } from "@/lib/seo";

const homeCanonical = canonicalUrl("/");

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
};

const homeServices: { href: string; title: string; icon: BrandIconName; image: string; alt: string; body: string }[] = [
  {
    href: servicePath("air-conditioning"),
    title: "Air Conditioning",
    icon: "cooling",
    image: "/photos/outdoor-inspect.jpg",
    alt: "Technician inspecting an outdoor air conditioner beside a house",
    body: "Repair and replacement for houses that have to cool through a long Texas summer.",
  },
  {
    href: servicePath("heat-pumps"),
    title: "Heat Pumps",
    icon: "heat-pump",
    image: "/photos/outdoor-unit.jpg",
    alt: "Wall-mounted outdoor air conditioner",
    body: "Heating and cooling in one system, sized for the house, with backup heat checked before winter.",
  },
  {
    href: servicePath("heating"),
    title: "Heating Repairs",
    icon: "heating-repair",
    image: "/photos/indoor-service.jpg",
    alt: "Technician checking gauges on an indoor heating and cooling unit",
    body: "Furnace and heat-pump fixes, with the price in writing before any work starts.",
  },
  {
    href: servicePath("indoor-air-quality"),
    title: "Indoor Air Quality",
    icon: "air-quality",
    image: "/photos/thermostat.jpg",
    alt: "Wall-mounted thermostat in a home",
    body: "Filters, humidity, and the returns that actually move air through the house.",
  },
  {
    href: servicePath("ductless-mini-splits"),
    title: "Ductless Systems",
    icon: "installation",
    image: "/photos/wall-unit.jpg",
    alt: "Wall-mounted outdoor air conditioner on the side of a house",
    body: "Room-by-room comfort for older houses and additions that should not be opened up for new ducts.",
  },
  {
    href: servicePath("commercial-hvac"),
    title: "Commercial HVAC",
    icon: "repairs",
    image: "/photos/condenser-row.jpg",
    alt: "Outdoor air conditioning units mounted together on a building",
    body: "Light commercial repair and maintenance. We show up when we said we would.",
  },
];

const areaHighlights = [
  "dallas",
  "fort-worth",
  "arlington",
  "plano",
  "frisco",
  "irving",
  "mckinney",
  "garland",
  "austin",
  "round-rock",
  "cedar-park",
  "georgetown",
  "pflugerville",
  "leander",
  "kyle",
  "san-marcos",
];

export default function HomePage() {
  const highlighted = areaHighlights
    .map((slug) => cities.find((city) => city.slug === slug))
    .filter((city) => city !== undefined);

  return (
    <>
      {/* Metadata resolution drops the trailing slash on the site root. */}
      <link rel="canonical" href={homeCanonical} />
      <meta property="og:url" content={homeCanonical} />
      <JsonLd data={businessSchema()} />

      <HeroLocalBusiness
        trustItems={[
          "Dallas–Fort Worth and Greater Austin",
          `Open ${site.hours}`,
          "Price in writing before work starts",
        ]}
        actions={
          <CtaActions
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            callClassName="btn btn-primary"
            scheduleClassName="btn btn-line"
            scheduleLabel="Book a visit"
          />
        }
      />

      <StatsBand
        stats={[
          { value: 2, label: "Metros: Dallas–Fort Worth and Greater Austin" },
          { value: cities.length, label: "Cities with a service-area page" },
          { value: homeServices.length, label: "Services linked from this page" },
        ]}
      />

      <SpecialsStrip />

      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display max-w-xl text-4xl text-foreground md:text-[44px]">Heating, cooling, and indoor air</h2>
            <Link href="/services" className="btn btn-line w-fit">
              See all services
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeServices.map((service) => (
              <article key={service.href} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
                <Link href={service.href} aria-label={service.title} className="relative block aspect-[4/3]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 368px, (min-width: 640px) 46vw, calc(100vw - 2.5rem)"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-muted">
                    <BrandIcon name={service.icon} />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    <Link href={service.href} className="hover:underline">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
                  <Link href={service.href} className="learn-more mt-4 text-sm text-foreground">
                    Learn more <span aria-hidden="true">&gt;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />

      <section className="bg-muted">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-24">
          <h2 className="font-display text-4xl text-foreground md:text-[44px] lg:text-center">
            Serving Dallas and Austin communities.
          </h2>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {highlighted.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={cityPath(city.slug)}
                    className="flex items-center gap-3 border-b border-border py-3 text-lg text-foreground hover:text-copper"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
                        />
                      </svg>
                    </span>
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="overflow-hidden rounded-2xl">
              <ServiceMap
                points={cities.map((city) => ({
                  slug: city.slug,
                  name: city.name,
                  region: city.region,
                  ...coordinatesFor(city.slug),
                }))}
              />
            </div>
          </div>
          <p className="mt-8 text-center">
            <Link href="/service-areas" className="learn-more text-foreground">
              See every service area <span aria-hidden="true">&gt;</span>
            </Link>
          </p>
        </div>
      </section>

      <FaqSection />

      <InquirySteps
        cities={cities.map((city) => ({ value: city.slug, label: city.name, region: city.region }))}
        services={catalog.map((service) => ({ value: service.slug, label: service.shortName }))}
      />

      <CtaSection
        primaryCta={{ label: "Call us", href: `tel:${site.phoneTel}` }}
        secondaryCta={{ label: "Book a visit", href: site.bookingUrl }}
      />
    </>
  );
}
