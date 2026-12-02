'use client';

import '../azzar-ds.css';
import './ds-marketplace-install.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under mki.* in
   design.json and every lookup goes through P. */
const P = 'mki.';

export const MarketplaceInstall = memo(function MarketplaceInstall() {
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

<div className="st-page ds-grain ds-aurora">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('mki.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('mki.sub')}</p>

<div className="mk-detail">
 <div className="mk-main">
  <div className="mk-head">
   <span className="mk-tile">RS</span>
   <div className="mk-ht"><b data-i18n="agentName">{t('mki.agentName')}</b>
    <span className="mk-meta"><span data-i18n="worksIn">{t('mki.worksIn')}</span> <span data-i18n="dept">{t('mki.dept')}</span>  <span data-i18n="by">{t('mki.by')}</span>  <span data-i18n="ver">{t('mki.ver')}</span></span></div>
  </div>
  <p className="mk-desc" data-i18n="desc">{t('mki.desc')}</p>
  <ul className="mk-caps">
   <li><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px', color: 'var(--ds-success)' }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span data-i18n="cap1">{t('mki.cap1')}</span></li>
   <li><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px', color: 'var(--ds-success)' }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span data-i18n="cap2">{t('mki.cap2')}</span></li>
   <li><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px', color: 'var(--ds-success)' }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span data-i18n="cap3">{t('mki.cap3')}</span></li>
   <li><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px', color: 'var(--ds-success)' }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><span data-i18n="cap4">{t('mki.cap4')}</span></li>
  </ul>
 </div>
 <aside className="mk-side">
  <div className="mk-side-t" data-i18n="permsT">{t('mki.permsT')}</div>
  <ul className="mk-perms">
   <li data-i18n="p1">{t('mki.p1')}</li>
   <li data-i18n="p2">{t('mki.p2')}</li>
   <li data-i18n="p3">{t('mki.p3')}</li>
   <li data-i18n="p4">{t('mki.p4')}</li>
  </ul>
  <div className="mk-cost"><span className="mk-side-t" data-i18n="costT">{t('mki.costT')}</span><span className="mk-costv"><b data-i18n="costV">{t('mki.costV')}</b> <span data-i18n="perTask">{t('mki.perTask')}</span></span><span className="mk-costn" data-i18n="costN">{t('mki.costN')}</span></div>
  <button className="ds-btn" id="installbtn" style={{ width: '100%' }}><span data-i18n="install">{t('mki.install')}</span></button>
 </aside>
</div>

<div className="st-grid" style={{ marginTop: '14px' }}>
 <div className="st-card"><div className="st-cap" data-i18n="capM">{t('mki.capM')}</div>
  <p className="mk-mnote"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.4v.2" /></svg><span data-i18n="memberN">{t('mki.memberN')}</span></p>
  <button className="ds-btn ds-btn--quiet" id="reqbtn" style={{ width: 'auto', height: '38px', padding: '0 16px' }}><span data-i18n="request">{t('mki.request')}</span></button></div>
 <div className="st-card"><div className="st-cap" data-i18n="capI">{t('mki.capI')}</div>
  <button className="ds-btn" disabled style={{ width: 'auto', height: '38px', padding: '0 16px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><svg className="i sp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3a9 9 0 1 1-9 9" /></svg><span data-i18n="installing">{t('mki.installing')}</span></button></div>
 <div className="st-card"><div className="st-cap" data-i18n="capOk">{t('mki.capOk')}</div>
  <div className="mk-ok"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><span data-i18n="installed">{t('mki.installed')}</span><button className="ds-btn ds-btn--quiet lc-mini2" data-i18n="open">{t('mki.open')}</button></div></div>
 <div className="st-card"><div className="st-cap" data-i18n="capR">{t('mki.capR')}</div>
  <div className="mk-ok"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><span data-i18n="requested">{t('mki.requested')}</span></div></div>
</div>
</div>

<div className="mk-modal" id="modal" hidden>
 <div className="mk-mcard" role="dialog" aria-modal="true" aria-labelledby="mhead">
  <b id="mhead" data-i18n="revT">{t('mki.revT')}</b>
  <span className="mk-md" data-i18n="revD">{t('mki.revD')}</span>
  <ul className="mk-perms">
   <li data-i18n="p1">{t('mki.p1')}</li>
   <li data-i18n="p2">{t('mki.p2')}</li>
   <li data-i18n="p3">{t('mki.p3')}</li>
   <li data-i18n="p4">{t('mki.p4')}</li>
  </ul>
  <div className="mk-mactions"><button className="ds-btn" id="confirm" style={{ flex: '1' }}><span data-i18n="confirm">{t('mki.confirm')}</span></button><button className="lc-link" id="cancelm" data-i18n="cancel">{t('mki.cancel')}</button></div>
 </div>
</div>
</div>

    </div>
  );
});

export default MarketplaceInstall;
