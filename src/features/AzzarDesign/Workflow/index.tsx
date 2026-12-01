'use client';

import '../azzar-ds.css';
import './ds-workflow.css';

import { memo, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import engineSrc from './engine.approved.js?raw';

export const Workflow = memo(function Workflow() {
  const { i18n, t } = useTranslation('design');
  const rootRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState('');
  const toastRef = useRef<(msg: string) => void>(() => {});
  toastRef.current = (msg: string) => {
    setToast(msg);
    window.clearTimeout((toastRef.current as { t?: number }).t);
    (toastRef.current as { t?: number }).t = window.setTimeout(() => setToast(''), 1800);
  };
  const i18nRef = useRef({ ar: () => false, t: (k: string) => k });
  i18nRef.current = { ar: () => i18n.language.startsWith('ar'), t };

  /* The approved page's own engine, run verbatim against this container. It
     builds the station nodes, pipes, minimap, zoom and replay, and re-renders
     on the document "lang" event, which we dispatch on language change. */
  /* Approved apply() schedules dgAll: in Arabic every bare digit and percent
     sign in the page text becomes Arabic-Indic. Runs after engine render. */
  const dgAll = (root: HTMLElement) => {
    if (!i18nRef.current.ar()) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n = w.nextNode();
    while (n) {
      const pn = n.parentElement;
      if (pn && !pn.closest('script,style,textarea,input,select')) {
        const v = n.nodeValue || '';
        if (/[0-9%]/.test(v) && !/[A-Z]/i.test(v) && !/\d{4}-\d{2}-\d{2}/.test(v)) {
          n.nodeValue = v
            .replaceAll(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])
            .replaceAll(/([\u0660-\u0669])\.([\u0660-\u0669])/g, '$1٫$2')
            .replaceAll('%', '٪');
        }
      }
      n = w.nextNode();
    }
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const $ = (s: string, r?: ParentNode) => (r || root).querySelector(s);
    const $$ = (s: string, r?: ParentNode) => Array.from((r || root).querySelectorAll(s));
    const I18N = {
      ar: () => i18nRef.current.ar(),
      t: (k: string) => i18nRef.current.t(k),
    };
    const toast = (msg: string) => toastRef.current(msg);
    const run = new Function('$', '$$', 'I18N', 'toast', engineSrc);
    run($, $$, I18N, toast);
    const id = window.setTimeout(() => dgAll(root), 0);
    return () => window.clearTimeout(id);
     
  }, []);

  const lang = i18n.language;
  useEffect(() => {
    document.dispatchEvent(new CustomEvent('lang'));
    const root = rootRef.current;
    if (!root) return undefined;
    const id = window.setTimeout(() => dgAll(root), 0);
    return () => window.clearTimeout(id);
     
  }, [lang]);

  return (
    <>
      <div ref={rootRef}>
<div className="wf-page">
 <header className="wf-top">
  <div className="wf-top-l">
   <Link className="wf-back" to="/task"><svg className="i bk-ic" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" style={{ width: '13px', height: '13px' }} viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg><span>{t('wf.back')}</span></Link>
   <h1 className="wf-h1">{t('wf.title')}</h1>
   
  </div>
  <div className="wf-top-r"><span className="wf-name">{t('wf.name')}</span><span className="wf-state" id="state" /></div>
 </header>
 <div className="wf-pathrow">
  
  <div className="wf-railwrap"><span className="wf-cap">{t('wf.path')}</span><div className="wf-rail" id="rail" /></div>
 </div>
 <section aria-label="Workflow canvas" className="wf-stage" id="stage">
  <svg aria-hidden="true" className="wf-grid"><defs><pattern height="56" id="gpat" patternUnits="userSpaceOnUse" width="56"><path d="M28 23V33M23 28H33" /></pattern></defs><rect fill="url(#gpat)" height="100%" width="100%" /></svg>
  <div className="wf-world" id="world"><svg aria-hidden="true" className="wf-pipes" height="1500" id="pipes" viewBox="0 0 3520 1500" width="3520" /></div>
 </section>
 <div className="wf-bar">
  <div className="wf-tools">
   <button aria-label={t('wf.zout')} className="wf-tb" id="zout"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14" /></svg></button>
   <span className="wf-zv" id="zv">100%</span>
   <button aria-label={t('wf.zin')} className="wf-tb" id="zin"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></button>
   <button className="wf-tb" id="zfit">{t('wf.fit')}</button>
   <button className="wf-tb" id="zhome">{t('wf.home')}</button>
   <button className="wf-tb" id="pv">{t('wf.prev')}</button>
   <button className="wf-tb" id="nx">{t('wf.next')}</button>
   <button className="wf-tb" id="replay">{t('wf.replay')}</button>
   <button className="wf-tb" id="reset">{t('wf.reset')}</button>
  </div>
  <div className="wf-legl" id="leg" />
  <div className="wf-mm"><svg id="mm" preserveAspectRatio="xMidYMid meet" viewBox="0 0 3520 1500" /></div>
 </div>
 <p className="wf-hint">{t('wf.hint')}</p>
</div>
      </div>
      <div aria-live="polite" className={toast ? 'ds-toast show' : 'ds-toast'} id="toast" role="status">
        {toast}
      </div>
    </>
  );
});

export default Workflow;
