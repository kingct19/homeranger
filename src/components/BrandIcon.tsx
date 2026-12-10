type BrandIconName =
  | "heating"
  | "heat-pump"
  | "heating-repair"
  | "cooling" | "air-quality" | "repairs" | "installation" | "maintenance";

const svgProps = {
  viewBox: "0 0 24 24",
  className: "h-8 w-8 text-navy",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function BrandIcon({ name }: { name: BrandIconName }) {
  switch (name) {
    case "heating":
      return (
        <svg {...svgProps}>
          <path d="M13 3c1 5-4 6-2 10 1-2 3-2 4-5 5 5 5 12-3 13C4 20 3 14 7 9c0 4 2 4 2 4-1-5 3-6 4-10Z" />
        </svg>
      );
    case "heat-pump":
      // Outdoor unit with a fan and a two-way arrow: one system that heats and cools.
      return (
        <svg {...svgProps}>
          <path d="M7 3.5h10M9 2 7 3.5 9 5M15 2l2 1.5L15 5" />
          <rect x="2.5" y="7.5" width="19" height="12" rx="2" />
          <circle cx="9" cy="13.5" r="3.6" />
          <path d="M9 13.5c0-1.4.7-2.4 2-2.8M9 13.5c-1.2.7-2.4.6-3.3-.3M9 13.5c1.2.7 1.6 1.9 1.2 3.2" />
          <path d="M15.5 10.5h3.5M15.5 13.5h3.5M15.5 16.5h3.5M5.5 19.5V21M18.5 19.5V21" />
        </svg>
      );
    case "heating-repair":
      // A flame with a wrench: fixing the heat.
      return (
        <svg {...svgProps}>
          <g transform="translate(0.5 0.5) scale(0.75)" strokeWidth={2.4}>
            <path
              d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"
            />
          </g>
          <g transform="translate(11.5 11.5) scale(0.55)" strokeWidth={3.3}>
            <path
              d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
            />
          </g>
        </svg>
      );
    case "cooling":
      return (
        <svg {...svgProps}>
          <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4" />
        </svg>
      );
    case "air-quality":
      return (
        <svg {...svgProps}>
          <path d="M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h6a3 3 0 1 1-3 3" />
        </svg>
      );
    case "repairs":
      return (
        <svg {...svgProps}>
          <path d="M14 6a5 5 0 0 0-6 6l-5 5a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-4-4Z" />
        </svg>
      );
    case "installation":
      return (
        <svg {...svgProps}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M7 7h10M7 10h10M7 13h10M8 18h1m6 0h1" />
        </svg>
      );
    case "maintenance":
      return (
        <svg {...svgProps}>
          <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" />
        </svg>
      );
    default: {
      const exhaustive: never = name;
      return exhaustive;
    }
  }
}

export type { BrandIconName };
