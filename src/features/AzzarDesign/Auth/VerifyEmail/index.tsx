'use client';

import '../../azzar-ds.css';
import '../ds-auth.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under auVerify.* in
   design.json and every lookup goes through P. */
const P = 'auVerify.';

export const VerifyEmail = memo(function VerifyEmail() {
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
<h1 className="au-h1"><span data-i18n="h1">{t('auVerify.h1')}</span> </h1>
<p className="au-sub" data-i18n="sub">{t('auVerify.sub')}</p>
<div className="au-otp" id="otp"><input aria-label="digit 1" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="4" /><input aria-label="digit 2" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="2" /><input aria-label="digit 3" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="8" /><input aria-label="digit 4" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="" /><input aria-label="digit 5" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="" /><input aria-label="digit 6" autoComplete="one-time-code" inputMode="numeric" maxLength="1" defaultValue="" /></div>
<div className="au-err" id="err"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><span data-i18n="err">{t('auVerify.err')}</span></div>
<button className="ds-btn au-btn" id="go"><span data-i18n="verify">{t('auVerify.verify')}</span></button>
<div className="au-row" style={{ margin: '14px 0 0' }}><button className="au-link" data-i18n="resend" id="resend">{t('auVerify.resend')}</button><button className="au-link" data-i18n="change">{t('auVerify.change')}</button></div>
</div>
<div className="au-states">
<div className="au-state"><div className="au-state-cap" data-i18n="errCap">{t('auVerify.errCap')}</div><div className="au-err on"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><span data-i18n="err">{t('auVerify.err')}</span></div></div>
<div className="au-state"><div className="au-state-cap" data-i18n="okCap">{t('auVerify.okCap')}</div>
<div className="au-note" style={{ marginBottom: '12px' }}><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><span><b data-i18n="okT" style={{ color: 'var(--ds-text)' }}>{t('auVerify.okT')}</b><br /><span data-i18n="okB">{t('auVerify.okB')}</span></span></div>
<button className="ds-btn au-btn"><span data-i18n="okGo">{t('auVerify.okGo')}</span></button></div>
</div>
</div>
    </div>
  );
});

export default VerifyEmail;
