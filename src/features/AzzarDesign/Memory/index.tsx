'use client';

import '../azzar-ds.css';
import './ds-memory.css';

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


const AzzarMemory = memo(() => {
  const { t } = useTranslation('design');
  const [filter, setFilter] = useState<'all' | Kind>('all');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState('');

  const fire = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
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
    <>
      <div className="ds-center ds-center--wide">
        <div style={{ display: 'grid', gap: 18 }}>
        <div className="ds-page-head">
          <div className="grow">
            <h1 className="ds-h1">
              <span>{t('mm.title')}</span>{' '}
            </h1>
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
          <button className="mm-hero-act" type="button" onClick={() => fire(t('mm.ctoast'))}>
            <span>{t('mm.correct')}</span>
            <svg className="i" style={{ height: 13, width: 13 }}><use href="#i-chevron-right" /></svg>
          </button>
        </section>
        <div className="mm-grid">
          <div className="stack" style={{ gap: 12, minWidth: 0 }}>
            <div className="mm-toolbar">
              <div className="rowline" id="mmf" style={{ gap: 8 }}>
                {chips.map((c) => (
                  <button
                    className={`chip${filter === c.key ? ' on' : ''}`}
                    key={c.key}
                    type="button"
                    onClick={() => setFilter(c.key)}
                  >
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
              <div className="mm-search">
                <svg className="i" style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}><use href="#i-search" /></svg>
                <input id="mq" placeholder={t('mm.search')} value={q} onChange={(e) => setQ(e.target.value)} />
              </div>
            </div>
            <div className="mm-list" id="mmg">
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
                    <svg className="i" style={{ color: 'var(--ds-text-2)', flex: 'none', height: 13, width: 13 }}><use href="#i-link" /></svg>
                    <span className="pg-cap">{t(`mm.src${it.n}`)}</span>
                    <button
                      className="ds-btn--ghost"
                      style={{ fontSize: 12, height: 28, marginInlineStart: 'auto', padding: '0 11px' }}
                      type="button"
                      onClick={() => fire(t('mm.toast'))}
                    >
                      <span>{t('mm.forget')}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {visible.length === 0 ? <p className="pg-meta" id="mmnone">{t('mm.none')}</p> : null}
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
                {['i-message', 'i-check', 'i-file'].map((ic, i) => (
                  <div className="rowline" key={ic} style={{ flexWrap: 'nowrap', gap: 9 }}>
                    <svg className="i" style={{ color: 'var(--ds-text-2)', flex: 'none', height: 14, width: 14 }}>
                      <use href={`#${ic}`} />
                    </svg>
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
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} id="toast" role="status">
        {toast}
      </div>
      <svg aria-hidden="true" style={{ display: 'none' }}>
        <defs>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </symbol>
          <symbol id="i-link" viewBox="0 0 24 24">
            <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
          </symbol>
          <symbol id="i-chevron-right" viewBox="0 0 24 24">
            <path d="M9 6l6 6-6 6" />
          </symbol>
          <symbol id="i-message" viewBox="0 0 24 24">
            <path d="M4 5h16v11H9l-5 4z" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M5 12l5 5 9-10" />
          </symbol>
          <symbol id="i-file" viewBox="0 0 24 24">
            <path d="M7 3h7l5 5v13H7z" />
            <path d="M14 3v5h5M10 13h6M10 17h6" />
          </symbol>
        </defs>
      </svg>
    </>
  );
});

AzzarMemory.displayName = 'AzzarMemory';

export default AzzarMemory;
