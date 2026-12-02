'use client';

import '../azzar-ds.css';
import './ds-agent-detail.css';

import { memo, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under ntf.* in
   design.json and every lookup goes through P. */
const P = 'agd.';

export const AgentDetail = memo(function AgentDetail() {
  const { i18n, t } = useTranslation('design');
  const rootRef = useRef<HTMLDivElement>(null);
  const i18nRef = useRef({ ar: () => false, t: (k: string) => k, lang: () => 'en' });
  i18nRef.current = {
    ar: () => i18n.language.startsWith('ar'),
    t,
    lang: () => (i18n.language.startsWith('ar') ? 'ar' : 'en'),
  };

  /* Approved apply(): fills data-i18n/-ph/-aria; replicated container-scoped
     with the page key prefix. */
  const apply = (root: HTMLElement) => {
    const tt = i18nRef.current.t;
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = tt(P + (el.getAttribute('data-i18n') || ''));
    });
    root.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      (el as HTMLInputElement).placeholder = tt(P + (el.getAttribute('data-i18n-ph') || ''));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', tt(P + (el.getAttribute('data-i18n-aria') || '')));
    });
    /* Approved apply() also flips the lang button label; replicated so in-app
       language toggles match the approved engine's set(). */
    const lb = root.querySelector('#langbtn');
    if (lb) lb.textContent = i18nRef.current.ar() ? 'EN' : 'عربي';
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const $ = (s: string, r?: ParentNode) => (r || root).querySelector(s);
    const $$ = (s: string, r?: ParentNode) => Array.from((r || root).querySelectorAll(s));
    const I18N = {
      ar: () => i18nRef.current.ar(),
      t: (k: string) => (k.startsWith('st.') ? i18nRef.current.t(k) : i18nRef.current.t(P + k)),
      lang: () => i18nRef.current.lang(),
      apply: () => apply(root),
      set: (l: string) => {
        if (l !== i18nRef.current.lang()) i18n.changeLanguage(l);
        else apply(root);
      },
    };
    const toast = () => {};
    /* Approved order: the i18n apply runs BEFORE the engine, so engine init
       (e.g. signup score()) wins over the static markup's data-i18n values. */
    apply(root);
    const run = new Function('$', '$$', 'I18N', 'toast', engineSrc);
    run($, $$, I18N, toast);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lang = i18n.language;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    apply(root);
    document.dispatchEvent(new CustomEvent('lang'));
     
  }, [lang]);

  return (
    <div className="azzar-ds" ref={rootRef}>
<div className="st-page ds-grain ds-aurora stpg-agd">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<Link className="ad-back" to="/my-agents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px' }}><path d="M14 6l-6 6 6 6" /></svg><span data-i18n="back">{t('agd.back')}</span></Link>
<div className="ad-head">
 <span className="ad-tile">CS</span>
 <div className="ad-ht"><h1 className="st-h1" style={{ margin: 0 }}><span data-i18n="h1">{t('agd.h1')}</span> </h1>
 <span className="ad-meta"><span data-i18n="role">{t('agd.role')}</span>, <span data-i18n="dept">{t('agd.dept')}</span></span>
 <span className="ad-meta2" data-i18n="reports">{t('agd.reports')}</span></div>
 <span className="ad-st" id="adst"></span>
</div>
<div className="ad-grid">
 <div className="ad-main">
  <div className="ad-card ad-now"><div className="ad-ct" data-i18n="nowT">{t('agd.nowT')}</div><p data-i18n="nowB">{t('agd.nowB')}</p></div>
  <div className="ad-card"><div className="ad-ct" data-i18n="recentT">{t('agd.recentT')}</div><div id="adrecent"></div></div>
 </div>
 <div className="ad-side">
  <div className="ad-card ad-stats">
   <div className="ad-stat"><span data-i18n="s1">{t('agd.s1')}</span><b data-i18n="s1v">{t('agd.s1v')}</b></div>
   <div className="ad-stat"><span data-i18n="s2">{t('agd.s2')}</span><b><span data-i18n="s2v">{t('agd.s2v')}</span> <i data-i18n="egp">{t('agd.egp')}</i></b></div>
   <div className="ad-stat"><span data-i18n="s3">{t('agd.s3')}</span><b><span data-i18n="s3v">{t('agd.s3v')}</span> <i data-i18n="egp">{t('agd.egp')}</i></b></div>
   <div className="ad-limit"><span className="ad-ll"><span data-i18n="limit">{t('agd.limit')}</span></span><span className="ad-lv" data-i18n="limitV">{t('agd.limitV')}</span><span className="ad-ltrack"><i style={{ width: '70%' }}></i></span></div>
  </div>
  <div className="ad-card"><div className="ad-ct" data-i18n="toolsT">{t('agd.toolsT')}</div>
   <div className="ad-tools"><span data-i18n="tool1">{t('agd.tool1')}</span><span data-i18n="tool2">{t('agd.tool2')}</span></div></div>
  <div className="ad-card"><div className="ad-ct" data-i18n="instT">{t('agd.instT')}</div><p className="ad-inst" data-i18n="instB">{t('agd.instB')}</p></div>
  <button className="ds-btn ds-btn--quiet" id="pausebtn" style={{ width: '100%' }}><span data-i18n="pause">{t('agd.pause')}</span></button>
 </div>
</div>
</div>
</div>

    </div>
  );
});

export default AgentDetail;
