import type { ReactNode } from "react";
import Image from "next/image";
import { Calendar, Clock, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

function PreviewCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[20px] bg-background p-4 text-foreground shadow-[0_18px_50px_-24px_rgba(10,44,90,0.45)] ring-1 ring-border",
        className,
      )}
    >
      {children}
    </div>
  );
}

function VisitCard({ service, city }: { service: string; city: string }) {
  return (
    <PreviewCard>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">Request a visit</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground">Not booked yet</span>
      </div>
      <div className="mt-3 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
          <Calendar className="size-4" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold tracking-[-0.01em]">{service || "Choose a service"}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-3.5 shrink-0" aria-hidden />
            Open {site.hours}
          </p>
          <p className="mt-0.5 flex items-start gap-1.5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span>{city || "Dallas–Fort Worth and Greater Austin"}</span>
          </p>
        </div>
      </div>
    </PreviewCard>
  );
}

function ExpectCard() {
  return (
    <PreviewCard>
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
          HR
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Before any work starts</p>
          <p className="truncate text-xs text-muted-foreground">You approve the price</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
        We explain the issue in plain language and only recommend the work the house needs.
      </p>
    </PreviewCard>
  );
}

function WindowCard({ portraitSrc }: { portraitSrc: string }) {
  return (
    <PreviewCard>
      <div className="flex items-center gap-3">
        <Image
          src={portraitSrc}
          alt="Home Ranger Services HVAC technician"
          width={80}
          height={80}
          sizes="40px"
          className="size-10 rounded-full bg-muted object-cover object-top"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground">A scheduled window</p>
          <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">Home Ranger</p>
        </div>
      </div>
      <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-foreground/10">
        <div className="h-full w-1/2 rounded-full bg-brand" />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">We confirm the window before anyone is on the way.</p>
    </PreviewCard>
  );
}

export function RequestPreview({
  portraitSrc = "/brand/mascot/home-ranger-technician.png",
}: {
  portraitSrc?: string;
}) {
  return (
    <div className="relative w-full">
      <div className="relative grid gap-5 lg:block lg:h-[540px]">
        <div className="lg:absolute lg:left-0 lg:top-0 lg:w-[78%] lg:max-w-[300px]">
          <VisitCard service="Heating and cooling" city="Dallas–Fort Worth and Greater Austin" />
        </div>
        <div className="lg:absolute lg:right-0 lg:top-[210px] lg:w-[82%] lg:max-w-[320px]">
          <ExpectCard />
        </div>
        <div className="lg:absolute lg:bottom-0 lg:left-[4%] lg:w-[80%] lg:max-w-[300px]">
          <WindowCard portraitSrc={portraitSrc} />
        </div>
      </div>
    </div>
  );
}
