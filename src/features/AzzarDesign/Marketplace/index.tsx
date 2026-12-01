'use client';

import '../azzar-ds.css';
import './ds-marketplace.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg } from '../format';

export const Marketplace = memo(function Marketplace() {
  const { i18n, t } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [toast, setToast] = useState('');
  const fire = (msg: string) => {
    setToast(msg);
    window.clearTimeout((fire as { t?: number }).t);
    (fire as { t?: number }).t = window.setTimeout(() => setToast(''), 1800);
  };
  /* Approved behavior: a card shows when the active category matches and the
     search term appears anywhere in the card text. */
  const show = (c: string, keys: string[]) => {
    if (cat !== 'all' && c !== cat) return false;
    const term = q.trim().toLowerCase();
    if (!term) return true;
    const text = keys.map((k) => t(k)).join(' ').toLowerCase();
    return text.includes(term);
  };
  return (
    <>
<div className="ds-center ds-center--wide"><div className="mk-page">
 <div className="ds-page-head"><div className="grow"><h1 className="ds-h1"><span>{t('mk.title')}</span> </h1>
  <p className="mk-sub">{t('mk.sub')}</p></div></div>

 <section className="mk-top">
  <article className="mk-feat">
   <div className="mk-feat-head"><svg aria-hidden="true" className="mk-art mk-art--lg" fill="none" viewBox="0 0 96 96"><rect height="26" opacity=".75" rx="7" stroke="currentColor" strokeWidth="1.8" width="44" x="10" y="20" /><path d="M22 46v10l10-10" opacity=".75" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" /><path d="M18 30h28M18 38h18" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M60 33h16" stroke="currentColor" strokeWidth="1.9" /><path d="M76 33l-6-5M76 33l-6 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /><rect height="26" opacity=".55" rx="4" stroke="currentColor" strokeWidth="1.8" width="34" x="50" y="58" /><path d="M57 67h20M57 74h12" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
    <div style={{ minWidth: 0 }}><div className="mk-feat-top"><span className="mk-tag">{t('mk.featTag')}</span><span className="mk-dept">{t('mk.a3c')}</span></div>
     <h2 className="mk-feat-name">{t('mk.a3')}</h2></div></div>
   <p className="mk-feat-body">{t('mk.featBody')}</p>
   <div className="mk-specs">
    <div className="mk-spec"><span className="mk-spec-k">{t('mk.sTasks')}</span><span className="mk-spec-v">{dg('22', ar)}</span></div>
    <div className="mk-spec"><span className="mk-spec-k">{t('mk.sSpend')}</span><span className="mk-spec-v">{dg('11.20', ar)}<i>{t('mk.egp')}</i></span></div>
    <div className="mk-spec"><span className="mk-spec-k">{t('mk.sUse')}</span><span className="mk-spec-v">{dg('3', ar)}<i>{t('mk.depts')}</i></span></div>
   </div>
   <div className="mk-act"><button className="mk-btn mk-btn--ink" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button>
    <button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div>
  </article>
  <aside className="mk-how">
   <div className="mk-how-h">{t('mk.howT')}</div>
   <div className="mk-how-row"><span className="mk-how-k">{t('mk.how1k')}</span><span className="mk-how-v">{t('mk.how1v')}</span></div>
   <div className="mk-how-row"><span className="mk-how-k">{t('mk.how2k')}</span><span className="mk-how-v">{t('mk.how2v')}</span></div>
   <div className="mk-how-row"><span className="mk-how-k">{t('mk.how3k')}</span><span className="mk-how-v">{t('mk.how3v')}</span></div>
  </aside>
 </section>

 <div className="mk-bar">
  <div className="mk-chips" role="group">
   <button aria-pressed={cat === 'all'} className="mk-chip" data-cat="all" type="button" onClick={() => setCat('all')}><span>{t('mk.chipAll')}</span></button>
   <button aria-pressed={cat === 'marketing'} className="mk-chip" data-cat="marketing" type="button" onClick={() => setCat('marketing')}><span>{t('mk.a1c')}</span></button>
   <button aria-pressed={cat === 'sales'} className="mk-chip" data-cat="sales" type="button" onClick={() => setCat('sales')}><span>{t('mk.a3c')}</span></button>
   <button aria-pressed={cat === 'finance'} className="mk-chip" data-cat="finance" type="button" onClick={() => setCat('finance')}><span>{t('mk.a4c')}</span></button>
   <button aria-pressed={cat === 'support'} className="mk-chip" data-cat="support" type="button" onClick={() => setCat('support')}><span>{t('mk.a5c')}</span></button>
  </div>
  <label className="mk-search"><svg className="i"><use href="#i-search" /></svg><input aria-label={t('mk.ph')} id="mkq" placeholder={t('mk.ph')} value={q} onChange={(e) => setQ(e.target.value)} /></label>
 </div>

 <div className="pg-panel-h" style={{ margin: 0 }}><span className="pg-panel-t">{t('mk.cat')}</span><span className="pg-cap">{t('mk.count')}</span></div>
 <section className="mk-grid" id="mkgrid">
<article className="mk-card mk-card--wide" data-cat="support" hidden={!show('support', ['mk.a5','mk.a5c','mk.a5d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art mk-art--lg" fill="none" viewBox="0 0 96 96"><rect height="18" opacity=".4" rx="3" stroke="currentColor" strokeWidth="1.7" width="30" x="8" y="24" /><rect height="18" opacity=".65" rx="3" stroke="currentColor" strokeWidth="1.7" width="30" x="13" y="39" /><rect height="18" rx="3" stroke="currentColor" strokeWidth="1.9" width="30" x="18" y="54" /><path d="M52 32h12M58 32l-5-4M58 32l-5 4" opacity=".55" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /><path d="M52 63h12M58 63l-5-4M58 63l-5 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /><rect height="20" opacity=".55" rx="3" stroke="currentColor" strokeWidth="1.7" width="20" x="68" y="22" /><rect height="20" rx="3" stroke="currentColor" strokeWidth="1.9" width="20" x="68" y="53" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a5')}</h3><span className="mk-dept">{t('mk.a5c')}</span><p className="mk-card-body">{t('mk.a5d')}</p></div><div className="mk-card-side"><div className="mk-side"><span className="mk-side-k">{t('mk.sTasks')}</span><span className="mk-side-v">{dg('31', ar)}</span></div><div className="mk-side"><span className="mk-side-k">{t('mk.sSpend')}</span><span className="mk-side-v">{dg('7.40', ar)}<i>{t('mk.egp')}</i></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></div></article>
<article className="mk-card" data-cat="marketing" hidden={!show('marketing', ['mk.a1','mk.a1c','mk.a1d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="56" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="42" x="16" y="14" /><path d="M24 28h18M24 37h26M24 46h14" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M24 56h22" stroke="currentColor" strokeLinecap="round" strokeWidth="2.6" /><rect fill="currentColor" height="18" opacity=".4" rx="1.5" width="6" x="64" y="52" /><rect fill="currentColor" height="26" opacity=".65" rx="1.5" width="6" x="74" y="44" /><rect fill="currentColor" height="36" rx="1.5" width="6" x="84" y="34" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a1')}</h3><span className="mk-dept">{t('mk.a1c')}</span></div><p className="mk-card-body">{t('mk.a1d')}</p><div className="mk-card-stats"><span><b>{dg('14', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('12.50', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><span className="mk-inst"><svg className="i"><use href="#i-check" /></svg><span>{t('mk.installed')}</span></span><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="marketing" hidden={!show('marketing', ['mk.a2','mk.a2c','mk.a2d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="46" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="34" x="12" y="18" /><path d="M20 30h18M20 39h20M20 48h12" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M58 26l24 12-24 12z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.9" /><path d="M58 62h28" opacity=".5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" /><path d="M64 57v10M74 57v10M84 57v10" opacity=".5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a2')}</h3><span className="mk-dept">{t('mk.a2c')}</span></div><p className="mk-card-body">{t('mk.a2d')}</p><div className="mk-card-stats"><span><b>{dg('9', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('15.00', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="sales" hidden={!show('sales', ['mk.a3','mk.a3c','mk.a3d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="26" opacity=".75" rx="7" stroke="currentColor" strokeWidth="1.8" width="44" x="10" y="20" /><path d="M22 46v10l10-10" opacity=".75" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" /><path d="M18 30h28M18 38h18" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M60 33h16" stroke="currentColor" strokeWidth="1.9" /><path d="M76 33l-6-5M76 33l-6 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /><rect height="26" opacity=".55" rx="4" stroke="currentColor" strokeWidth="1.8" width="34" x="50" y="58" /><path d="M57 67h20M57 74h12" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a3')}</h3><span className="mk-dept">{t('mk.a3c')}</span></div><p className="mk-card-body">{t('mk.a3d')}</p><div className="mk-card-stats"><span><b>{dg('22', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('11.20', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="finance" hidden={!show('finance', ['mk.a4','mk.a4c','mk.a4d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="64" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="44" x="20" y="10" /><path d="M28 22h20M28 31h26M28 40h16" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M28 54h18" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" /><circle cx="70" cy="64" r="14" stroke="currentColor" strokeWidth="1.9" /><path d="M63 64l5 5 9-10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a4')}</h3><span className="mk-dept">{t('mk.a4c')}</span></div><p className="mk-card-body">{t('mk.a4d')}</p><div className="mk-card-stats"><span><b>{dg('6', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('9.80', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="marketing" hidden={!show('marketing', ['mk.a6','mk.a6c','mk.a6d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="56" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="30" x="10" y="20" /><path d="M17 32h14M17 41h18M17 50h11M17 59h16" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><rect height="56" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="30" x="56" y="20" /><path d="M63 32h16M63 41h14M63 50h18M63 59h12" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M43 42h10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /><path d="M53 42l-5-4M53 42l-5 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /><path d="M53 54h-10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /><path d="M43 54l5-4M43 54l5 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a6')}</h3><span className="mk-dept">{t('mk.a6c')}</span></div><p className="mk-card-body">{t('mk.a6d')}</p><div className="mk-card-stats"><span><b>{dg('18', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('10.60', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="finance" hidden={!show('finance', ['mk.a7','mk.a7c','mk.a7d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="62" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="52" x="14" y="16" /><path d="M22 30h16M22 39h24" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M22 62l10-12 8 7 14-18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" /><rect fill="currentColor" height="32" opacity=".4" rx="1.5" width="6" x="70" y="46" /><rect fill="currentColor" height="42" opacity=".75" rx="1.5" width="6" x="80" y="36" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a7')}</h3><span className="mk-dept">{t('mk.a7c')}</span></div><p className="mk-card-body">{t('mk.a7d')}</p><div className="mk-card-stats"><span><b>{dg('11', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('8.60', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.install')}</span></button><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
<article className="mk-card" data-cat="marketing" hidden={!show('marketing', ['mk.a8','mk.a8c','mk.a8d'])}><div className="mk-artband"><svg aria-hidden="true" className="mk-art" fill="none" viewBox="0 0 96 96"><rect height="60" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="72" x="12" y="20" /><path d="M12 34h72" opacity=".5" stroke="currentColor" strokeWidth="1.6" /><path d="M30 20v-6M66 20v-6" opacity=".55" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /><rect fill="currentColor" height="12" opacity=".25" rx="2" width="16" x="20" y="42" /><rect fill="currentColor" height="12" opacity=".55" rx="2" width="16" x="40" y="42" /><rect fill="currentColor" height="12" rx="2" width="16" x="60" y="42" /><rect fill="currentColor" height="12" opacity=".25" rx="2" width="16" x="20" y="60" /><rect fill="currentColor" height="12" opacity=".25" rx="2" width="16" x="40" y="60" /></svg></div><div className="mk-card-id"><h3 className="mk-card-name">{t('mk.a8')}</h3><span className="mk-dept">{t('mk.a8c')}</span></div><p className="mk-card-body">{t('mk.a8d')}</p><div className="mk-card-stats"><span><b>{dg('7', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('14.20', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div><div className="mk-card-foot"><span className="mk-inst"><svg className="i"><use href="#i-check" /></svg><span>{t('mk.installed')}</span></span><button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.details')}</span></button></div></article>
 </section>
 <section className="mk-roster">
  <div className="mk-roster-h"><span className="pg-panel-t">{t('mk.rosterT')}</span><span className="pg-cap">{t('mk.rosterC')}</span></div>
  <div className="mk-rrow"><svg aria-hidden="true" className="mk-art mk-art--sm" fill="none" viewBox="0 0 96 96"><rect height="56" opacity=".7" rx="4" stroke="currentColor" strokeWidth="1.8" width="42" x="16" y="14" /><path d="M24 28h18M24 37h26M24 46h14" opacity=".45" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M24 56h22" stroke="currentColor" strokeLinecap="round" strokeWidth="2.6" /><rect fill="currentColor" height="18" opacity=".4" rx="1.5" width="6" x="64" y="52" /><rect fill="currentColor" height="26" opacity=".65" rx="1.5" width="6" x="74" y="44" /><rect fill="currentColor" height="36" rx="1.5" width="6" x="84" y="34" /></svg>
   <div className="mk-rname"><span className="pg-strong">{t('mk.a1')}</span><span className="mk-dept" style={{ justifySelf: 'start' }}>{t('mk.a1c')}</span></div>
   <div className="mk-rnum"><span><b>{dg('14', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('12.50', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div>
   <button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.manage')}</span></button></div>
  <div className="mk-rrow"><svg aria-hidden="true" className="mk-art mk-art--sm" fill="none" viewBox="0 0 96 96"><rect height="18" opacity=".4" rx="3" stroke="currentColor" strokeWidth="1.7" width="30" x="8" y="24" /><rect height="18" opacity=".65" rx="3" stroke="currentColor" strokeWidth="1.7" width="30" x="13" y="39" /><rect height="18" rx="3" stroke="currentColor" strokeWidth="1.9" width="30" x="18" y="54" /><path d="M52 32h12M58 32l-5-4M58 32l-5 4" opacity=".55" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /><path d="M52 63h12M58 63l-5-4M58 63l-5 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" /><rect height="20" opacity=".55" rx="3" stroke="currentColor" strokeWidth="1.7" width="20" x="68" y="22" /><rect height="20" rx="3" stroke="currentColor" strokeWidth="1.9" width="20" x="68" y="53" /></svg>
   <div className="mk-rname"><span className="pg-strong">{t('mk.a8')}</span><span className="mk-dept" style={{ justifySelf: 'start' }}>{t('mk.a8c')}</span></div>
   <div className="mk-rnum"><span><b>{dg('7', ar)}</b><span>{t('mk.tasks')}</span></span><span><b>{dg('14.20', ar)}</b><i>{t('mk.egp')}</i> <span>{t('mk.perTask')}</span></span></div>
   <button className="mk-btn" type="button" onClick={() => fire(t('mk.toast'))}><span>{t('mk.manage')}</span></button></div>
 </section>
 
</div></div>
      <div aria-live="polite" className={toast ? 'ds-toast show' : 'ds-toast'} id="toast" role="status">
        {toast}
      </div>
      <svg aria-hidden style={{ display: 'none' }}>
        <defs>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M5 12l5 5 9-10" />
          </symbol>
        </defs>
      </svg>
    </>
  );
});

export default Marketplace;
