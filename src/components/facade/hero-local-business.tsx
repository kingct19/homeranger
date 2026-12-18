"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { HeroReel } from "@/components/HeroReel";
import { RequestPreview } from "@/components/RequestPreview";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export interface HeroLocalBusinessProps {
  rotatingWords?: string[];
  headline?: string;
  description?: string;
  actions?: React.ReactNode;
  trustItems?: string[];
  mascotSrc?: string;
  /** Interval in ms between word swaps. */
  interval?: number;
  className?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

function WordSwap({ words, interval }: { words: string[]; interval: number }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const longest = React.useMemo(
    () => words.reduce((a, b) => (b.length > a.length ? b : a), ""),
    [words],
  );

  React.useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {longest}
      </span>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden
          className="col-start-1 row-start-1"
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroLocalBusiness({
  rotatingWords = ["Heating", "Cooling", "Air quality"],
  headline = site.tagline,
  description = "Heating, cooling, and indoor air for homes and small businesses in Dallas–Fort Worth and Greater Austin. We explain the problem, then the next step.",
  actions,
  trustItems = [
    "Dallas–Fort Worth and Greater Austin",
    "Open 8 a.m.–7 p.m.",
    "Price in writing before work starts",
  ],
  mascotSrc = "/brand/mascot/home-ranger-technician.png",
  interval = 2400,
  className,
}: HeroLocalBusinessProps) {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section className={cn("relative overflow-hidden bg-background text-foreground", className)}>
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-20">
        <div className="max-w-[640px]">
          <motion.p
            {...fadeUp(0)}
            className="text-sm font-bold tracking-[0.14em] text-foreground uppercase"
          >
            <WordSwap words={rotatingWords} interval={interval} />
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-4 font-display text-[2.5rem] leading-[0.95] tracking-[-0.035em] text-balance text-foreground sm:text-6xl lg:text-[68px]"
          >
            {headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            {description}
          </motion.p>

          {actions ? (
            <motion.div {...fadeUp(0.24)} className="mt-8">
              {actions}
            </motion.div>
          ) : null}

          <motion.ul {...fadeUp(0.32)} className="mt-8 flex flex-col gap-3 text-sm text-muted-foreground">
            {trustItems.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-foreground" strokeWidth={2.25} aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative flex w-full max-w-md items-center justify-center overflow-hidden rounded-2xl bg-muted px-4 py-8 lg:max-w-none lg:min-h-[520px]">
            <div className="absolute inset-0">
              <div className="relative h-full w-full">
                <HeroReel />
              </div>
            </div>
            <div className="relative z-10 w-full">
              <RequestPreview portraitSrc={mascotSrc} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroLocalBusiness;
