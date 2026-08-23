import type { SVGProps } from "react";

/** Line icons at a single 1.6 stroke weight, to match the botanical line art. */
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Phone = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6.5 3.5h-.9A2.6 2.6 0 0 0 3 6.3c.3 4 2 7.7 4.8 10.5 2.8 2.8 6.5 4.5 10.5 4.8a2.6 2.6 0 0 0 2.7-2.6v-.9a1.9 1.9 0 0 0-1.6-1.9l-2.3-.4a1.9 1.9 0 0 0-1.9.8l-.5.8a12.3 12.3 0 0 1-5.8-5.8l.8-.5a1.9 1.9 0 0 0 .8-1.9l-.4-2.3A1.9 1.9 0 0 0 8.2 3.5Z" />
  </svg>
);

export const Chat = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.7 8.7 0 0 1-3.9-.9L3.5 21l1.4-4.2a8.4 8.4 0 0 1-1-4.3A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z" />
    <path d="M9 10.5c.4 2.2 2.3 4 4.5 4.5" />
  </svg>
);

export const Mail = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 7.1 5.3a1.5 1.5 0 0 0 1.8 0L20 7" />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M19 10.5c0 5.2-5.6 9.8-6.6 10.6a.7.7 0 0 1-.8 0C10.6 20.3 5 15.7 5 10.5a7 7 0 0 1 14 0Z" />
    <circle cx="12" cy="10.3" r="2.6" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const Calendar = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
    <path d="M3.5 10h17M8.5 3v4M15.5 3v4" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5" />
  </svg>
);

export const ArrowUpRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7m0 0H8.5M17 7v8.5" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Quote = (p: IconProps) => (
  <svg {...base} {...p} strokeWidth={1.2}>
    <path d="M9.5 6C6.5 7.6 5 10 5 13v5h5v-6H8c0-2.2.8-3.8 2.4-4.8ZM19 6c-3 1.6-4.5 4-4.5 7v5h5v-6h-2c0-2.2.8-3.8 2.4-4.8Z" />
  </svg>
);

/** Pulse trace — used wherever Nadi Pariksha is mentioned. */
export const Pulse = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M2.5 13h3.2l1.6-4.5L10 18l2.4-11 2.3 8 1.4-2h5.4" />
  </svg>
);

/** Mortar and pestle — herbal dispensing. */
export const Mortar = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 10h16M6 10c0 3.9 2.7 7 6 7s6-3.1 6-7" />
    <path d="M12 17v4M9 21h6M15.5 3 11 9.5" />
  </svg>
);

/** Steam over a bowl — Panchakarma therapies. */
export const Steam = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3.5 13.5h17c0 3.6-2.9 6.5-6.5 6.5h-4c-3.6 0-6.5-2.9-6.5-6.5Z" />
    <path d="M9 10c1.2-1 1.2-2.2 0-3.2M12 9.5c1.4-1.2 1.4-2.8 0-4M15 10c1.2-1 1.2-2.2 0-3.2" />
  </svg>
);

export const Leaf = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3C6.5 7 6 14 12 21c6-7 5.5-14 0-18Z" />
    <path d="M12 6v13" />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const Facebook = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M14.5 8.5h2.5M14.5 21V9.5c0-2 1.2-3 3-3h1M11 12.5h6" />
    <path d="M14.5 21H12" />
  </svg>
);

export const Youtube = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
    <path d="m10.5 9.5 5 2.5-5 2.5Z" />
  </svg>
);

export const Spinner = (p: IconProps) => (
  <svg {...base} {...p} className={`animate-spin ${p.className ?? ""}`}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);
