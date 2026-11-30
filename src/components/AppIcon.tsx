import type { ReactNode } from "react";

export type IconName =
  | "home"
  | "map"
  | "globe"
  | "book"
  | "settings"
  | "user"
  | "chevron-right"
  | "arrow-right"
  | "plus"
  | "close"
  | "eye"
  | "eye-off"
  | "lock"
  | "mail"
  | "clock"
  | "land"
  | "people"
  | "building"
  | "shield"
  | "chart"
  | "archive"
  | "search"
  | "upload"
  | "key"
  | "edit"
  | "check"
  | "menu"
  | "info"
  | "bookmark"
  | "refresh"
  | "spark";

const icons: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-7h6v7" />
    </>
  ),

  map: (
    <>
      <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),

  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),

  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
      <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h7" />
    </>
  ),

  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.4.8l-.3 1.8h-2.8L13 18.8a8 8 0 0 1-1.7-.1l-1.1 1.5-2.5-1.4.5-1.7a8 8 0 0 1-.9-1.4l-1.7-.3v-2.8l1.7-.4a8 8 0 0 1 .8-1.5l-.6-1.6 2.4-1.5 1.2 1.3a8 8 0 0 1 1.7-.1l.7-1.6h2.8l.4 1.7a8 8 0 0 1 1.4.9l1.7-.6 1.4 2.5-1.3 1.1a8 8 0 0 1 .1 1.7z" />
    </>
  ),

  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),

  "chevron-right": (
    <path d="m9 18 6-6-6-6" />
  ),

  "arrow-right": (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),

  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),

  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),

  eye: (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),

  "eye-off": (
    <>
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8" />
    </>
  ),

  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
    </>
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  land: (
    <>
      <path d="m3 18 6-12 4 7 3-5 5 10z" />
      <path d="M3 20h18" />
    </>
  ),

  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
    </>
  ),

  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" />
    </>
  ),

  shield: (
    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
  ),

  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 4 3 5-7" />
    </>
  ),

  archive: (
    <>
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M5 8v12h14V8M9 12h6" />
    </>
  ),

  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),

  upload: (
    <>
      <path d="M12 16V4m-5 5 5-5 5 5" />
      <path d="M4 16v4h16v-4" />
    </>
  ),

  key: (
    <>
      <circle cx="8" cy="15" r="5" />
      <path d="m12 12 8-8 2 2-2 2 2 2-3 3-2-2-2 2" />
    </>
  ),

  edit: (
    <>
      <path d="m16 4 4 4L9 19l-5 1 1-5z" />
      <path d="m14 6 4 4" />
    </>
  ),

  check: (
    <path d="m5 12 4 4L19 6" />
  ),

  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),

  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7h.01" />
    </>
  ),

  bookmark: (
    <path d="M6 4h12v17l-6-4-6 4z" />
  ),

  refresh: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5.6 9a7 7 0 0 1 11.7-2L20 12M4 12l2.7 5a7 7 0 0 0 11.7-2" />
    </>
  ),

  spark: (
    <>
      <path d="m12 2 1.8 7.2L21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-2.8z" />
    </>
  )
};

export default function AppIcon({
  name,
  size = 19,
  className
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
  }
