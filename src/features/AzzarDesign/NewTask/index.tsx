'use client';

import '../azzar-ds.css';
import './ds-new-task.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import engineSrc from './engine.approved.js?raw';

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export const NewTask = memo(function NewTask() {
  const { i18n, t } = useTranslation('design');
  const rootRef = useRef<HTMLDivElement>(null);
  const i18nRef = useRef({ ar: () => false, t: (k: string) => k, lang: () => 'en' });
  i18nRef.current = {
    ar: () => i18n.language.startsWith('ar'),
    t,
    lang: () => (i18n.language.startsWith('ar') ? 'ar' : 'en'),
  };

  /* The approved page's own engine, run verbatim against this container. It
     renders the type radio cards, owners select, route, langs segment, files,
     approval rows, due text, launch receipt and setup panel, and re-renders on
     the document "lang" event, which we dispatch on language change. */
  /* Approved apply(): digits become Arabic-Indic only through dg() on
     [data-dg] spans and data-i18n* attributes; replicated container-scoped. */
  const dg = (s: string) => {
    if (!i18nRef.current.ar()) return s;
    return s
      .replaceAll(/\d/g, (d) => AR_DIGITS[+d])
      .replaceAll(/([\u0660-\u0669])\.([\u0660-\u0669])/g, '$1٫$2');
  };
  const apply = (root: HTMLElement) => {
    const tt = i18nRef.current.t;
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = tt(el.getAttribute('data-i18n') || '');
    });
    root.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      (el as HTMLInputElement).placeholder = tt(el.getAttribute('data-i18n-ph') || '');
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', tt(el.getAttribute('data-i18n-aria') || ''));
    });
    root.querySelectorAll('[data-dg]').forEach((el) => {
      el.textContent = dg(el.getAttribute('data-dg') || '');
    });
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const $ = (s: string, r?: ParentNode) => (r || root).querySelector(s);
    const $$ = (s: string, r?: ParentNode) => Array.from((r || root).querySelectorAll(s));
    const I18N = {
      ar: () => i18nRef.current.ar(),
      t: (k: string) => i18nRef.current.t(k),
      lang: () => i18nRef.current.lang(),
      dg,
      apply: () => apply(root),
      set: (l: string) => {
        if (l === i18nRef.current.lang()) apply(root);
      },
    };
    const toast = (msg: string) => {
      const el = root.querySelector('#toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      window.clearTimeout((toast as { t?: number }).t);
      (toast as { t?: number }).t = window.setTimeout(() => el.classList.remove('show'), 1800);
    };
    const run = new Function('$', '$$', 'I18N', 'toast', engineSrc);
    run($, $$, I18N, toast);
    const id = window.setTimeout(() => apply(root), 0);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lang = i18n.language;
  useEffect(() => {
    document.dispatchEvent(new CustomEvent('lang'));
    const root = rootRef.current;
    if (!root) return undefined;
    const id = window.setTimeout(() => apply(root), 0);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <div ref={rootRef}>
<svg aria-hidden="true" height="0" style={{ position: 'absolute' }} width="0"><defs><symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></symbol><symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10" /></symbol><symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></symbol><symbol id="i-store" viewBox="0 0 24 24"><path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3" /></symbol><symbol id="i-bot" viewBox="0 0 24 24"><rect height="11" rx="3" width="14" x="5" y="8" /><path d="M12 8V4M9 13h.01M15 13h.01" /></symbol><symbol id="i-building" viewBox="0 0 24 24"><rect height="18" rx="2" width="14" x="5" y="3" /><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" /></symbol><symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></symbol><symbol id="i-tree" viewBox="0 0 24 24"><rect height="5" rx="1" width="6" x="9" y="3" /><rect height="5" rx="1" width="6" x="3" y="16" /><rect height="5" rx="1" width="6" x="15" y="16" /><path d="M12 8v4M6 16v-4h12v4" /></symbol><symbol id="i-newspaper" viewBox="0 0 24 24"><rect height="16" rx="2" width="16" x="4" y="4" /><path d="M8 9h8M8 13h8M8 17h4" /></symbol><symbol id="i-tasks" viewBox="0 0 24 24"><path d="M4 6l2 2 3-3M4 14l2 2 3-3M13 7h7M13 15h7" /></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect height="7" rx="1" width="7" x="4" y="4" /><rect height="7" rx="1" width="7" x="13" y="4" /><rect height="7" rx="1" width="7" x="4" y="13" /><rect height="7" rx="1" width="7" x="13" y="13" /></symbol><symbol id="i-book" viewBox="0 0 24 24"><path d="M5 4v16M10 4v16M15 5l4 15" /></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol><symbol id="i-image" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="4" /><circle cx="9" cy="10" r="1.5" /><path d="M21 16l-5-5-8 8" /></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></symbol><symbol id="i-brain" viewBox="0 0 24 24"><path d="M9 5a3 3 0 00-3 3 3 3 0 00-1 5 3 3 0 004 4h2V5zM15 5a3 3 0 013 3 3 3 0 011 5 3 3 0 01-4 4h-2" /></symbol><symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01" /></symbol><symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></symbol><symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></symbol><symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></symbol><symbol id="i-panel" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="4" /><path d="M9 4v16" /></symbol><symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></symbol><symbol id="i-infinity" viewBox="0 0 24 24"><path d="M8 8a4 4 0 100 8c4 0 4-8 8-8a4 4 0 110 8c-4 0-4-8-8-8z" /></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></symbol><symbol id="i-copy" viewBox="0 0 24 24"><rect height="11" rx="2" width="11" x="9" y="9" /><path d="M5 15V6a2 2 0 012-2h9" /></symbol><symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></symbol><symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14" /></symbol><symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></symbol><symbol id="i-paperclip" viewBox="0 0 24 24"><path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L14 7" /></symbol><symbol id="i-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></symbol><symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" /></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2.5.6 4 2.3 4 5.2" /></symbol><symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4" /></symbol><symbol id="i-calendar" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="5" /><path d="M3 10h18M8 3v4M16 3v4" /></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="5" /><path d="M3 7l9 6 9-6" /></symbol><symbol id="i-message" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" /></symbol><symbol id="i-code" viewBox="0 0 24 24"><path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" /></symbol><symbol id="i-database" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></symbol><symbol id="i-bar-chart" viewBox="0 0 24 24"><path d="M5 20V10M12 20V4M19 20v-7" /></symbol><symbol id="i-line-chart" viewBox="0 0 24 24"><path d="M3 20h18M4 15l5-5 4 3 7-8" /></symbol><symbol id="i-pie" viewBox="0 0 24 24"><path d="M12 3a9 9 0 109 9h-9z" /><path d="M15 3.5A9 9 0 0120.5 9H15z" /></symbol><symbol id="i-lock" viewBox="0 0 24 24"><rect height="10" rx="2" width="14" x="5" y="11" /><path d="M8 11V7a4 4 0 018 0v4" /></symbol><symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></symbol><symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></symbol><symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 3L5 13h6l-1 8 8-10h-6z" /></symbol><symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></symbol><symbol id="i-pencil" viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" /></symbol><symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></symbol><symbol id="i-refresh" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5" /></symbol><symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" /></symbol><symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></symbol><symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></symbol><symbol id="i-filter" viewBox="0 0 24 24"><path d="M3 5h18l-7 8v6l-4 2v-8z" /></symbol><symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /></symbol><symbol id="i-cpu" viewBox="0 0 24 24"><rect height="12" rx="2" width="12" x="6" y="6" /><rect height="6" width="6" x="9" y="9" /><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" /></symbol><symbol id="i-cloud" viewBox="0 0 24 24"><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1A4.5 4.5 0 0117 18z" /></symbol><symbol id="i-presentation" viewBox="0 0 24 24"><rect height="12" rx="2" width="18" x="3" y="4" /><path d="M12 16v4M8 20h8" /></symbol><symbol id="i-table" viewBox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="5" /><path d="M3 10h18M3 15h18M9 5v14M15 5v14" /></symbol><symbol id="i-video" viewBox="0 0 24 24"><rect height="12" rx="2" width="13" x="3" y="6" /><path d="M16 10l5-3v10l-5-3z" /></symbol></defs></svg>
<div className="ds-center ds-center--wide"><div className="nt-wrap">
 <Link className="nt-back" to="/tasks"><svg className="i bk-ic" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" style={{ width: '13px', height: '13px' }} viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg><span>{t('nt.back')}</span></Link>

 <header className="nt-head">
  <div className="nt-head-l"><h1 className="nt-title">{t('nt.title')}</h1></div>
  <div className="nt-id"><span className="nt-k">{t('nt.idT')}</span><b>T-109</b></div>
 </header>

 <div id="sheet">
  <section className="nt-sec nt-sec--type">
   <span className="nt-n" data-dg="01">01</span>
   <div className="nt-sec-b">
    <div className="nt-sec-h"><h2>{t('nt.typeT')}</h2></div>
    <div className="nt-types" id="types" role="radiogroup" />
   </div>
  </section>

  <div className="nt-body">
   <div className="nt-col">
    <section className="nt-sec">
     <span className="nt-n" data-dg="02">02</span>
     <div className="nt-sec-b">
      <div className="nt-sec-h"><h2>{t('nt.briefT')}</h2><span className="nt-req">{t('nt.required')}</span></div>
      <textarea className="ds-textarea nt-ta" id="brief" placeholder={t('nt.briefPh')} rows="6" />
      <p className="nt-hint">{t('nt.briefHint')}</p>
      <p hidden className="nt-err" id="errbrief">{t('nt.errBrief')}</p>
     </div>
    </section>

    <section className="nt-sec">
     <span className="nt-n" data-dg="03">03</span>
     <div className="nt-sec-b">
      <div className="nt-sec-h"><h2>{t('nt.critT')}</h2><span className="nt-req nt-req--soft">{t('nt.prefilled')}</span></div>
      <textarea className="ds-textarea nt-ta nt-ta--crit" id="crit" rows="4" />
     </div>
    </section>
   </div>

   <div className="nt-col">
    <section className="nt-sec">
     <span className="nt-n" data-dg="04">04</span>
     <div className="nt-sec-b">
      <div className="nt-sec-h"><h2>{t('nt.filesT')}</h2><span className="nt-req nt-req--soft">{t('nt.optional')}</span></div>
      <p className="nt-hint">{t('nt.filesHint')}</p>
      <div className="nt-files" id="files" />
      <button className="ds-btn--ghost nt-attach" id="attach" style={{ height: '32px', fontSize: '12.5px' }}><svg className="i" style={{ width: '13px', height: '13px' }}><use href="#i-paperclip" /></svg><span>{t('nt.attach')}</span></button>
     </div>
    </section>

    <section className="nt-sec">
     <span className="nt-n" data-dg="05">05</span>
     <div className="nt-sec-b">
      <div className="nt-sec-h"><h2>{t('nt.apprT')}</h2></div>
      <p className="nt-hint">{t('nt.apprHint')}</p>
      <div className="nt-appr" id="appr" />
     </div>
    </section>
   </div>
  </div>

  <section className="nt-route">
   <div className="nt-route-h"><span className="nt-n" data-dg="06">06</span><h2>{t('nt.routeT')}</h2><span className="nt-route-v" id="route" /></div>
   <div className="nt-route-g">
    <label className="nt-field"><span className="nt-k">{t('nt.ownerT')}</span><select className="ds-select" id="owner" /></label>
    <div className="nt-field"><span className="nt-k">{t('nt.langT')}</span><div className="ds-seg nt-seg" id="langs" role="radiogroup" /></div>
    <label className="nt-field"><span className="nt-k">{t('nt.dueT')}</span><input readOnly aria-label="Deadline" className="ds-input nt-date" id="due" type="text" /></label>
   </div>
  </section>

  <div className="nt-act">
   <div className="nt-act-note"><svg className="i" style={{ width: '15px', height: '15px', flex: 'none', color: 'var(--ds-text-2)' }}><use href="#i-info" /></svg><p>{t('nt.notDo')}</p></div>
   <div className="nt-act-btns">
    <button className="ds-btn--ghost nt-preview" id="setupbtn" style={{ height: '40px', fontSize: '12.5px' }}><span>{t('nt.setupToggle')}</span></button>
    <button className="ds-btn" id="launch" style={{ height: '44px', padding: '0 26px', fontSize: '14px' }}><span>{t('nt.launch')}</span></button>
   </div>
  </div>
 </div>

 <div hidden id="created" />
 <div hidden id="setup" />
 
</div></div>
<div className="ds-toast" id="toast" role="status" />

    </div>
  );
});

export default NewTask;
