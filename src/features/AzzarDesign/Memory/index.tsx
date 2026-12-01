'use client';

import '../azzar-ds.css';

import { memo, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

type Kind = 'pref' | 'fact' | 'dec';

/** Fixture memory items, exactly the approved static page. TODO(wire). */
const ITEMS: { kind: Kind; n: number }[] = [
  { kind: 'pref', n: 1 },
  { kind: 'pref', n: 2 },
  { kind: 'fact', n: 3 },
  { kind: 'fact', n: 4 },
  { kind: 'dec', n: 5 },
];

const svgProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 2,
  viewBox: '0 0 24 24',
};

const IconSearch = () => (
  <svg aria-hidden {...svgProps} style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);
const IconLink = () => (
  <svg aria-hidden {...svgProps} style={{ color: 'var(--ds-text-2)', flex: 'none', height: 13, width: 13 }}>
    <path d="M10 14a5 5 0 0 0 7.1 0l2.1-2.1a5 5 0 0 0-7.1-7.1L11 5.9" />
    <path d="M14 10a5 5 0 0 0-7.1 0l-2.1 2.1a5 5 0 0 0 7.1 7.1L13 18.1" />
  </svg>
);
const IconChevron = () => (
  <svg aria-hidden {...svgProps} style={{ height: 13, width: 13 }}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
const IconMessage = () => (
  <svg aria-hidden {...svgProps} style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}>
    <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" />
  </svg>
);
const IconCheck = () => (
  <svg aria-hidden {...svgProps} style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);
const IconFile = () => (
  <svg aria-hidden {...svgProps} style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}>
    <path d="M6 2h8l4 4v16H6z" />
    <path d="M14 2v4h4" />
  </svg>
);

const AzzarMemory = memo(() => {
  const { t } = useTranslation('design');
  const [filter, setFilter] = useState<'all' | Kind>('all');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState('');

  const fire = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ITEMS.filter((it) => {
      if (filter !== 'all' && it.kind !== filter) return false;
      if (!needle) return true;
      const hay = `${t(`mm.i${it.n}`)} ${t(`mm.w${it.n}`)} ${t(`mm.src${it.n}`)}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [filter, q, t]);

  const chips: { key: 'all' | Kind; label: string }[] = [
    { key: 'all', label: t('mm.all') },
    { key: 'pref', label: t('mm.cpref') },
    { key: 'fact', label: t('mm.cfact') },
    { key: 'dec', label: t('mm.cdec') },
  ];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div
        className="ds-center ds-center--wide"
        style={{ display: 'grid', gap: 18, margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}
      >
        <div className="ds-page-head">
          <div className="grow">
            <h1 className="ds-h1">{t('mm.title')} </h1>
            <p className="pg-meta" style={{ margin: '6px 0 0' }}>
              {t('mm.sub')}
            </p>
          </div>
        </div>
        <section className="mm-hero">
          <div style={{ minWidth: 0 }}>
            <div className="pg-cap">{t('mm.latest')}</div>
            <div className="mm-hero-state">{t('mm.i6')}</div>
            <div className="mm-hero-meta">
              <span className="f-chip">{t('mm.k.dec')}</span>
              <span className="pg-meta">
                {t('mm.since')} {t('mm.s6')}
              </span>
              <span className="pg-meta">{t('mm.src6')}</span>
            </div>
          </div>
          <button className="mm-hero-act" onClick={() => fire(t('mm.ctoast'))} type="button">
            <span>{t('mm.correct')}</span>
            <IconChevron />
          </button>
        </section>
        <div className="mm-grid">
          <div className="stack" style={{ gap: 12, minWidth: 0 }}>
            <div className="mm-toolbar">
              <div className="rowline" style={{ gap: 8 }}>
                {chips.map((c) => (
                  <button
                    className={`chip${filter === c.key ? ' on' : ''}`}
                    key={c.key}
                    onClick={() => setFilter(c.key)}
                    type="button"
                  >
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
              <div className="mm-search">
                <IconSearch />
                <input onChange={(e) => setQ(e.target.value)} placeholder={t('mm.search')} value={q} />
              </div>
            </div>
            <div className="mm-list">
              {visible.map((it) => (
                <article className="mm-card" data-k={it.kind} key={it.n}>
                  <div className="rowline" style={{ flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                    <div className="rowline" style={{ flexWrap: 'nowrap', gap: 9 }}>
                      <span className="f-chip mm-kind">{t(`mm.k.${it.kind}`)}</span>
                    </div>
                    <span className="pg-cap" style={{ whiteSpace: 'nowrap' }}>
                      {t('mm.since')} {t(`mm.s${it.n}`)}
                    </span>
                  </div>
                  <div className="mm-state">{t(`mm.i${it.n}`)}</div>
                  <p className="mm-why">{t(`mm.w${it.n}`)}</p>
                  <div className="mm-foot">
                    <IconLink />
                    <span className="pg-cap">{t(`mm.src${it.n}`)}</span>
                    <button
                      className="ds-btn--ghost"
                      onClick={() => fire(t('mm.toast'))}
                      style={{ fontSize: 12, height: 28, marginInlineStart: 'auto', padding: '0 11px' }}
                      type="button"
                    >
                      <span>{t('mm.forget')}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {visible.length === 0 ? <p className="pg-meta">{t('mm.none')}</p> : null}
          </div>
          <div className="stack">
            <section className="ds-panel">
              <div className="pg-panel-h">
                <span className="pg-panel-t">{t('mm.useT')}</span>
              </div>
              <div className="gridfix" style={{ gap: 12 }}>
                {[1, 2, 3].map((n) => (
                  <div className="uline" key={n}>
                    <span className="pg-strong" style={{ flex: 1, minWidth: 0 }}>
                      {t(`mm.u${n}`)}
                    </span>
                    <span className="pg-cap" style={{ whiteSpace: 'nowrap' }}>
                      {t(`mm.u${n}v`)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
            <section className="ds-panel">
              <div className="pg-panel-h">
                <span className="pg-panel-t">{t('mm.keepT')}</span>
              </div>
              <div className="gridfix" style={{ gap: 9 }}>
                {[IconMessage, IconCheck, IconFile].map((Ic, i) => (
                  <div className="rowline" key={i} style={{ flexWrap: 'nowrap', gap: 9 }}>
                    <Ic />
                    <span className="pg-meta">{t(`mm.keep${i + 1}`)}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="ds-panel">
              <div className="pg-panel-h">
                <span className="pg-panel-t">{t('mm.howT')}</span>
              </div>
              <p className="pg-meta" style={{ margin: 0 }}>
                {t('mm.howB')}
              </p>
            </section>
          </div>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarMemory.displayName = 'AzzarMemory';

export default AzzarMemory;
