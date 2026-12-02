'use client';

import '../azzar-ds.css';
import './ds-audit-log.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Key prefix: the approved page uses short data-i18n keys ("h1", "sub", ...)
   that collide across the auth screens, so its dict lives under aud.* in
   design.json and every lookup goes through P. */
const P = 'aud.';

export const AuditLog = memo(function AuditLog() {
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
<div className="st-page ds-grain ds-aurora stpg-aud">
<button className="ds-icon-btn st-lang" id="langbtn" aria-label="Switch language">عربي</button>
<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span data-i18n="h1">{t('aud.h1')}</span> </h1>
<p className="st-sub" data-i18n="sub">{t('aud.sub')}</p>
<div className="au-filters" id="aufilters">
 <button className="an-r on" data-f="all" data-i18n="fAll">{t('aud.fAll')}</button>
 <button className="an-r" data-f="me" data-i18n="fMe">{t('aud.fMe')}</button>
 <button className="an-r" data-f="agents" data-i18n="fAgents">{t('aud.fAgents')}</button>
 <button className="an-r" data-f="chApi" data-i18n="fApi">{t('aud.fApi')}</button>
</div>
<div className="au-table">
 <div className="au-row au-h"><span className="au-c" data-i18n="cActor">{t('aud.cActor')}</span><span className="au-c" data-i18n="cAction">{t('aud.cAction')}</span><span className="au-c" data-i18n="cTarget">{t('aud.cTarget')}</span><span className="au-c" data-i18n="cChan">{t('aud.cChan')}</span><span className="au-c" data-i18n="cWhen">{t('aud.cWhen')}</span></div>
 <div className="au-row" data-a="me" data-ch="chWeb"><span className="au-c au-actor" data-i18n="me"></span><span className="au-c" data-i18n="a1"></span><span className="au-c au-tg" data-i18n="g1"></span><span className="au-c au-ch" data-i18n="chWeb"></span><span className="au-c au-w" data-i18n="w1"></span></div><div className="au-row" data-a="mgr" data-ch="chAg"><span className="au-c au-actor" data-i18n="mgr"></span><span className="au-c" data-i18n="a2"></span><span className="au-c au-tg" data-i18n="g2"></span><span className="au-c au-ch" data-i18n="chAg"></span><span className="au-c au-w" data-i18n="w2"></span></div><div className="au-row au-x" data-a="me" data-ch="chWeb"><span className="au-c au-actor" data-i18n="me"></span><span className="au-c" data-i18n="a3"></span><span className="au-c au-tg" data-i18n="g3"></span><span className="au-c au-ch" data-i18n="chWeb"></span><span className="au-c au-w" data-i18n="w3"></span></div><div className="au-det" id="audet" hidden><div className="au-det-t" data-i18n="detT">{t('aud.detT')}</div><div className="au-det-r"><span data-i18n="detF">{t('aud.detF')}</span><span className="au-ba"><i data-i18n="before">{t('aud.before')}</i><b data-i18n="detB">{t('aud.detB')}</b></span><span className="au-arr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}><path d="M5 12h14M13 6l6 6-6 6" /></svg></span><span className="au-ba"><i data-i18n="after">{t('aud.after')}</i><b data-i18n="detA">{t('aud.detA')}</b></span></div></div><div className="au-row" data-a="me" data-ch="chApi"><span className="au-c au-actor" data-i18n="me"></span><span className="au-c" data-i18n="a4"></span><span className="au-c au-tg" data-i18n="g4"></span><span className="au-c au-ch" data-i18n="chApi"></span><span className="au-c au-w" data-i18n="w4"></span></div><div className="au-row" data-a="me" data-ch="chWeb"><span className="au-c au-actor" data-i18n="me"></span><span className="au-c" data-i18n="a5"></span><span className="au-c au-tg" data-i18n="g5"></span><span className="au-c au-ch" data-i18n="chWeb"></span><span className="au-c au-w" data-i18n="w5"></span></div><div className="au-row" data-a="me" data-ch="chWeb"><span className="au-c au-actor" data-i18n="me"></span><span className="au-c" data-i18n="a6"></span><span className="au-c au-tg" data-i18n="g6"></span><span className="au-c au-ch" data-i18n="chWeb"></span><span className="au-c au-w" data-i18n="w6"></span></div>
</div>
</div>
</div>

    </div>
  );
});

export default AuditLog;
