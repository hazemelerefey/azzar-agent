'use client';

import '../azzar-ds.css';
import './ds-billing.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under ntf.* in
   design.json and every lookup goes through P. */
const P = 'bil.';

export const Billing = memo(function Billing() {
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
<div className="st-page ds-grain ds-aurora stpg-bil">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('bil.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('bil.sub')}</p>
<div className="bl-grid">
 <div className="bl-col">
  <div className="bl-card"><div className="bl-ct" data-i18n="usageT">{t('bil.usageT')}</div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul" data-i18n="u1">{t('bil.u1')}</span></div>
    <div className="bl-ur"><span className="bl-uv" data-i18n="u1v">{t('bil.u1v')}</span><span className="bl-up" data-i18n="u1p">{t('bil.u1p')}</span></div>
    <span className="bl-track"><i style={{ width: '66%' }}></i></span>
    <p className="bl-un" data-i18n="u1n">{t('bil.u1n')}</p></div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul" data-i18n="u2">{t('bil.u2')}</span></div>
    <div className="bl-ur"><span className="bl-uv" data-i18n="u2v">{t('bil.u2v')}</span><span className="bl-up" data-i18n="u2p">{t('bil.u2p')}</span></div>
    <span className="bl-track"><i style={{ width: '18%' }}></i></span></div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul" data-i18n="u3">{t('bil.u3')}</span></div>
    <div className="bl-ur"><span className="bl-uv" data-i18n="u3v">{t('bil.u3v')}</span><span className="bl-up" data-i18n="u3p">{t('bil.u3p')}</span></div></div>
  </div>
  <div className="bl-card"><div className="bl-ct" data-i18n="invT">{t('bil.invT')}</div>
   <div className="bl-inv"><span data-i18n="inv1">{t('bil.inv1')}</span><span className="bl-iv"><span data-i18n="inv1v">{t('bil.inv1v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></span><span className="bl-paid" data-i18n="paid">{t('bil.paid')}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /></svg><span data-i18n="pdf">{t('bil.pdf')}</span></button></div>
   <div className="bl-inv"><span data-i18n="inv2">{t('bil.inv2')}</span><span className="bl-iv"><span data-i18n="inv2v">{t('bil.inv2v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></span><span className="bl-paid" data-i18n="paid">{t('bil.paid')}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /></svg><span data-i18n="pdf">{t('bil.pdf')}</span></button></div>
   <div className="bl-inv"><span data-i18n="inv3">{t('bil.inv3')}</span><span className="bl-iv"><span data-i18n="inv3v">{t('bil.inv3v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></span><span className="bl-paid" data-i18n="paid">{t('bil.paid')}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /></svg><span data-i18n="pdf">{t('bil.pdf')}</span></button></div>
  </div>
 </div>
 <div className="bl-col">
  <div className="bl-card"><div className="bl-ct" data-i18n="planT">{t('bil.planT')}</div>
   <div className="bl-plan"><b data-i18n="planN">{t('bil.planN')}</b><span className="ds-badge" data-i18n="planCur">{t('bil.planCur')}</span></div>
   <p className="bl-pd" data-i18n="planD">{t('bil.planD')}</p>
   <p className="bl-pm" data-i18n="planM">{t('bil.planM')}</p>
   <div className="bl-pa"><button className="bl-link" data-i18n="change">{t('bil.change')}</button><button className="bl-link" data-i18n="changeM">{t('bil.changeM')}</button></div>
  </div>
  <div className="bl-card"><div className="bl-ct" data-i18n="billT">{t('bil.billT')}</div>
   <div className="bl-row"><span data-i18n="b1">{t('bil.b1')}</span><b><span data-i18n="b1v">{t('bil.b1v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></b></div>
   <div className="bl-row"><span data-i18n="b2">{t('bil.b2')}</span><b><span data-i18n="b2v">{t('bil.b2v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></b></div>
   <div className="bl-row"><span data-i18n="b3">{t('bil.b3')}</span><b><span data-i18n="b3v">{t('bil.b3v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></b></div>
   <div className="bl-row tot"><span data-i18n="b4">{t('bil.b4')}</span><b><span data-i18n="b4v">{t('bil.b4v')}</span> <i data-i18n="egp">{t('bil.egp')}</i></b></div>
   <p className="bl-bn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" style={{ width: '15px', height: '15px' }}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10.5h18" /></svg><span data-i18n="billN">{t('bil.billN')}</span></p>
  </div>
 </div>
</div>
</div>
</div>

    </div>
  );
});

export default Billing;
