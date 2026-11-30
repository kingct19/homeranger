"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { companyLinks } from "@/lib/navigation";
import { servicePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

export interface FooterBigLink {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterBigColumn {
  title: string;
  links: FooterBigLink[];
}

export type FooterBigSocialNetwork = "facebook" | "instagram" | "linkedin" | "youtube" | "x" | "yelp";

export interface FooterBigSocial {
  network: FooterBigSocialNetwork;
  href: string;
}

export interface FooterBigHours {
  days: string;
  hours: string;
}

export interface FooterBigProps {
  businessName?: string;
  tagline?: string;
  columns?: FooterBigColumn[];
  address?: { street: string; city: string; mapHref?: string };
  phone?: { label: string; href: string };
  email?: string;
  hours?: FooterBigHours[];
  socials?: FooterBigSocial[];
  /** Oversized faded wordmark. Text only, never a stretched logo. */
  wordmark?: string;
  legal?: FooterBigLink[];
  license?: string;
  className?: string;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const quickLinks: FooterBigLink[] = [
  { label: "Air Conditioning", href: servicePath("air-conditioning") },
  { label: "Heating", href: servicePath("heating") },
  { label: "Ductless", href: servicePath("ductless-mini-splits") },
  { label: "AC Repair", href: servicePath("ac-repair") },
  { label: "Furnace Repair", href: servicePath("furnace-repair") },
  { label: "Heat Pumps", href: servicePath("heat-pumps") },
  { label: "Maintenance Plans", href: servicePath("maintenance-plans") },
  { label: "Commercial", href: servicePath("commercial-hvac") },
  { label: "Commercial Reliability Plans", href: "/commercial-plans" },
  { label: "Home Sale Inspections", href: servicePath("home-sale-inspections") },
];

function SocialIcon({ network }: { network: FooterBigSocialNetwork }) {
  const common = { className: "size-4", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;
  switch (network) {
    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.45-1.43h1.55V4.63A20.6 20.6 0 0 0 14.24 4.5c-2.24 0-3.77 1.37-3.77 3.88v2.18H7.94v2.94h2.53V21h3.03Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <path d="M6.94 8.75H3.88V20h3.06V8.75ZM5.41 4a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56ZM20.12 13.6c0-3.03-1.62-4.44-3.78-4.44a3.27 3.27 0 0 0-2.96 1.63V8.75h-3.06c.04.86 0 11.25 0 11.25h3.06v-6.28c0-.34.02-.67.12-.91.27-.67.88-1.37 1.92-1.37 1.35 0 1.89 1.03 1.89 2.54V20h3.06l-.25-6.4Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M21.58 7.19a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.5 2.5 0 0 0-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.5 2.5 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45Z" />
        </svg>
      );
    case "yelp":
      return (
        <svg {...common}>
          <path d="M12.3 2.2c-.5-.3-3.9.6-4.6 1.3-.3.3-.4.6-.3.9l3.9 6.4c.6.9 1.9.6 1.9-.5L13 3c0-.4-.3-.7-.7-.8Zm-1.9 11.5-6 1.7c-.5.2-.8.6-.7 1.1.1 1 1.2 3.2 1.9 3.6.3.2.7.2 1 0l4.6-4.7c.7-.7.1-2-.8-1.7Zm3.2 1.6c-.6-.8-1.9-.4-1.8.6l.4 6.3c0 .5.4.8.9.8 1 0 3.3-.8 3.9-1.4.3-.3.3-.7.1-1l-3.5-5.3Zm6.5-4.5c-.4-.9-2.4-3.2-3.2-3.5-.4-.1-.7 0-1 .3l-3.4 5.4c-.5.9.4 1.9 1.3 1.5l5.8-2.4c.4-.2.6-.7.5-1.3Zm-.2 5.3-5.9-1.6c-1-.3-1.7.9-1 1.6l4.2 4.5c.3.3.8.4 1.1.1.8-.6 2.2-2.6 2.3-3.6.1-.5-.2-.9-.7-1Z" />
        </svg>
      );
    default: {
      const exhaustive: never = network;
      return exhaustive;
    }
  }
}

const SOCIAL_LABELS: Record<FooterBigSocialNetwork, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  x: "X",
  yelp: "Yelp",
};

function FooterAnchor({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} className={className} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      {children}
    </a>
  );
}

export function FooterBig({
  businessName = site.name,
  tagline = "Heating, cooling, and indoor air for Dallas–Fort Worth and Greater Austin.",
  columns = [
    { title: "Quick Links", links: quickLinks },
    { title: "Resources", links: companyLinks },
  ],
  address,
  phone = { label: site.phoneDisplay, href: `tel:${site.phoneTel}` },
  email = site.email,
  hours = [{ days: "Open", hours: site.hours }],
  socials = [],
  wordmark = "Ranger",
  legal = [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  license = site.license
    ? `License #${site.license}`
    : "Ask us for our Texas ACR license before work begins.",
  className,
}: FooterBigProps) {
  const reduce = useReducedMotion();
  const markRef = React.useRef<HTMLDivElement>(null);
  const markInView = useInView(markRef, { once: true, margin: "-40px 0px" });
  const year = new Date().getFullYear();

  return (
    <footer className={cn("relative overflow-hidden bg-primary text-primary-foreground", className)}>
      <div className="mx-auto max-w-[1200px] px-5 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-sm leading-relaxed text-primary-foreground/75">{tagline}</p>
            <p className="mt-4 text-sm text-primary-foreground/75">{license}</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <address className="not-italic">
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-primary-foreground/60">Call or write</p>
              <p className="mt-3 font-semibold">{businessName}</p>
              {address ? (
                <FooterAnchor
                  href={address.mapHref ?? "#"}
                  className="group mt-2 flex items-start gap-2 rounded-md text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0" />
                  <span>
                    {address.street}
                    <br />
                    {address.city}
                  </span>
                </FooterAnchor>
              ) : null}
              {phone ? (
                <a
                  href={phone.href}
                  className="mt-3 flex items-center gap-2 rounded-md text-lg font-semibold tabular-nums tracking-[-0.01em] transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  <Phone className="size-4" />
                  {phone.label}
                </a>
              ) : null}
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="mt-1.5 flex items-center gap-2 rounded-md text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  <Mail className="size-4" />
                  {email}
                </a>
              ) : null}
            </address>

            <div>
              <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.08em] text-primary-foreground/60">
                <Clock className="size-3.5" /> Hours
              </p>
              <dl className="mt-3 space-y-2 text-sm">
                {hours.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-4">
                    <dt className="text-primary-foreground/70">{row.days}</dt>
                    <dd className="font-medium tabular-nums">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              {socials.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {socials.map((item) => (
                    <li key={item.network}>
                      <a
                        href={item.href}
                        aria-label={SOCIAL_LABELS[item.network]}
                        className="flex size-10 items-center justify-center rounded-lg bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                      >
                        <SocialIcon network={item.network} />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-medium">{column.title}</p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.href}-${link.label}`}>
                    <FooterAnchor
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 rounded-sm text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary-foreground/40 transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      {link.badge ? (
                        <span className="rounded-lg bg-brand px-1.5 py-px text-[10px] font-semibold text-brand-foreground">
                          {link.badge}
                        </span>
                      ) : null}
                    </FooterAnchor>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/10 py-6 text-xs text-primary-foreground/70 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {businessName}
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}>
                <FooterAnchor
                  href={link.href}
                  className="rounded-sm transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                  {link.label}
                </FooterAnchor>
              </li>
            ))}
            <li>
              <a
                href="#content"
                className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
              >
                Back to top <ArrowUpRight className="size-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div ref={markRef} aria-hidden className="pointer-events-none relative -mt-2 select-none overflow-hidden">
        <motion.p
          initial={reduce ? { opacity: 1 } : { y: "35%", opacity: 0 }}
          animate={markInView ? { y: "18%", opacity: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE }}
          className="whitespace-nowrap text-center font-display font-semibold leading-[0.8] tracking-[-0.05em] text-primary-foreground/10"
          style={{ fontSize: "clamp(4rem, 18vw, 16rem)" }}
        >
          {wordmark}
        </motion.p>
      </div>
    </footer>
  );
}

export default FooterBig;
