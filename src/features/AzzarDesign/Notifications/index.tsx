'use client';

import '../azzar-ds.css';
import './ds-notifications.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under ntf.* in
   design.json and every lookup goes through P. */
const P = 'ntf.';

export const Notifications = memo(function Notifications() {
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

<div className="st-page ds-grain ds-aurora stpg-ntf">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('ntf.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('ntf.sub')}</p>
<div className="nt-back"></div>
<aside className="nt-tray">
 <div className="nt-head"><b><span data-i18n="notif">{t('ntf.notif')}</span> <span className="nt-cnt" id="ntcnt">3</span></b><button className="nt-mark" id="markall" data-i18n="markAll">{t('ntf.markAll')}</button></div>
 <div className="nt-g" data-i18n="gNew">{t('ntf.gNew')}</div>
 <div className="nt-item un" data-un="1"><span className="nt-unbar"></span><span className="nt-ic warn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg></span><div className="nt-tx"><b data-i18n="i1t">{t('ntf.i1t')}</b><span data-i18n="i1b">{t('ntf.i1b')}</span><span className="nt-row"><button className="nt-act" data-i18n="i1a">{t('ntf.i1a')}</button><span className="nt-time" data-i18n="i1time">{t('ntf.i1time')}</span></span></div></div>
 <div className="nt-item un" data-un="1"><span className="nt-unbar"></span><span className="nt-ic warn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg></span><div className="nt-tx"><b data-i18n="i2t">{t('ntf.i2t')}</b><span data-i18n="i2b">{t('ntf.i2b')}</span><span className="nt-row"><button className="nt-act" data-i18n="i2a">{t('ntf.i2a')}</button><span className="nt-time" data-i18n="i2time">{t('ntf.i2time')}</span></span></div></div>
 <div className="nt-item un" data-un="1"><span className="nt-unbar"></span><span className="nt-ic warn2"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg></span><div className="nt-tx"><b data-i18n="i3t">{t('ntf.i3t')}</b><span data-i18n="i3b">{t('ntf.i3b')}</span><span className="nt-row"><span className="nt-time" data-i18n="i3time">{t('ntf.i3time')}</span></span></div></div>
 <div className="nt-g" data-i18n="gEarlier">{t('ntf.gEarlier')}</div>
 <div className="nt-item"><span className="nt-ic ok"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg></span><div className="nt-tx"><b data-i18n="i4t">{t('ntf.i4t')}</b><span data-i18n="i4b">{t('ntf.i4b')}</span><span className="nt-row"><button className="nt-act" data-i18n="i4a">{t('ntf.i4a')}</button><span className="nt-time" data-i18n="i4time">{t('ntf.i4time')}</span></span></div></div>
 <div className="nt-item"><span className="nt-ic"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span></span><div className="nt-tx"><b data-i18n="i5t">{t('ntf.i5t')}</b><span data-i18n="i5b">{t('ntf.i5b')}</span><span className="nt-row"><span className="nt-time" data-i18n="i5time">{t('ntf.i5time')}</span></span></div></div>
 <button className="nt-all" data-i18n="viewAll">{t('ntf.viewAll')}</button>
</aside>
</div>
</div>

    </div>
  );
});

export default Notifications;
