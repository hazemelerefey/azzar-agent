'use client';

import '../../azzar-ds.css';
import '../ds-auth.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under auSignup.* in
   design.json and every lookup goes through P. */
const P = 'auSignup.';

export const Signup = memo(function Signup() {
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
<div className="au-page ds-grain ds-aurora">
<button aria-label="Switch language" className="ds-icon-btn au-lang" id="langbtn">عربي</button>
<div className="au-card">
<div className="au-brand"><span className="azzar-badge azzar-badge--lg"><svg aria-label="AZZAR" role="img" viewBox="0 0 256 256"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="26" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="au-h1"><span data-i18n="h1">{t('auSignup.h1')}</span> </h1>
<p className="au-sub" data-i18n="sub">{t('auSignup.sub')}</p>
<div className="au-field"><label className="ds-label" htmlFor="nm"><span data-i18n="name">{t('auSignup.name')}</span></label><input autoComplete="name" className="ds-input" data-i18n-ph="namePh" id="nm" placeholder={t('auSignup.namePh')} type="text" /></div>
<div className="au-field"><label className="ds-label" htmlFor="em"><span data-i18n="email">{t('auSignup.email')}</span></label><input autoComplete="email" className="ds-input" data-i18n-ph="emailPh" id="em" placeholder={t('auSignup.emailPh')} type="email" /></div>
<div className="au-field"><label className="ds-label" htmlFor="pw"><span data-i18n="pass">{t('auSignup.pass')}</span></label><div className="au-pass"><input autoComplete="new-password" className="ds-input" data-i18n-ph="passPh" id="pw" placeholder={t('auSignup.passPh')} type="password" /><button aria-label={t('auSignup.show')} className="au-eye" data-i18n-aria="show" id="eye"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M2.5 12C4.5 7.5 8 5 12 5s7.5 2.5 9.5 7c-2 4.5-5.5 7-9.5 7s-7.5-2.5-9.5-7z" /><circle cx="12" cy="12" r="2.6" /></svg></button></div>
<div className="au-meter" data-s="2" id="meter"><i /><i /><i /></div>
<p className="au-hint" data-i18n="strength2" id="shint">{t('auSignup.strength2')}</p></div>
<div className="au-field"><label className="ds-label"><span data-i18n="type">{t('auSignup.type')}</span></label>
<div aria-label="Account type" className="au-seg" role="group"><button aria-pressed="false" className="au-seg-b" data-i18n="personal" id="segP">{t('auSignup.personal')}</button><button aria-pressed="true" className="au-seg-b" data-i18n="business" id="segB">{t('auSignup.business')}</button></div>
<p className="au-hint" data-i18n="bizHint" id="bizhint">{t('auSignup.bizHint')}</p></div>
<button className="ds-btn au-btn" id="go"><span data-i18n="create">{t('auSignup.create')}</span></button>
<p className="au-hint" data-i18n="terms" style={{ textAlign: 'center', marginTop: '12px' }}>{t('auSignup.terms')}</p>
<p className="au-foot"><span data-i18n="have">{t('auSignup.have')}</span> <button className="au-link" data-i18n="login">{t('auSignup.login')}</button></p>
</div>
</div>
    </div>
  );
});

export default Signup;
