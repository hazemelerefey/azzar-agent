'use client';

import '../azzar-ds.css';
import './ds-mobile-home.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine-home.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under mbh.* in
   design.json and every lookup goes through P. */
const P = 'mbh.';

export const AzzarMobileHome = memo(function AzzarMobileHome() {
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
    /* Approved apply() also refreshes digit spans with Arabic-Indic digits under AR;
       replicated here so in-app language toggles match the approved engine's set(). */
    const dgf = (v: string) =>
      i18nRef.current.ar()
        ? v.replace(/[0-9]/g, (ch) => '٠١٢٣٤٥٦٧٨٩'[+ch]).replace(/([٠-٩])\.([٠-٩])/g, '$1٫$2')
        : v;
    const bc = root.querySelector('.mb-bell .cnt');
    if (bc && bc.textContent === '3') bc.textContent = dgf('3');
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

<div className="st-page stpg-mb">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="mb-shell">
 <div className="mb-top"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span><span className="sp2"></span><button className="mb-bell" aria-label="Notifications"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 1.8 6.4 1.8 6.4H4.2S6 14.5 6 9.5" /><path d="M10 19.5a2.2 2.2 0 0 0 4 0" /></svg><span className="cnt">3</span></button></div>
 <h1 className="mb-hi"><span data-i18n="hi">{t('mbh.hi')}</span> </h1>
 <p className="mb-date" data-i18n="date">{t('mbh.date')}</p>
 <div className="mb-comp"><textarea data-i18n-ph="compPh" placeholder={t('mbh.compPh')}></textarea>
  <div className="mb-comp-f"><span className="mb-model" data-i18n="model">{t('mbh.model')}</span><button className="mb-send" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" /></svg></button></div></div>
 <h2 className="mb-sec" data-i18n="need">{t('mbh.need')}</h2>
 <div className="mb-need">
  <div className="mb-ncard"><span id="st1"></span><b data-i18n="n1">{t('mbh.n1')}</b><span className="mb-nm" data-i18n="n1m">{t('mbh.n1m')}</span>
   <div className="mb-na"><button className="mb-btn pri" data-i18n="approve">{t('mbh.approve')}</button><button className="mb-btn" data-i18n="review">{t('mbh.review')}</button></div></div>
  <div className="mb-ncard"><span id="st2"></span><b data-i18n="n2">{t('mbh.n2')}</b><span className="mb-nm" data-i18n="n2m">{t('mbh.n2m')}</span>
   <div className="mb-na"><button className="mb-btn pri" data-i18n="answer">{t('mbh.answer')}</button></div></div>
 </div>
 <h2 className="mb-sec" data-i18n="recent">{t('mbh.recent')}</h2>
 <div id="rtlist"></div>
 <nav className="mb-tabs"><button className="mb-tab on" data-tab="home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11l8-6 8 6v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" /></svg><span data-i18n="tb.home">{t('mbh.tb.home')}</span></button><button className="mb-tab" data-tab="tasks"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="6.5" height="16" rx="1.5" /><rect x="13.5" y="4" width="6.5" height="10" rx="1.5" /></svg><span data-i18n="tb.tasks">{t('mbh.tb.tasks')}</span></button><button className="mb-tab" data-tab="mk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" /></svg><span data-i18n="tb.mk">{t('mbh.tb.mk')}</span></button><button className="mb-tab" data-tab="agents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19.5c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5" /><circle cx="16.5" cy="9.5" r="2.5" /><path d="M16 14.6c2.3.2 4 1.7 4.5 4.4" /></svg><span data-i18n="tb.agents">{t('mbh.tb.agents')}</span></button><button className="mb-tab" data-tab="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M5 7h14M5 12h14M5 17h14" /></svg><span data-i18n="tb.menu">{t('mbh.tb.menu')}</span></button></nav>
</div>
</div>

    </div>
  );
});

export default AzzarMobileHome;
