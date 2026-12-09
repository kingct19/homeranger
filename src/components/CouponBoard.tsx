"use client";

import { useState } from "react";
import {
  specialCategories,
  specials,
  type Special,
  type SpecialCategory,
} from "@/content/specials";
import { site } from "@/content/site";

type Filter = SpecialCategory | "all";

function CouponCard({ offer }: { offer: Special }) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the code is on screen to read instead.
    }
  }

  return (
    <li className="group flex flex-col rounded-2xl border-2 border-dashed border-copper/60 bg-background p-6 transition hover:-translate-y-1 hover:border-copper hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">
      <p className="display text-5xl text-copper">{offer.headline}</p>
      <h3 className="mt-3 text-xl font-bold text-foreground">{offer.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{offer.body}</p>

      <div className="mt-6 border-t border-line pt-4">
        {revealed ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex-1 rounded-lg border-2 border-ink bg-cream px-3 py-2 text-center font-mono text-lg font-bold tracking-widest text-ink">
                {offer.code}
              </span>
              <button
                type="button"
                onClick={copy}
                className="min-h-11 rounded-lg bg-ink px-4 text-sm font-bold text-white hover:bg-ranger-dark"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? `${offer.code} copied` : ""}
            </span>
            <a href={site.bookingUrl} className="btn btn-primary w-full">
              Book with this code
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            aria-label={`Reveal the code for ${offer.title}`}
            className="relative flex min-h-12 w-full items-center justify-center overflow-hidden rounded-lg bg-copper px-4 font-bold text-white hover:bg-copper-dark"
          >
            <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-full motion-reduce:hidden" aria-hidden="true" />
            Tap to reveal code
          </button>
        )}
      </div>
    </li>
  );
}

export function CouponBoard({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = specials.filter((offer) => filter === "all" || offer.category === filter).slice(0, limit);

  return (
    <div>
      {showFilters ? (
        <div role="group" aria-label="Filter offers" className="flex flex-wrap gap-2">
          {specialCategories.map((category) => {
            const active = filter === category.id;
            const count =
              category.id === "all"
                ? specials.length
                : specials.filter((offer) => offer.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category.id)}
                className={`min-h-11 rounded-full border-2 px-4 text-sm font-semibold transition ${
                  active ? "border-ink bg-ink text-white" : "border-line bg-background text-ink hover:border-ink"
                }`}
              >
                {category.label} <span className={active ? "text-white/70" : "text-mute"}>({count})</span>
              </button>
            );
          })}
        </div>
      ) : null}
      <ul className={`grid gap-5 sm:grid-cols-2 ${limit === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} ${showFilters ? "mt-8" : ""}`}>
        {shown.map((offer) => (
          <CouponCard key={offer.code} offer={offer} />
        ))}
      </ul>
    </div>
  );
}
