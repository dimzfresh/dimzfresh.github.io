import type { ReactNode } from 'react';

export const tints = {
  orange: 'linear-gradient(150deg,#FFA766 0%,#E8622C 100%)',
  coral: 'linear-gradient(150deg,#FF8FA0 0%,#E0476B 100%)',
  violet: 'linear-gradient(150deg,#AE92FF 0%,#6C4EDF 100%)',
  blue: 'linear-gradient(150deg,#7FAEFF 0%,#3B66E4 100%)',
  teal: 'linear-gradient(150deg,#62D8C2 0%,#1C9C84 100%)',
  green: 'linear-gradient(150deg,#98DB72 0%,#3C9C44 100%)',
  amber: 'linear-gradient(150deg,#FFD670 0%,#E19F27 100%)',
  graphite: 'linear-gradient(150deg,#55555F 0%,#1D1D23 100%)',
  mail: 'linear-gradient(180deg,#1E9BFF 0%,#1468F0 100%)',
  telegram: 'linear-gradient(180deg,#37BBFE 0%,#1E96D7 100%)',
} as const;
export type Tint = keyof typeof tints;

const Svg = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const icons = {
  services: (
    <Svg>
      <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z" />
      <path d="M4 8.5 12 13l8-4.5M12 13v7" />
    </Svg>
  ),
  messages: (
    <Svg>
      <path d="M20 11.5c0 3.9-3.6 7-8 7-1.1 0-2.2-.2-3.1-.6L4 19.5l1.4-3.6A6.6 6.6 0 0 1 4 11.5c0-3.9 3.6-7 8-7s8 3.1 8 7z" />
    </Svg>
  ),
  terminal: (
    <Svg>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="m7.5 10 3 2.5-3 2.5M13 15h4" />
    </Svg>
  ),
  notes: (
    <Svg>
      <path d="M6 3.5h9l4 4v13H6z" />
      <path d="M15 3.5v4h4M9 12h7M9 15.5h7M9 8.5h3" />
    </Svg>
  ),
  browser: (
    <Svg>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </Svg>
  ),
  readme: (
    <Svg>
      <path d="M8.5 5C6.5 5 6 6 6 7.5v2c0 1.2-.8 2-2 2.5 1.2.5 2 1.3 2 2.5v2C6 18 6.5 19 8.5 19M15.5 5c2 0 2.5 1 2.5 2.5v2c0 1.2.8 2 2 2.5-1.2.5-2 1.3-2 2.5v2c0 1.5-.5 2.5-2.5 2.5" />
    </Svg>
  ),
  mail: (
    <Svg>
      <rect x="3" y="6" width="18" height="12.5" rx="2.2" fill="#fff" stroke="none" />
      <path d="m3.6 7 8.4 6.3L20.4 7" stroke="#1E80F5" strokeWidth={1.6} />
    </Svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path
        fill="#fff"
        d="M4.3 11.6c4.6-2 7.7-3.3 9.2-4 4.4-1.8 5.3-2.1 5.9-2.1.1 0 .4 0 .6.2.2.1.2.3.2.4v.6c-.2 2.5-1.3 8.6-1.8 11.4-.2 1.2-.7 1.6-1.1 1.6-.9.1-1.6-.6-2.5-1.2l-3.5-2.4c-1.5-1-.5-1.6.3-2.5.2-.2 4.2-3.8 4.2-4.2 0 0 0-.2-.1-.3h-.3c-.1 0-2.6 1.6-7.4 4.9-.7.5-1.3.7-1.9.7-.6 0-1.8-.4-2.7-.7-1.1-.4-1.9-.5-1.9-1.1 0-.3.5-.6 1.3-1z"
      />
    </svg>
  ),
  turnkey: (
    <Svg>
      <path d="M12 3.5c3 2 4.5 5 4.5 8.5l-2 4h-5l-2-4c0-3.5 1.5-6.5 4.5-8.5z" />
      <circle cx="12" cy="10" r="1.6" />
      <path d="M9.5 16 8 20l4-1.5L16 20l-1.5-4" />
    </Svg>
  ),
  audit: (
    <Svg>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5 5M8 12V10M10.5 12V8.5M13 12v-2.5" />
    </Svg>
  ),
  advisor: (
    <Svg>
      <path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-.6c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z" />
    </Svg>
  ),
  ai: (
    <Svg>
      <path d="M11 3.5 12.6 8 17 9.6 12.6 11.2 11 15.7 9.4 11.2 5 9.6 9.4 8zM18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8z" />
    </Svg>
  ),
  codeAudit: (
    <Svg>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" />
    </Svg>
  ),
  mobile: (
    <Svg>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.8" />
      <path d="M10.5 5.5h3M11 18.5h2" />
    </Svg>
  ),
  web: (
    <Svg>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18M6.5 6.8h.01M9 6.8h.01" />
    </Svg>
  ),
  integrations: (
    <Svg>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
      <circle cx="4.5" cy="16" r=".6" />
      <circle cx="19.5" cy="8" r=".6" />
    </Svg>
  ),
  design: (
    <Svg>
      <path d="m12 3.5 6 9-6 8-6-8z" />
      <path d="M12 3.5v8.5M9.5 14.5h5" />
    </Svg>
  ),
  growth: (
    <Svg>
      <path d="M4 18.5h16M5 15l4.5-4.5 3 3L19 7M15 7h4v4" />
    </Svg>
  ),
} as const;
export type IconName = keyof typeof icons;
