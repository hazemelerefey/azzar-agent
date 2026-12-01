import { memo, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

/** Approved status figures (stFig) and chips (stChip). The only status
 *  vocabulary allowed in the design; do not invent others. Plain JSX, the
 *  same SVG children as the approved figures. */
const ST_FIG: Record<string, ReactNode> = {
  accepted: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.2 12.3 L11 15 L16 9.2" />
    </>
  ),
  approval: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.4" />
    </>
  ),
  created: <path d="M19.5 9.3 A8 8 0 1 1 13.4 4.1" />,
  declined: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.6 15.4 L15.4 8.6" />
    </>
  ),
  delivered: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="17.7" cy="6.3" fill="currentColor" r="1.9" stroke="none" />
    </>
  ),
  input: (
    <>
      <path d="M16.6 18.6 A8 8 0 1 0 7.4 18.6" />
      <path d="M12 15.2 V18.4" />
    </>
  ),
  progress: <circle className="stm-crawl" cx="12" cy="12" r="8" strokeDasharray="4.4 2.78" />,
  stopped: (
    <>
      <path d="M19.3 15.4 A8 8 0 0 1 4.7 15.4" />
      <path d="M4.7 8.6 A8 8 0 0 1 19.3 8.6" />
    </>
  ),
};

export const StFig = memo<{ id: string; size?: number }>(({ id, size = 15 }) => (
  <svg
    aria-hidden
    className="stm"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    style={{ height: size, width: size }}
    viewBox="0 0 24 24"
  >
    {ST_FIG[id] || null}
  </svg>
));

StFig.displayName = 'StFig';

export const StChip = memo<{ id: string; size?: number }>(({ id, size = 15 }) => {
  const { t } = useTranslation('design');
  return (
    <span className="stc">
      <StFig id={id} size={size} />
      <span>{t(`st.${id}`)}</span>
    </span>
  );
});

StChip.displayName = 'StChip';
