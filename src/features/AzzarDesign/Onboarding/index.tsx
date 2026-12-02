'use client';

import '../azzar-ds.css';
import './ds-onboarding.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under auOnboard.* in
   design.json and every lookup goes through P. */
const P = 'auOnboard.';

export const Onboarding = memo(function Onboarding() {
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
      t: (k: string) => i18nRef.current.t(P + k),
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
<div className="au-page ds-grain ds-aurora wz">
<button aria-label="Switch language" className="ds-icon-btn au-lang" id="langbtn">عربي</button>
<div className="au-card">
<div className="au-brand"><span className="azzar-badge azzar-badge--lg"><svg aria-label="AZZAR" role="img" viewBox="0 0 256 256"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="26" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<div className="wz-steps" id="steps">
 <div className="wz-step on" data-s="1"><i /><span data-i18n="st1">{t('auOnboard.st1')}</span></div>
 <div className="wz-step" data-s="2"><i /><span data-i18n="st2">{t('auOnboard.st2')}</span></div>
 <div className="wz-step" data-s="3"><i /><span data-i18n="st3">{t('auOnboard.st3')}</span></div>
</div>
<div id="p1">
 <h1 className="wz-h1"><span data-i18n="h1a">{t('auOnboard.h1a')}</span> </h1>
 <p className="wz-sub" data-i18n="suba">{t('auOnboard.suba')}</p>
 <div className="wz-field"><label className="ds-label" htmlFor="ws"><span data-i18n="wsname">{t('auOnboard.wsname')}</span></label><input className="ds-input" id="ws" type="text" defaultValue="Cairo Workshop" /></div>
</div>
<div hidden id="p2">
 <h1 className="wz-h1"><span data-i18n="h1b">{t('auOnboard.h1b')}</span></h1>
 <p className="wz-sub" data-i18n="subb">{t('auOnboard.subb')}</p>
 <div className="wz-field"><textarea className="ds-textarea" data-i18n-ph="taskPh" id="ft" placeholder={t('auOnboard.taskPh')} rows="3" />
 <div className="wz-chips"><button className="ds-chip ds-chip--quiet" data-chip="None" data-i18n="chip1">{t('auOnboard.chip1')}</button><button className="ds-chip ds-chip--quiet" data-chip="None" data-i18n="chip2">{t('auOnboard.chip2')}</button><button className="ds-chip ds-chip--quiet" data-chip="None" data-i18n="chip3">{t('auOnboard.chip3')}</button></div></div>
</div>
<div hidden id="p3">
 <div className="wz-done"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" style={{ width: '44px', height: '44px', color: 'var(--ds-success)' }} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg>
 <h1 className="wz-h1" style={{ justifyContent: 'center' }}><span data-i18n="h1c">{t('auOnboard.h1c')}</span></h1>
 <p className="wz-sub" data-i18n="subc">{t('auOnboard.subc')}</p>
 <a className="ds-btn au-btn" href="home-standalone.html" style={{ width: '100%', textDecoration: 'none' }}><span data-i18n="gohome">{t('auOnboard.gohome')}</span></a>
 </div>
</div>
<div className="wz-foot" id="foot">
 <button hidden className="ds-btn ds-btn--quiet wz-back" data-i18n="back" id="back">{t('auOnboard.back')}</button>
 <button className="ds-btn" id="cont"><span data-i18n="cont">{t('auOnboard.cont')}</span></button>
</div>
<button className="au-link wz-skip" data-i18n="skip" id="skip">{t('auOnboard.skip')}</button>
</div>
</div>
    </div>
  );
});

export default Onboarding;
