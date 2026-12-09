import Link from "next/link";
import { specials, specialsValidThrough } from "@/content/specials";

/** Homepage teaser for the current specials. Shows the first four offers. */
export function SpecialsStrip() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-copper">Limited-time offers · Ends {specialsValidThrough}</p>
            <h2 className="font-display mt-3 max-w-xl text-4xl text-foreground md:text-[44px]">Current specials</h2>
          </div>
          <Link href="/specials" className="btn btn-line w-fit">
            See all specials
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specials.slice(0, 4).map((offer) => (
            <li key={offer.code}>
              <Link
                href="/specials"
                className="flex h-full flex-col rounded-2xl border-2 border-dashed border-copper/60 bg-background p-6 hover:border-copper"
              >
                <span className="display text-4xl text-copper">{offer.headline}</span>
                <span className="mt-2 text-lg font-bold text-foreground">{offer.title}</span>
                <span className="mt-auto pt-4 text-sm text-mute">
                  Code <strong className="text-ink">{offer.code}</strong>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
