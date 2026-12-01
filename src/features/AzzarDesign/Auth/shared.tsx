'use client';

import { memo } from 'react';

export const AuBrand = memo(() => (
  <div className="au-brand">
    <span className="azzar-badge azzar-badge--lg">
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
    <span className="azzar-wordmark">AZZAR</span>
  </div>
));
AuBrand.displayName = 'AuBrand';

export const CircleInfo = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.4v.2" />
  </svg>
);

export const CircleCheck = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.3l2.4 2.4 4.6-5.2" />
  </svg>
);

export const Eye = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <path d="M2.5 12C4.5 7.5 8 5 12 5s7.5 2.5 9.5 7c-2 4.5-5.5 7-9.5 7s-7.5-2.5-9.5-7z" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>
);
