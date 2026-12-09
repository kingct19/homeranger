"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Request a visit", body: "Tell us the city and what the house is doing." },
  { title: "We confirm your window", body: "Before anyone is on the way." },
  { title: "You approve the price", body: "In writing, before any work starts." },
];

/** One overlay on the hero video: how a visit works, with the steps lighting up in turn. */
export function RequestPreview({
  portraitSrc = "/brand/mascot/home-ranger-technician.png",
}: {
  portraitSrc?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((step) => (step + 1) % steps.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex w-full flex-col justify-between gap-6 lg:h-[520px]">
      <div className="flex flex-wrap gap-2 self-start">
        <Badge className="h-7 gap-1.5 bg-navy/85 px-3 text-xs font-semibold text-white backdrop-blur">
          <Clock className="size-3.5 text-apricot" aria-hidden />
          Open {site.hours}
        </Badge>
        <Badge className="h-7 gap-1.5 bg-navy/85 px-3 text-xs font-semibold text-white backdrop-blur">
          <MapPin className="size-3.5 text-apricot" aria-hidden />
          DFW &amp; Greater Austin
        </Badge>
      </div>

      <Card className="gap-0 rounded-2xl bg-navy/90 p-5 text-white shadow-[0_24px_60px_-24px_rgba(7,30,61,0.8)] ring-white/10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Image
            src={portraitSrc}
            alt="Home Ranger Services HVAC technician"
            width={80}
            height={80}
            sizes="44px"
            className="size-11 rounded-full bg-white object-cover object-top ring-2 ring-apricot"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-apricot">How a visit works</p>
            <p className="text-lg font-bold leading-tight">No surprises, start to finish</p>
          </div>
        </div>

        <ol className="mt-5 grid gap-2">
          {steps.map((step, index) => {
            const on = index === active;
            return (
              <li
                key={step.title}
                className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-500 ${
                  on ? "bg-white/12" : "bg-transparent"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors duration-500 ${
                    on ? "bg-apricot text-navy" : "bg-white/10 text-white/80"
                  }`}
                >
                  {index + 1}
                </span>
                <span>
                  <span className="block text-sm font-bold">{step.title}</span>
                  <span className="block text-sm text-white/75">{step.body}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div
            className="h-full rounded-full bg-apricot transition-[width] duration-700"
            style={{ width: `${((active + 1) / steps.length) * 100}%` }}
          />
        </div>
      </Card>
    </div>
  );
}
