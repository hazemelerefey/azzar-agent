'use client';

import '../azzar-ds.css';

import { Fragment, memo, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const CheckIcon = () => (
  <svg
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    style={{ height: 13, width: 13 }}
    viewBox="0 0 24 24"
  >
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);

const SearchIcon = () => (
  <svg
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    style={{ height: 14, width: 14 }}
    viewBox="0 0 24 24"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

const FEAT_ART = (
  <svg className="mk-art mk-art--lg" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="10" y="20" width="44" height="26" rx="7" stroke="currentColor" strokeWidth="1.8" opacity=".75"/><path d="M22 46v10l10-10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" opacity=".75"/><path d="M18 30h28M18 38h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M60 33h16" stroke="currentColor" strokeWidth="1.9"/><path d="M76 33l-6-5M76 33l-6 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><rect x="50" y="58" width="34" height="26" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".55"/><path d="M57 67h20M57 74h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/></svg>
);

type Cat = 'all' | 'marketing' | 'sales' | 'finance' | 'support';

const CARD_META: { bodyKey: string; cat: Cat; nameKey: string }[] = [
  { bodyKey: 'mk.a5d', cat: 'support', nameKey: 'mk.a5' },
  { bodyKey: 'mk.a1d', cat: 'marketing', nameKey: 'mk.a1' },
  { bodyKey: 'mk.a2d', cat: 'marketing', nameKey: 'mk.a2' },
  { bodyKey: 'mk.a3d', cat: 'sales', nameKey: 'mk.a3' },
  { bodyKey: 'mk.a4d', cat: 'finance', nameKey: 'mk.a4' },
  { bodyKey: 'mk.a6d', cat: 'marketing', nameKey: 'mk.a6' },
  { bodyKey: 'mk.a7d', cat: 'finance', nameKey: 'mk.a7' },
  { bodyKey: 'mk.a8d', cat: 'marketing', nameKey: 'mk.a8' },
];

const AzzarMarketplace = memo(() => {
  const { t } = useTranslation('design');
  const [cat, setCat] = useState<Cat>('all');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState('');

  const gate = () => {
    setToast(t('mk.toast'));
    setTimeout(() => setToast(''), 2200);
  };

const cardsJsx = [
    (
      <article key={0} className="mk-card mk-card--wide" data-cat="support"><div className="mk-artband"><svg className="mk-art mk-art--lg" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="8" y="24" width="30" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" opacity=".4"/><rect x="13" y="39" width="30" height="18" rx="3" stroke="currentColor" strokeWidth="1.7" opacity=".65"/><rect x="18" y="54" width="30" height="18" rx="3" stroke="currentColor" strokeWidth="1.9"/><path d="M52 32h12M58 32l-5-4M58 32l-5 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity=".55"/><path d="M52 63h12M58 63l-5-4M58 63l-5 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><rect x="68" y="22" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.7" opacity=".55"/><rect x="68" y="53" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.9"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a5')}</h3><span className="mk-dept">{t('mk.a5c')}</span><p className="mk-card-body">{t('mk.a5d')}</p></div><div className="mk-card-side"><div className="mk-side"><span className="mk-side-k">{t('mk.sTasks')}</span><span className="mk-side-v">31</span></div><div className="mk-side"><span className="mk-side-k">{t('mk.sSpend')}</span><span className="mk-side-v">7.40<i>{t('mk.egp')}</i></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></div></article>
    ),
    (
      <article key={1} className="mk-card" data-cat="marketing"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="16" y="14" width="42" height="56" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M24 28h18M24 37h26M24 46h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M24 56h22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/><rect x="64" y="52" width="6" height="18" rx="1.5" fill="currentColor" opacity=".4"/><rect x="74" y="44" width="6" height="26" rx="1.5" fill="currentColor" opacity=".65"/><rect x="84" y="34" width="6" height="36" rx="1.5" fill="currentColor"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a1')}</h3><span className="mk-dept">{t('mk.a1c')}</span></div><p className="mk-card-body">{t('mk.a1d')}</p><div className="mk-card-stats"><span><b>14</b><span>{t('mk.tasks')}</span></span><span><b>12.50</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><span className="mk-inst"><CheckIcon /><span>{t('mk.installed')}</span></span><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={2} className="mk-card" data-cat="marketing"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="12" y="18" width="34" height="46" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M20 30h18M20 39h20M20 48h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M58 26l24 12-24 12z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round"/><path d="M58 62h28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".5"/><path d="M64 57v10M74 57v10M84 57v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".5"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a2')}</h3><span className="mk-dept">{t('mk.a2c')}</span></div><p className="mk-card-body">{t('mk.a2d')}</p><div className="mk-card-stats"><span><b>9</b><span>{t('mk.tasks')}</span></span><span><b>15.00</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={3} className="mk-card" data-cat="sales"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="10" y="20" width="44" height="26" rx="7" stroke="currentColor" strokeWidth="1.8" opacity=".75"/><path d="M22 46v10l10-10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" opacity=".75"/><path d="M18 30h28M18 38h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M60 33h16" stroke="currentColor" strokeWidth="1.9"/><path d="M76 33l-6-5M76 33l-6 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><rect x="50" y="58" width="34" height="26" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".55"/><path d="M57 67h20M57 74h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a3')}</h3><span className="mk-dept">{t('mk.a3c')}</span></div><p className="mk-card-body">{t('mk.a3d')}</p><div className="mk-card-stats"><span><b>22</b><span>{t('mk.tasks')}</span></span><span><b>11.20</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={4} className="mk-card" data-cat="finance"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="20" y="10" width="44" height="64" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M28 22h20M28 31h26M28 40h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M28 54h18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/><circle cx="70" cy="64" r="14" stroke="currentColor" strokeWidth="1.9"/><path d="M63 64l5 5 9-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a4')}</h3><span className="mk-dept">{t('mk.a4c')}</span></div><p className="mk-card-body">{t('mk.a4d')}</p><div className="mk-card-stats"><span><b>6</b><span>{t('mk.tasks')}</span></span><span><b>9.80</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={5} className="mk-card" data-cat="marketing"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="10" y="20" width="30" height="56" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M17 32h14M17 41h18M17 50h11M17 59h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><rect x="56" y="20" width="30" height="56" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M63 32h16M63 41h14M63 50h18M63 59h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M43 42h10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><path d="M53 42l-5-4M53 42l-5 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><path d="M53 54h-10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/><path d="M43 54l5-4M43 54l5 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a6')}</h3><span className="mk-dept">{t('mk.a6c')}</span></div><p className="mk-card-body">{t('mk.a6d')}</p><div className="mk-card-stats"><span><b>18</b><span>{t('mk.tasks')}</span></span><span><b>10.60</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={6} className="mk-card" data-cat="finance"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="14" y="16" width="52" height="62" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M22 30h16M22 39h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".45"/><path d="M22 62l10-12 8 7 14-18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><rect x="70" y="46" width="6" height="32" rx="1.5" fill="currentColor" opacity=".4"/><rect x="80" y="36" width="6" height="42" rx="1.5" fill="currentColor" opacity=".75"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a7')}</h3><span className="mk-dept">{t('mk.a7c')}</span></div><p className="mk-card-body">{t('mk.a7d')}</p><div className="mk-card-stats"><span><b>11</b><span>{t('mk.tasks')}</span></span><span><b>8.60</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.install')}</span></button><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
    (
      <article key={7} className="mk-card" data-cat="marketing"><div className="mk-artband"><svg className="mk-art" viewBox="0 0 96 96" fill="none" aria-hidden><rect x="12" y="20" width="72" height="60" rx="4" stroke="currentColor" strokeWidth="1.8" opacity=".7"/><path d="M12 34h72" stroke="currentColor" strokeWidth="1.6" opacity=".5"/><path d="M30 20v-6M66 20v-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity=".55"/><rect x="20" y="42" width="16" height="12" rx="2" fill="currentColor" opacity=".25"/><rect x="40" y="42" width="16" height="12" rx="2" fill="currentColor" opacity=".55"/><rect x="60" y="42" width="16" height="12" rx="2" fill="currentColor"/><rect x="20" y="60" width="16" height="12" rx="2" fill="currentColor" opacity=".25"/><rect x="40" y="60" width="16" height="12" rx="2" fill="currentColor" opacity=".25"/></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a8')}</h3><span className="mk-dept">{t('mk.a8c')}</span></div><p className="mk-card-body">{t('mk.a8d')}</p><div className="mk-card-stats"><span><b>7</b><span>{t('mk.tasks')}</span></span><span><b>14.20</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><span className="mk-inst"><CheckIcon /><span>{t('mk.installed')}</span></span><button className="mk-btn" onClick={gate} type="button"><span>{t('mk.details')}</span></button></div></article>
    ),
  ];
  const visibleIdx = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return CARD_META.map((c, i) => ({ c, i })).filter(({ c }) => {
      if (cat !== 'all' && c.cat !== cat) return false;
      if (!needle) return true;
      return t(c.nameKey).toLowerCase().includes(needle) || t(c.bodyKey).toLowerCase().includes(needle);
    });
  }, [cat, q, t]);

  const chips: { key: Cat; label: string }[] = [
    { key: 'all', label: t('mk.chipAll') },
    { key: 'marketing', label: t('mk.a1c') },
    { key: 'sales', label: t('mk.a3c') },
    { key: 'finance', label: t('mk.a4c') },
    { key: 'support', label: t('mk.a5c') },
  ];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="mk-page">
          <div className="ds-page-head">
            <div className="grow">
              <h1 className="ds-h1">{t('mk.title')} </h1>
              <p className="mk-sub">{t('mk.sub')}</p>
            </div>
          </div>
          <section className="mk-top">
            <article className="mk-feat">
              <div className="mk-feat-head">
                {FEAT_ART}
                <div style={{ minWidth: 0 }}>
                  <div className="mk-feat-top">
                    <span className="mk-tag">{t('mk.featTag')}</span>
                    <span className="mk-dept">{t('mk.a3c')}</span>
                  </div>
                  <h2 className="mk-feat-name">{t('mk.a3')}</h2>
                </div>
              </div>
              <p className="mk-feat-body">{t('mk.featBody')}</p>
              <div className="mk-specs">
                <div className="mk-spec">
                  <span className="mk-spec-k">{t('mk.sTasks')}</span>
                  <span className="mk-spec-v">22</span>
                </div>
                <div className="mk-spec">
                  <span className="mk-spec-k">{t('mk.sSpend')}</span>
                  <span className="mk-spec-v">
                    11.20<i>{t('mk.egp')}</i>
                  </span>
                </div>
                <div className="mk-spec">
                  <span className="mk-spec-k">{t('mk.sUse')}</span>
                  <span className="mk-spec-v">
                    3<i>{t('mk.depts')}</i>
                  </span>
                </div>
              </div>
              <div className="mk-act">
                <button className="mk-btn mk-btn--ink" onClick={gate} type="button">
                  <span>{t('mk.install')}</span>
                </button>
                <button className="mk-btn" onClick={gate} type="button">
                  <span>{t('mk.details')}</span>
                </button>
              </div>
            </article>
            <aside className="mk-how">
              <div className="mk-how-h">{t('mk.howT')}</div>
              {[1, 2, 3].map((n) => (
                <div className="mk-how-row" key={n}>
                  <span className="mk-how-k">{t(`mk.how${n}k`)}</span>
                  <span className="mk-how-v">{t(`mk.how${n}v`)}</span>
                </div>
              ))}
            </aside>
          </section>
          <div className="mk-bar">
            <div className="mk-chips" role="group">
              {chips.map((c) => (
                <button
                  aria-pressed={cat === c.key}
                  className="mk-chip"
                  key={c.key}
                  onClick={() => setCat(c.key)}
                  type="button"
                >
                  <span>{c.label}</span>
                </button>
              ))}
            </div>
            <label className="mk-search">
              <SearchIcon />
              <input
                aria-label={t('mk.ph')}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('mk.ph')}
                value={q}
              />
            </label>
          </div>
          <div className="pg-panel-h" style={{ margin: 0 }}>
            <span className="pg-panel-t">{t('mk.cat')}</span>
            <span className="pg-cap">{t('mk.count')}</span>
          </div>
          <section className="mk-grid">{visibleIdx.map(({ c, i }) => <Fragment key={c.nameKey}>{cardsJsx[i]}</Fragment>)}</section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarMarketplace.displayName = 'AzzarMarketplace';

export default AzzarMarketplace;
