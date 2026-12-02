'use client';

import '../azzar-ds.css';
import './ds-analytics.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under ntf.* in
   design.json and every lookup goes through P. */
const P = 'anl.';

export const Analytics = memo(function Analytics() {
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
<div className="st-page ds-grain ds-aurora stpg-anl">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<div className="an-head"><h1 className="st-h1" style={{ margin: 0 }}><span data-i18n="h1">{t('anl.h1')}</span> </h1>
 <div className="an-range" id="range"><button className="an-r" data-r="7" data-i18n="r7">{t('anl.r7')}</button><button className="an-r on" data-r="30" data-i18n="r30">{t('anl.r30')}</button><button className="an-r" data-r="90" data-i18n="r90">{t('anl.r90')}</button></div></div>
<p className="st-sub" data-i18n="sub">{t('anl.sub')}</p>
<div className="an-kpis">
 <div className="an-kpi"><span data-i18n="k1">{t('anl.k1')}</span><b data-i18n="k1v">{t('anl.k1v')}</b></div>
 <div className="an-kpi"><span data-i18n="k2">{t('anl.k2')}</span><b><span data-i18n="k2v">{t('anl.k2v')}</span> <i data-i18n="egp">{t('anl.egp')}</i></b></div>
 <div className="an-kpi"><span data-i18n="k3">{t('anl.k3')}</span><b data-i18n="k3v">{t('anl.k3v')}</b></div>
 <div className="an-kpi"><span data-i18n="k4">{t('anl.k4')}</span><b><span data-i18n="k4v">{t('anl.k4v')}</span> <i data-i18n="egp">{t('anl.egp')}</i></b></div>
</div>
<div className="an-grid">
 <div className="an-card"><div className="an-ct" data-i18n="dailyT">{t('anl.dailyT')}</div><div id="anline"></div></div>
 <div className="an-card"><div className="an-ct" data-i18n="deptT">{t('anl.deptT')}</div><div id="anbars"></div></div>
 <div className="an-card"><div className="an-ct" data-i18n="statT">{t('anl.statT')}</div><div id="anstats" className="an-stats"></div></div>
</div>

</div>
</div>

    </div>
  );
});

export default Analytics;
