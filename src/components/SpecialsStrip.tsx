import Link from "next/link";
import { CouponBoard, OfferTicker } from "@/components/CouponBoard";

/** Homepage teaser for the current specials: a moving offer ticker and the first four coupons. */
export function SpecialsStrip() {
  return (
    <section className="bg-navy text-white">
      <OfferTicker />
      <div className="mx-auto max-w-[1200px] px-5 py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="kicker text-apricot">Ways to save</p>
            <h2 className="font-display mt-3 max-w-xl text-4xl text-white md:text-[44px]">Current specials</h2>
            <p className="mt-3 text-white/75">Tap a coupon to reveal its code, then book with it.</p>
          </div>
          <Link href="/specials" className="btn w-fit border-white! bg-transparent text-white hover:bg-white hover:text-navy">
            See all specials
          </Link>
        </div>
        <div className="mt-10">
          <CouponBoard limit={4} showFilters={false} />
        </div>
      </div>
    </section>
  );
}
