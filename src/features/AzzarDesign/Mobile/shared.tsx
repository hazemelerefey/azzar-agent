'use client';

import { memo } from 'react';

export const Badge = ({ size = 28 }: { size?: number }) => (
  <span className="azzar-badge azzar-badge--lg" style={{ height: size, width: size }}>
    <svg aria-label="AZZAR" role="img" viewBox="0 0 256 256">
      <circle className="azz-av-bg" cx="128" cy="128" r="112" />
      <path
        className="azz-av-st"
        d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="26"
      />
      <circle className="azz-av-dot" cx="52" cy="172" r="17" />
    </svg>
  </span>
);

export const BellBtn = ({ count }: { count: string }) => (
  <button aria-label="Notifications" className="mb-bell" type="button">
    <svg
      className="i"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      <path d="M6 9.5a6 6 0 0 1 12 0c0 5 1.8 6.4 1.8 6.4H4.2S6 14.5 6 9.5" />
      <path d="M10 19.5a2.2 2.2 0 0 0 4 0" />
    </svg>
    <span className="cnt">{count}</span>
  </button>
);

const TABS = [
  {
    icon: <path d="M4 11l8-6 8 6v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" />,
    id: 'home',
  },
  {
    icon: (
      <>
        <rect height="16" rx="1.5" width="6.5" x="4" y="4" />
        <rect height="10" rx="1.5" width="6.5" x="13.5" y="4" />
      </>
    ),
    id: 'tasks',
  },
  {
    icon: (
      <>
        <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
        <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
      </>
    ),
    id: 'mk',
  },
  {
    icon: (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3.5 19.5c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5" />
        <circle cx="16.5" cy="9.5" r="2.5" />
        <path d="M16 14.6c2.3.2 4 1.7 4.5 4.4" />
      </>
    ),
    id: 'agents',
  },
  {
    icon: <path d="M5 7h14M5 12h14M5 17h14" />,
    id: 'menu',
  },
] as const;

export const MobileTabs = memo(
  ({ active, labels }: { active: string; labels: Record<string, string> }) => (
    <nav className="mb-tabs">
      {TABS.map((tab) => (
        <button className={`mb-tab${active === tab.id ? ' on' : ''}`} key={tab.id} type="button">
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
            viewBox="0 0 24 24"
          >
            {tab.icon}
          </svg>
          <span>{labels[tab.id]}</span>
        </button>
      ))}
    </nav>
  ),
);
MobileTabs.displayName = 'MobileTabs';
