import React from "react";

// Lightweight stroke icon set. Each icon accepts className and size.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ size = 24, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconWeb = (p) => (
  <Svg {...base} {...p}>
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </Svg>
);

export const IconMarketing = (p) => (
  <Svg {...base} {...p}>
    <path d="M3 11v3a1 1 0 0 0 1 1h2l4 4a1 1 0 0 0 1.7-.7V5.7A1 1 0 0 0 10 5L6 9H4a1 1 0 0 0-1 1Z" />
    <path d="M15 9a5 5 0 0 1 0 6M17.5 6.5a9 9 0 0 1 0 11" />
  </Svg>
);

export const IconSchools = (p) => (
  <Svg {...base} {...p}>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" />
    <path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5" />
  </Svg>
);

export const IconDocs = (p) => (
  <Svg {...base} {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6M9 13h6M9 17h6" />
  </Svg>
);

export const IconCheck = ({ size = 24, ...p }) => (
  <Svg {...base} strokeWidth={2.4} size={size} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Svg>
);

export const IconArrow = ({ size = 24, ...p }) => (
  <Svg {...base} strokeWidth={2} size={size} {...p}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </Svg>
);

export const IconExternal = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path d="M15 3h6v6M10 14 21 3" />
  </Svg>
);

export const IconMail = ({ size = 24, ...p }) => (
  <Svg {...base} strokeWidth={1.8} size={size} {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </Svg>
);

export const IconPin = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Svg>
);

export const IconClock = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </Svg>
);

export const IconChat = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
  </Svg>
);

export const IconSpark = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <path d="m12 2 3.1 6.3L22 9.3l-5 4.8 1.2 6.9-6.2-3.3-6.2 3.3L7 14.1 2 9.3l6.9-1L12 2Z" />
  </Svg>
);

export const IconBolt = ({ size = 24, ...p }) => (
  <Svg {...base} size={size} {...p}>
    <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
  </Svg>
);

export const IconAlert = ({ size = 24, ...p }) => (
  <Svg {...base} strokeWidth={2} size={size} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v4M12 16h.01" />
  </Svg>
);

// Map Supabase `icon` column values to components
export const serviceIcons = {
  web: IconWeb,
  marketing: IconMarketing,
  schools: IconSchools,
  docs: IconDocs,
};