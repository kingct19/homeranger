"use client";

import { useEffect, useRef, useState } from "react";
import {
  specialCategories,
  specials,
  type Special,
  type SpecialCategory,
} from "@/content/specials";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Filter = SpecialCategory | "all";

const categoryLabel: Record<SpecialCategory, string> = {
  cooling: "Cooling",
  heating: "Heating",
  repair: "Repair & replace",
  thanks: "Thank you",
};

/** Moving strip of every offer, for the top of a specials section. Pauses on hover. */
export function OfferTicker() {
  const items = [...specials, ...specials];
  return (
    <div className="group relative overflow-hidden border-y border-white/10 bg-ranger-dark py-3 text-white">
      <ul
        className="flex w-max animate-marquee gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]"
        style={{ ["--marquee-duration" as string]: "38s", ["--marquee-gap" as string]: "2.5rem" }}
      >
        {items.map((offer, i) => (
          <li key={`${offer.code}-${i}`} aria-hidden={i >= specials.length} className="flex items-center gap-3 text-sm">
            <svg viewBox="0 0 24 24" className="size-4 text-apricot" fill="currentColor" aria-hidden="true">
              <path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z" />
            </svg>
            <span className="display text-base text-apricot">{offer.headline}</span>
            <span className="font-semibold">{offer.title}</span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs tracking-wider text-white/85">
              {offer.code}
            </span>
          </li>
        ))}
      </ul>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ranger-dark" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ranger-dark" aria-hidden="true" />
    </div>
  );
}

function CouponCard({
  offer,
  index,
  seen,
  armed,
}: {
  offer: Special;
  index: number;
  seen: boolean;
  armed: boolean;
}) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (revealed) copyRef.current?.focus();
  }, [revealed]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the code is on screen to read instead.
    }
  }

  const motion = seen ? "coupon-rise" : armed ? "coupon-wait" : "";

  return (
    <li className={motion} style={{ animationDelay: `${index * 90}ms` }}>
      <Card className="group h-full gap-0 rounded-2xl py-0 shadow-[0_12px_30px_-18px_rgba(10,44,90,0.55)] ring-navy/10 transition duration-300 [--card-spacing:--spacing(6)] hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-18px_rgba(10,44,90,0.6)]">
        <span className="h-1.5 shrink-0 bg-navy" aria-hidden="true" />
        <CardHeader className="gap-0 pb-6 pt-5">
          <Badge className="h-6 bg-navy/[0.07] px-3 text-[11px] font-bold uppercase tracking-wider text-navy">
            {categoryLabel[offer.category]}
          </Badge>
          <p className="display mt-4 text-5xl text-copper">{offer.headline}</p>
          <CardTitle className="mt-2 text-xl font-bold text-navy">
            <h3>{offer.title}</h3>
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 border-t border-dashed border-navy/25 pt-5">
          <CardDescription className="leading-relaxed text-mute">{offer.body}</CardDescription>
        </CardContent>

        <CardFooter className="border-t-0 bg-transparent pb-6 pt-5">
          {revealed ? (
            <div className="code-flip flex w-full flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="flex-1 rounded-lg border-2 border-dashed border-navy bg-cream px-3 py-2 text-center font-mono text-lg font-bold tracking-widest text-navy">
                  {offer.code}
                </span>
                <Button
                  ref={copyRef}
                  onClick={copy}
                  className={`h-11 px-4 text-sm font-bold text-white ${
                    copied ? "bg-[#15803d] hover:bg-[#15803d]" : "bg-navy hover:bg-ranger-dark"
                  }`}
                >
                  {copied ? "Copied ✓" : "Copy"}
                </Button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? `${offer.code} copied` : ""}
              </span>
              <a href={site.bookingUrl} className="btn btn-primary w-full">
                Book with this code
              </a>
            </div>
          ) : (
            <Button
              onClick={() => setRevealed(true)}
              aria-label={`Reveal the code for ${offer.title}`}
              className="h-12 w-full bg-navy text-base font-bold text-white hover:bg-ranger-dark"
            >
              Tap to reveal code
            </Button>
          )}
        </CardFooter>
      </Card>
    </li>
  );
}

export function CouponBoard({
  limit,
  showFilters = true,
}: {
  limit?: number;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const shown = specials.filter((offer) => filter === "all" || offer.category === filter).slice(0, limit);

  // Cards rise in when the list scrolls into view. Until the script runs they are simply shown.
  useEffect(() => {
    const el = listRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    setArmed(true);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {showFilters ? (
        <ToggleGroup
          aria-label="Filter offers"
          value={[filter]}
          onValueChange={(value) => {
            if (value[0]) setFilter(value[0] as Filter);
          }}
          className="flex-wrap"
        >
          {specialCategories.map((category) => {
            const count =
              category.id === "all"
                ? specials.length
                : specials.filter((offer) => offer.category === category.id).length;
            return (
              <ToggleGroupItem
                key={category.id}
                value={category.id}
                className="h-11 rounded-full border-2 border-navy/20 bg-background px-4 font-semibold text-navy hover:border-navy hover:bg-background hover:text-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white aria-pressed:shadow-md"
              >
                {category.label}{" "}
                <span className="text-mute group-aria-pressed/toggle:text-apricot">({count})</span>
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
      ) : null}
      <ul
        ref={listRef}
        key={filter}
        className={`grid gap-6 sm:grid-cols-2 ${limit === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${showFilters ? "mt-8" : ""}`}
      >
        {shown.map((offer, index) => (
          <CouponCard key={offer.code} offer={offer} index={index} seen={seen} armed={armed} />
        ))}
      </ul>
    </div>
  );
}
