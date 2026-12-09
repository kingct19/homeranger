import Link from "next/link";
import { Countdown, CouponBoard } from "@/components/CouponBoard";

/** Homepage teaser for the current specials: the first four offers, with reveal-and-copy codes. */
export function SpecialsStrip() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-copper">Limited-time offers</p>
            <h2 className="font-display mt-3 max-w-xl text-4xl text-foreground md:text-[44px]">Current specials</h2>
            <p className="mt-3 text-mute">Tap a coupon to reveal its code.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <Countdown />
            <Link href="/specials" className="btn btn-line w-fit">
              See all specials
            </Link>
          </div>
        </div>
        <div className="mt-10">
          <CouponBoard limit={4} showFilters={false} />
        </div>
      </div>
    </section>
  );
}
