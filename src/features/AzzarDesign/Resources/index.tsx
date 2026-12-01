'use client';

import '../azzar-ds.css';

import { Fragment, memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const UploadIcon = () => (
  <svg
    aria-hidden
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    style={{ height: 15, width: 15 }}
    viewBox="0 0 24 24"
  >
    <path d="M12 16V4M6 10l6-6 6 6" />
    <path d="M4 20h16" />
  </svg>
);

type FType = 'all' | 'pdf' | 'docx' | 'xlsx' | 'csv' | 'zip';

/** Fixture file metadata, exactly the approved static page. TODO(wire). */
const CARD_META: { nameKey: string; type: FType }[] = [
  { nameKey: 'rs.f6', type: 'csv' },
  { nameKey: 'rs.f5', type: 'pdf' },
  { nameKey: 'rs.f4', type: 'xlsx' },
  { nameKey: 'rs.f3', type: 'zip' },
  { nameKey: 'rs.f2', type: 'docx' },
  { nameKey: 'rs.f1', type: 'pdf' },
];

const AzzarResources = memo(() => {
  const { t } = useTranslation('design');
  const [filter, setFilter] = useState<FType>('all');
  const [toast, setToast] = useState('');

  const fire = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

const cardsJsx = [
    (
      <article key="rs.f6" className="fl-card" role="link" tabIndex={0} data-t="csv"><div className="fl-art" style="--c:var(--ds-info)"><svg viewBox="0 0 96 96" fill="none"><rect x="10" y="22" width="76" height="48" rx="4" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M26 22v48" stroke="var(--ink)" strokeWidth="1" opacity=".35"/><path d="M16 30h5M16 39h5M16 48h5M16 57h5" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" opacity=".45"/><path d="M32 30h12M32 39h14M32 48h10M32 57h13" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" opacity=".75"/><path d="M50 30h14M50 39h16M50 48h12M50 57h15" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" opacity=".75"/><path d="M70 30h9M70 39h9M70 48h7M70 57h9" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" opacity=".75"/><path d="M47 33.4v-2.2M47 42.4v-2.2M47 51.4v-2.2M47 60.4v-2.2M67 33.4v-2.2M67 42.4v-2.2M67 51.4v-2.2M67 60.4v-2.2" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" opacity=".5"/><rect x="10" y="74" width="26" height="12.4" rx="2.6" fill="var(--ink)"/><text x="23.0" y="82.9" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="7.2" fontWeight="700" letterSpacing=".5" fill="var(--ds-surface)">CSV</text></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f6')}</h3><p className="fl-desc">{t('rs.z6')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>CSV</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s6')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n6')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v1</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r6')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u6')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d4')}</span></div></div></article>
    ),
    (
      <article key="rs.f5" className="fl-card" role="link" tabIndex={0} data-t="pdf"><div className="fl-art" style="--c:var(--ds-text)"><svg viewBox="0 0 96 96" fill="none"><path d="M20 11h31l15 15v56a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V15a4 4 0 0 1 4-4Z" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M51 11v11a4 4 0 0 0 4 4h11" fill="var(--ds-surface)" stroke="var(--edge)" strokeWidth="1.5" strokeLinejoin="round"/><rect x="22" y="20" width="38" height="40" rx="2" fill="none" stroke="var(--edge)" strokeWidth="1.1" opacity=".7"/><path d="M27 27h16" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round"/><path d="M27 34h26M27 40h26M27 46h20M27 52h23" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" opacity=".55"/><rect x="24" y="65" width="24" height="12.4" rx="2.6" fill="var(--ink)"/><text x="36.0" y="73.9" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="7.2" fontWeight="700" letterSpacing=".5" fill="var(--ds-surface)">PDF</text><path d="M54 71h8" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" opacity=".4"/></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f5')}</h3><p className="fl-desc">{t('rs.z5')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>PDF</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s5')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n5')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v3</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r5')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u5')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d3')}</span></div></div></article>
    ),
    (
      <article key="rs.f4" className="fl-card" role="link" tabIndex={0} data-t="xlsx"><div className="fl-art" style="--c:var(--ds-info)"><svg viewBox="0 0 96 96" fill="none"><rect x="10" y="20" width="76" height="52" rx="4" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M15 20h66a4 4 0 0 1 4 4v7H10v-7a4 4 0 0 1 5-4Z" fill="var(--ink)" opacity=".16"/><path d="M10 31h76" stroke="var(--ink)" strokeWidth="1.6" opacity=".7"/><path d="M10 44h76M10 57h76M34 20v52M58 20v52" stroke="var(--ink)" strokeWidth="1" opacity=".4"/><path d="M16 26h12M40 26h12M64 26h14" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" opacity=".75"/><path d="M16 37h10M16 50h8M16 63h11M40 37h9M40 50h11M40 63h9M64 37h13M64 50h9M64 63h13" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" opacity=".5"/><path d="M10 72h30v9a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4v-9" fill="none" stroke="var(--edge)" strokeWidth="1.4"/><rect x="10" y="72" width="26" height="13" rx="3" fill="var(--ink)"/><text x="23" y="81.2" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="7" fontWeight="700" letterSpacing=".4" fill="var(--ds-surface)">XLSX</text></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f4')}</h3><p className="fl-desc">{t('rs.z4')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>XLSX</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s4')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n4')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v7</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r4')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u4')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d2')}</span></div></div></article>
    ),
    (
      <article key="rs.f3" className="fl-card" role="link" tabIndex={0} data-t="zip"><div className="fl-art" style="--c:var(--ds-text)"><svg viewBox="0 0 96 96" fill="none"><rect x="30" y="12" width="50" height="52" rx="4" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.4" transform="rotate(-7 55 38)"/><rect x="24" y="16" width="50" height="52" rx="4" fill="var(--paper-2)" stroke="var(--edge)" strokeWidth="1.4" transform="rotate(-3 49 42)"/><path d="M20 26h44a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V30a4 4 0 0 1 4-4Z" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M20 26h10a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V30a4 4 0 0 1 4-4Z" fill="var(--ink)" opacity=".14"/><path d="M30 33v4M30 41v4M30 49v4M30 57v4M30 65v4M30 73v4" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" opacity=".8"/><rect x="26" y="33" width="8" height="5" rx="1.6" fill="var(--ink)" opacity=".85"/><path d="M46 36h12M46 45h14M46 54h10M46 63h12" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" opacity=".55"/><rect x="44" y="68" width="24" height="12.4" rx="2.6" fill="var(--ink)"/><text x="56.0" y="76.9" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="7.2" fontWeight="700" letterSpacing=".5" fill="var(--ds-surface)">ZIP</text></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f3')}</h3><p className="fl-desc">{t('rs.z3')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>ZIP</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s3')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n3')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v1</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r3')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u3')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d1')}</span></div></div></article>
    ),
    (
      <article key="rs.f2" className="fl-card" role="link" tabIndex={0} data-t="docx"><div className="fl-art" style="--c:var(--ds-text)"><svg viewBox="0 0 96 96" fill="none"><path d="M20 11h31l15 15v56a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V15a4 4 0 0 1 4-4Z" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M51 11v11a4 4 0 0 0 4 4h11" fill="var(--ds-surface)" stroke="var(--edge)" strokeWidth="1.5" strokeLinejoin="round"/><path d="M23 22h22" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round"/><path d="M23 31h40" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" opacity=".45"/><path d="M27 39h36M27 45h36M27 51h30" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" opacity=".8"/><path d="M23 57h2.6" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round"/><path d="M23 63h24" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" opacity=".5"/><rect x="24" y="68" width="30" height="12.4" rx="2.6" fill="var(--ink)"/><text x="39.0" y="76.9" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="6.6" fontWeight="700" letterSpacing=".5" fill="var(--ds-surface)">DOCX</text></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f2')}</h3><p className="fl-desc">{t('rs.z2')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>DOCX</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s2')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n2')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v2</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r2')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u2')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d1')}</span></div></div></article>
    ),
    (
      <article key="rs.f1" className="fl-card" role="link" tabIndex={0} data-t="pdf"><div className="fl-art" style="--c:var(--ds-text)"><svg viewBox="0 0 96 96" fill="none"><path d="M20 11h31l15 15v56a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V15a4 4 0 0 1 4-4Z" fill="var(--paper)" stroke="var(--edge)" strokeWidth="1.7"/><path d="M51 11v11a4 4 0 0 0 4 4h11" fill="var(--ds-surface)" stroke="var(--edge)" strokeWidth="1.5" strokeLinejoin="round"/><rect x="22" y="20" width="38" height="40" rx="2" fill="none" stroke="var(--edge)" strokeWidth="1.1" opacity=".7"/><path d="M27 27h16" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round"/><path d="M27 34h26M27 40h26M27 46h20M27 52h23" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" opacity=".55"/><rect x="24" y="65" width="24" height="12.4" rx="2.6" fill="var(--ink)"/><text x="36.0" y="73.9" textAnchor="middle" fontFamily="Inter,system-ui,sans-serif" fontSize="7.2" fontWeight="700" letterSpacing=".5" fill="var(--ds-surface)">PDF</text><path d="M54 71h8" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" opacity=".4"/></svg></div><div className="fl-body"><h3 className="fl-name">{t('rs.f1')}</h3><p className="fl-desc">{t('rs.z1')}</p><dl className="fl-specs"><div><dt>{t('rs.kFormat')}</dt><dd>PDF</dd></div><div><dt>{t('rs.kSize')}</dt><dd>{t('rs.s1')}</dd></div><div><dt>{t('rs.kInside')}</dt><dd>{t('rs.n1')}</dd></div><div><dt>{t('rs.kVer')}</dt><dd>v4</dd></div><div><dt>{t('rs.kRead')}</dt><dd>{t('rs.r1')}</dd></div><div><dt>{t('rs.kUpd')}</dt><dd>{t('rs.u1')}</dd></div></dl><div className="fl-foot"><span className="fl-dept">{t('rs.d1')}</span></div></div></article>
    ),
  ];
  const chips: { key: FType; label: string }[] = [
    { key: 'all', label: t('rs.all') },
    { key: 'pdf', label: t('PDF') },
    { key: 'docx', label: t('DOCX') },
    { key: 'xlsx', label: t('XLSX') },
    { key: 'csv', label: t('CSV') },
    { key: 'zip', label: t('ZIP') },
  ];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div
        className="ds-center ds-center--wide"
        style={{ display: 'grid', gap: 20, margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}
      >
        <div className="ds-page-head">
          <div className="grow">
            <h1 className="ds-h1">{t('rs.title')} </h1>
            <p className="pg-meta" style={{ margin: '6px 0 0' }}>
              {t('rs.sub')}
            </p>
          </div>
          <button
            className="ds-btn"
            onClick={() => fire(t('rs.uploadToast'))}
            style={{ height: 40, padding: '0 18px' }}
            type="button"
          >
            <UploadIcon />
            <span>{t('rs.upload')}</span>
          </button>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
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
          <div className="fl-grid">
            {CARD_META.map((c, i) =>
              filter === 'all' || c.type === filter ? <Fragment key={c.nameKey}>{cardsJsx[i]}</Fragment> : null,
            )}
          </div>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarResources.displayName = 'AzzarResources';

export default AzzarResources;
