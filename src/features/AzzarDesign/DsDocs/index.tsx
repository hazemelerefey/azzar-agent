'use client';

import '../azzar-ds.css';
import './ds-ds-docs.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under dsd.* in
   design.json and every lookup goes through P. */
const P = 'dsd.';

export const DsDocs = memo(function DsDocs() {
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
<div className="st-page ds-grain ds-aurora stpg-dsd">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('dsd.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('dsd.sub')}</p>

<div className="ds-sec"><div className="ds-ct" data-i18n="sLogo">{t('dsd.sLogo')}</div>
 <div className="ds-logo"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><p data-i18n="logoB">{t('dsd.logoB')}</p></div></div>

<div className="ds-sec"><div className="ds-ct" data-i18n="sColor">{t('dsd.sColor')}</div>
 <div className="ds-sw" id="dssw"></div>
 <p className="ds-note" data-i18n="cEdgeN">{t('dsd.cEdgeN')}</p></div>

<div className="ds-sec"><div className="ds-ct" data-i18n="sType">{t('dsd.sType')}</div>
 <div className="ds-type"><span className="ds-th" data-i18n="tH">{t('dsd.tH')}</span><span className="ds-tb" data-i18n="tB">{t('dsd.tB')}</span><span className="ds-tm" data-i18n="tM">{t('dsd.tM')}</span></div></div>

<div className="ds-sec"><div className="ds-ct" data-i18n="sStatus">{t('dsd.sStatus')}</div>
 <div className="ds-sts" id="dssts"></div>
 <p className="ds-note" data-i18n="statusN">{t('dsd.statusN')}</p></div>

<div className="ds-sec"><div className="ds-ct" data-i18n="sProv">{t('dsd.sProv')}</div>
 <div className="ds-provr"><span className="prov"><span className="azzar-badge" style={{ width: '16px', height: '16px', display: 'inline-block' }}><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR" style={{ width: '100%', height: '100%', display: 'block' }}><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span data-i18n="prov">{t('dsd.prov')}</span></span></div>
 <p className="ds-note" data-i18n="provB">{t('dsd.provB')}</p></div>

<div className="ds-sec"><div className="ds-ct" data-i18n="sRules">{t('dsd.sRules')}</div>
 <ol className="ds-rules"><li data-i18n="r1"></li><li data-i18n="r2"></li><li data-i18n="r3"></li><li data-i18n="r4"></li><li data-i18n="r5"></li><li data-i18n="r6"></li><li data-i18n="r7"></li></ol></div>
</div>
</div>

    </div>
  );
});

export default DsDocs;
