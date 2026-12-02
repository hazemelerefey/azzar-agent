'use client';

import '../azzar-ds.css';
import './ds-states.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under states.* in
   design.json and every lookup goes through P. */
const P = 'states.';

export const States = memo(function States() {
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

<div className="st-page ds-grain ds-aurora">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('states.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('states.sub')}</p>

<h2 className="st-sec" data-i18n="sLoad">{t('states.sLoad')}</h2>
<div className="st-grid">
 <div className="st-card"><div className="st-cap" data-i18n="capPage">{t('states.capPage')}</div>
  <div className="lc-page"><svg className="i sp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3a9 9 0 1 1-9 9" /></svg><span data-i18n="pageLoading">{t('states.pageLoading')}</span></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capBtn">{t('states.capBtn')}</div>
  <button className="ds-btn" disabled style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'auto', padding: '0 18px', height: '40px' }}><svg className="i sp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3a9 9 0 1 1-9 9" /></svg><span data-i18n="checking">{t('states.checking')}</span></button></div>
 <div className="st-card"><div className="st-cap" data-i18n="capSkel">{t('states.capSkel')}</div>
  <div className="lc-skelrow"><span className="lc-tile"></span><span className="lc-bars"><i style={{ width: '62%' }}></i><i style={{ width: '38%' }}></i></span></div>
  <div className="lc-skelrow"><span className="lc-tile"></span><span className="lc-bars"><i style={{ width: '55%' }}></i><i style={{ width: '30%' }}></i></span></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capList">{t('states.capList')}</div>
  <div className="lc-lines"><i style={{ width: '88%' }}></i><i style={{ width: '72%' }}></i><i style={{ width: '80%' }}></i></div></div>
 <div className="st-card wide"><div className="st-cap" data-i18n="capProg">{t('states.capProg')}</div>
  <div className="lc-prog"><span className="lc-prog-l"><span data-i18n="uploading">{t('states.uploading')}</span></span><span className="lc-track"><i id="progfill"></i></span><span className="lc-pct" id="progpct">0%</span></div></div>
</div>

<h2 className="st-sec" data-i18n="sErr">{t('states.sErr')}</h2>
<div className="st-grid">
 <div className="st-card"><div className="st-cap" data-i18n="capField">{t('states.capField')}</div>
  <label className="ds-label" htmlFor="k"><span data-i18n="apikey">{t('states.apikey')}</span></label>
  <input className="ds-input lc-bad" id="k" defaultValue="sk-9f2c-invalid" data-i18n-ph="keyPh" placeholder={t('states.keyPh')} />
  <p className="lc-err"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><span data-i18n="keyErr">{t('states.keyErr')}</span></p></div>
 <div className="st-card"><div className="st-cap" data-i18n="capBanner">{t('states.capBanner')}</div>
  <div className="lc-banner"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l16 16" /><path d="M8.5 11a7 7 0 0 1 5-1.2M12 7.5c2.2 0 4.3.8 5.9 2.1M3.6 9.6A11 11 0 0 1 7 7.7" /><path d="M12 16.6v.2" /></svg><span data-i18n="banner">{t('states.banner')}</span><button className="ds-btn ds-btn--quiet lc-mini" id="retry" data-i18n="retry">{t('states.retry')}</button></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capWarn">{t('states.capWarn')}</div>
  <div className="lc-warn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><span data-i18n="warn">{t('states.warn')}</span></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capToast">{t('states.capToast')}</div>
  <button className="ds-btn ds-btn--quiet" id="toastbtn" data-i18n="showToast">{t('states.showToast')}</button>
  <div className="lc-toast" id="toast" role="status"><span data-i18n="toast">{t('states.toast')}</span><button className="lc-toast-r" id="toastretry" data-i18n="toastRetry">{t('states.toastRetry')}</button></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capFull">{t('states.capFull')}</div>
  <div className="lc-full"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><b data-i18n="wentWrong">{t('states.wentWrong')}</b><span data-i18n="wentWrongD">{t('states.wentWrongD')}</span><span className="lc-full-a"><button className="ds-btn ds-btn--quiet lc-mini" data-i18n="tryAgain">{t('states.tryAgain')}</button><button className="lc-link" data-i18n="getHelp">{t('states.getHelp')}</button></span></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="cap404">{t('states.cap404')}</div>
  <div className="lc-full"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><b data-i18n="nf">{t('states.nf')}</b><span data-i18n="nfD">{t('states.nfD')}</span><span className="lc-full-a"><a className="ds-btn ds-btn--quiet lc-mini" href="home-standalone.html" data-i18n="goHome">{t('states.goHome')}</a></span></div></div>
 <div className="st-card wide"><div className="st-cap" data-i18n="capTaskSt">{t('states.capTaskSt')}</div>
  <div className="lc-chips" id="stchips"></div></div>
</div>

<h2 className="st-sec" data-i18n="sEmpty">{t('states.sEmpty')}</h2>
<div className="st-grid">
 <div className="st-card"><div className="st-cap" data-i18n="capEmptyBell">{t('states.capEmptyBell')}</div>
  <div className="lc-full"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 1.8 6.4 1.8 6.4H4.2S6 14.5 6 9.5" /><path d="M10 19.5a2.2 2.2 0 0 0 4 0" /></svg><b data-i18n="noNotif">{t('states.noNotif')}</b><span data-i18n="noNotifD">{t('states.noNotifD')}</span></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capEmptySearch">{t('states.capEmptySearch')}</div>
  <div className="lc-full"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg><b><span data-i18n="noRes">{t('states.noRes')}</span> "q4 plan"</b><span data-i18n="noResD">{t('states.noResD')}</span></div></div>
</div>
</div>
</div>

    </div>
  );
});

export default States;
