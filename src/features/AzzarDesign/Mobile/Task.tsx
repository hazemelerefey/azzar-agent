'use client';

import '../azzar-ds.css';
import './ds-mobile-task.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine-task.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under mbd.* in
   design.json and every lookup goes through P. */
const P = 'mbd.';

export const AzzarMobileTask = memo(function AzzarMobileTask() {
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
    root.querySelectorAll('[data-dg]').forEach((el) => {
      el.textContent = dgf(el.getAttribute('data-dg') || '');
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


<div className="st-page stpg-mb">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="mb-shell">
 <div className="mb-top"><button className="mb-back" aria-label="Back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '18px', height: '18px' }}><path d="M14 6l-6 6 6 6" /></svg></button><span className="mb-backt" data-i18n="back">{t('mbd.back')}</span><span className="sp2"></span></div>
 <h1 className="mb-h1" data-i18n="title">{t('mbd.title')}</h1>
 <p className="mb-tmeta"><span id="tst"></span><span data-i18n="meta">{t('mbd.meta')}</span></p>
 <p className="mb-tcost"><b data-i18n="cost">{t('mbd.cost')}</b> <span data-i18n="egp">{t('mbd.egp')}</span></p>
 <div className="mb-draft">
  <div className="mb-draft-h"><b data-i18n="draftT">{t('mbd.draftT')}</b><span className="prov"><span className="azzar-badge" style={{ width: '16px', height: '16px', display: 'inline-block' }}><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR" style={{ width: '100%', height: '100%', display: 'block' }}><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span data-i18n="prov">{t('mbd.prov')}</span></span></div>
  <p data-i18n="draftB">{t('mbd.draftB')}</p>
  <p className="mb-ain" data-i18n="aiNote">{t('mbd.aiNote')}</p>
 </div>
 <div className="mb-okcard" id="okcard" hidden><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><div><b data-i18n="approved">{t('mbd.approved')}</b><span data-i18n="approvedD">{t('mbd.approvedD')}</span></div></div>
 <div className="mb-actions" id="tactions">
  <button className="mb-act pri" id="appr" data-i18n="approve">{t('mbd.approve')}</button>
  <button className="mb-act" id="decl" data-i18n="decline">{t('mbd.decline')}</button>
 </div>
</div>
</div>

    </div>
  );
});

export default AzzarMobileTask;
