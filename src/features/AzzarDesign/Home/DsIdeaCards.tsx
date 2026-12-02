import { memo } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * The approved AZZAR idea cards (azzar-00-home, .ds-card.idea with the inline
 * SVG illustrations) carrying the app's REAL suggestion copy and prompts:
 * the same dashboard.empty.* keys the legacy EmptySuggestions feeds its
 * onSelect with. Clicking a card hands the real prompt to the composer.
 * Legacy EmptySuggestions stays in the tree, unused by Home.
 */

interface DsIdeaCardsProps {
  onSelect: (prompt: string) => void;
}

const SummarizeIllustration = (
  <svg
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.4"
    viewBox="0 0 160 92"
  >
    <rect
      height="78"
      rx="5"
      strokeOpacity=".3"
      transform="rotate(-7 76 47)"
      width="64"
      x="44"
      y="8"
    />
    <rect
      height="80"
      rx="5"
      strokeOpacity=".65"
      style={{ fill: 'var(--ds-ill-cut,#06070a)' }}
      width="64"
      x="56"
      y="6"
    />
    <path d="M66 34h44M66 42h40M66 50h44M66 58h28" strokeOpacity=".4" strokeWidth="3" />
    <path d="M66 22h20" strokeOpacity=".95" strokeWidth="3" />
  </svg>
);

const PlanIllustration = (
  <svg
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.4"
    viewBox="0 0 160 92"
  >
    <rect height="20" rx="10" strokeOpacity=".65" width="116" x="22" y="10" />
    <path d="M33 20l4 4 7-9" strokeOpacity=".95" />
    <path d="M54 20h62" strokeOpacity=".4" strokeWidth="3" />
    <rect height="20" rx="10" strokeOpacity=".45" width="116" x="22" y="36" />
    <path d="M33 46l4 4 7-9" strokeOpacity=".7" />
    <path d="M54 46h46" strokeOpacity=".35" strokeWidth="3" />
    <rect height="20" rx="10" strokeOpacity=".28" width="116" x="22" y="62" />
    <circle cx="38" cy="72" r="5" strokeOpacity=".5" />
    <path d="M54 72h34" strokeOpacity=".28" strokeWidth="3" />
  </svg>
);

const ResearchIllustration = (
  <svg
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.4"
    viewBox="0 0 160 92"
  >
    <circle
      cx="70"
      cy="42"
      r="24"
      strokeOpacity=".75"
      style={{ fill: 'var(--ds-ill-cut,#06070a)' }}
    />
    <path d="M88 60l24 22" strokeOpacity=".8" strokeWidth="3" />
    <path d="M54 38h32M54 48h20" strokeOpacity=".4" strokeWidth="3" />
    <circle cx="124" cy="20" fill="currentColor" fillOpacity=".7" r="4" stroke="none" />
    <circle cx="140" cy="48" fill="currentColor" fillOpacity=".45" r="3" stroke="none" />
    <path d="M124 20l16 28M124 20L96 30" strokeOpacity=".3" />
  </svg>
);

const cards = [
  { illustration: SummarizeIllustration, key: 'summarize' },
  { illustration: PlanIllustration, key: 'plan' },
  { illustration: ResearchIllustration, key: 'research' },
] as const;

const DsIdeaCards = memo<DsIdeaCardsProps>(({ onSelect }) => {
  const { t } = useTranslation('home');

  return (
    <div className="cards">
      {cards.map(({ illustration, key }) => (
        <button
          className="ds-card idea"
          key={key}
          type="button"
          onClick={() => onSelect(t(`dashboard.empty.${key}.prompt`))}
        >
          <div className="ds-card__media">{illustration}</div>
          <div className="ds-card__title">{t(`dashboard.empty.${key}.title`)}</div>
          <div className="ds-card__text">{t(`dashboard.empty.${key}.description`)}</div>
        </button>
      ))}
    </div>
  );
});

DsIdeaCards.displayName = 'DsIdeaCards';

export default DsIdeaCards;
