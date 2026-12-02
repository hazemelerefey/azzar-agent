'use client';

import '../azzar-ds.css';
import '../Home/ds-home.css';
import './ds-first-run.css';

import { memo, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import engineSrc from './engine.approved.js?raw';

/* Approved home.hero carries the literal name; design.json keeps the shared
   interpolated form, so the name is supplied the same way the Home page does. */

export const FirstRun = memo(function FirstRun() {
  const { i18n, t } = useTranslation('design');
  const rootRef = useRef<HTMLDivElement>(null);
  const i18nRef = useRef({ ar: () => false, t: (k: string) => k, lang: () => 'en' });
  i18nRef.current = {
    ar: () => i18n.language.startsWith('ar'),
    t,
    lang: () => (i18n.language.startsWith('ar') ? 'ar' : 'en'),
  };
  const heroName = i18n.language.startsWith('ar') ? 'حازم' : 'Hazem elerefy';
  const heroNameRef = useRef(heroName);
  heroNameRef.current = heroName;
  const tt = (k: string) =>
    k === 'home.hero' ? i18nRef.current.t(k, { name: heroNameRef.current }) : i18nRef.current.t(k);

  /* Approved apply(): fills data-i18n/-ph/-aria; replicated container-scoped. */
  const apply = (root: HTMLElement) => {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = tt(el.getAttribute('data-i18n') || '');
    });
    root.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      (el as HTMLInputElement).placeholder = tt(el.getAttribute('data-i18n-ph') || '');
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', tt(el.getAttribute('data-i18n-aria') || ''));
    });
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const $ = (s: string, r?: ParentNode) => (r || root).querySelector(s);
    const $$ = (s: string, r?: ParentNode) => Array.from((r || root).querySelectorAll(s));
    const I18N = {
      ar: () => i18nRef.current.ar(),
      t: (k: string) => tt(k),
      lang: () => i18nRef.current.lang(),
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <div ref={rootRef}>
<svg aria-hidden height="0" style={{ position: 'absolute' }} width="0"><defs><symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></symbol><symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></symbol><symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></symbol><symbol id="i-store" viewBox="0 0 24 24"><path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3"/></symbol><symbol id="i-bot" viewBox="0 0 24 24"><rect height="11" rx="3" width="14" x="5" y="8"/><path d="M12 8V4M9 13h.01M15 13h.01"/></symbol><symbol id="i-building" viewBox="0 0 24 24"><rect height="18" rx="2" width="14" x="5" y="3"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></symbol><symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></symbol><symbol id="i-tree" viewBox="0 0 24 24"><rect height="5" rx="1" width="6" x="9" y="3"/><rect height="5" rx="1" width="6" x="3" y="16"/><rect height="5" rx="1" width="6" x="15" y="16"/><path d="M12 8v4M6 16v-4h12v4"/></symbol><symbol id="i-newspaper" viewBox="0 0 24 24"><rect height="16" rx="2" width="16" x="4" y="4"/><path d="M8 9h8M8 13h8M8 17h4"/></symbol><symbol id="i-tasks" viewBox="0 0 24 24"><path d="M4 6l2 2 3-3M4 14l2 2 3-3M13 7h7M13 15h7"/></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect height="7" rx="1" width="7" x="4" y="4"/><rect height="7" rx="1" width="7" x="13" y="4"/><rect height="7" rx="1" width="7" x="4" y="13"/><rect height="7" rx="1" width="7" x="13" y="13"/></symbol><symbol id="i-book" viewBox="0 0 24 24"><path d="M5 4v16M10 4v16M15 5l4 15"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="i-image" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="4"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></symbol><symbol id="i-brain" viewBox="0 0 24 24"><path d="M9 5a3 3 0 00-3 3 3 3 0 00-1 5 3 3 0 004 4h2V5zM15 5a3 3 0 013 3 3 3 0 011 5 3 3 0 01-4 4h-2"/></symbol><symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01"/></symbol><symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></symbol><symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol><symbol id="i-chevron-right" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol><symbol id="i-panel" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="4"/><path d="M9 4v16"/></symbol><symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></symbol><symbol id="i-infinity" viewBox="0 0 24 24"><path d="M8 8a4 4 0 100 8c4 0 4-8 8-8a4 4 0 110 8c-4 0-4-8-8-8z"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></symbol><symbol id="i-copy" viewBox="0 0 24 24"><rect height="11" rx="2" width="11" x="9" y="9"/><path d="M5 15V6a2 2 0 012-2h9"/></symbol><symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></symbol><symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14"/></symbol><symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></symbol><symbol id="i-paperclip" viewBox="0 0 24 24"><path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L14 7"/></symbol><symbol id="i-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></symbol><symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2.5.6 4 2.3 4 5.2"/></symbol><symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></symbol><symbol id="i-calendar" viewBox="0 0 24 24"><rect height="16" rx="2" width="18" x="3" y="5"/><path d="M3 10h18M8 3v4M16 3v4"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="5"/><path d="M3 7l9 6 9-6"/></symbol><symbol id="i-message" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></symbol><symbol id="i-code" viewBox="0 0 24 24"><path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/></symbol><symbol id="i-database" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></symbol><symbol id="i-bar-chart" viewBox="0 0 24 24"><path d="M5 20V10M12 20V4M19 20v-7"/></symbol><symbol id="i-line-chart" viewBox="0 0 24 24"><path d="M3 20h18M4 15l5-5 4 3 7-8"/></symbol><symbol id="i-pie" viewBox="0 0 24 24"><path d="M12 3a9 9 0 109 9h-9z"/><path d="M15 3.5A9 9 0 0120.5 9H15z"/></symbol><symbol id="i-lock" viewBox="0 0 24 24"><rect height="10" rx="2" width="14" x="5" y="11"/><path d="M8 11V7a4 4 0 018 0v4"/></symbol><symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></symbol><symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></symbol><symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 3L5 13h6l-1 8 8-10h-6z"/></symbol><symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></symbol><symbol id="i-pencil" viewBox="0 0 24 24"><path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/></symbol><symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></symbol><symbol id="i-refresh" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/></symbol><symbol id="i-play" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></symbol><symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></symbol><symbol id="i-more" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></symbol><symbol id="i-filter" viewBox="0 0 24 24"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></symbol><symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></symbol><symbol id="i-cpu" viewBox="0 0 24 24"><rect height="12" rx="2" width="12" x="6" y="6"/><rect height="6" width="6" x="9" y="9"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></symbol><symbol id="i-cloud" viewBox="0 0 24 24"><path d="M7 18a4 4 0 010-8 5 5 0 019.5-1A4.5 4.5 0 0117 18z"/></symbol><symbol id="i-presentation" viewBox="0 0 24 24"><rect height="12" rx="2" width="18" x="3" y="4"/><path d="M12 16v4M8 20h8"/></symbol><symbol id="i-table" viewBox="0 0 24 24"><rect height="14" rx="2" width="18" x="3" y="5"/><path d="M3 10h18M3 15h18M9 5v14M15 5v14"/></symbol><symbol id="i-video" viewBox="0 0 24 24"><rect height="12" rx="2" width="13" x="3" y="6"/><path d="M16 10l5-3v10l-5-3z"/></symbol></defs></svg>
<div className="center" id="home">
  <div className="who"><span className="azzar-badge azzar-badge--lg"><svg aria-label="AZZAR" role="img" viewBox="0 0 256 256"><circle className="azz-av-bg" cx="128" cy="128" r="112" /><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="26" /><circle className="azz-av-dot" cx="52" cy="172" r="17" /></svg></span><span className="azzar-wordmark">AZZAR</span></div>
  <h1 className="ds-display" data-i18n="home.hero" id="hero" style={{ marginBottom: '26px' }}>{t('home.hero', { name: heroName })}</h1>
  <div hidden className="thread" id="thread" />
  <div className="ds-composer" id="comp">
   <div className="ds-composer__tags" id="tags" />
   <textarea aria-label={t('home.msg')} data-i18n-aria="home.msg"  data-i18n-ph="home.ph" id="ta" placeholder={t('home.ph')} />
   <div className="ds-composer__bar">
    <div className="ds-pop"><button aria-expanded="false" aria-haspopup="menu" className="ds-chip" data-menu="m-mode"><svg className="i"><use href="#i-infinity" /></svg><span data-i18n="home.mode.agent" id="modeLbl">{t('home.mode.agent')}</span><svg className="i" style={{ width: '14px', height: '14px' }}><use href="#i-chevron-down" /></svg></button>
     <div hidden className="ds-menu ds-menu--up" id="m-mode" role="menu"><button aria-checked="true" className="ds-menu__item" data-mode="agent" role="menuitemradio"><svg className="i"><use href="#i-infinity" /></svg><span data-i18n="home.mode.agent">{t('home.mode.agent')}</span><svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-mode="ask" role="menuitemradio"><svg className="i"><use href="#i-message" /></svg><span data-i18n="home.mode.ask">{t('home.mode.ask')}</span><svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-mode="plan" role="menuitemradio"><svg className="i"><use href="#i-tasks" /></svg><span data-i18n="home.mode.plan">{t('home.mode.plan')}</span><svg className="i ck"><use href="#i-check" /></svg></button></div></div>
    <div className="ds-pop"><button aria-expanded="false" aria-haspopup="menu" aria-label={t('home.add')}  className="ds-icon-btn" data-i18n-aria="home.add" data-menu="m-add" style={{ borderColor: 'transparent' }}><svg className="i"><use href="#i-plus" /></svg></button>
     <div hidden className="ds-menu ds-menu--up" id="m-add" role="menu"><button className="ds-menu__item" data-attach="file"><svg className="i"><use href="#i-paperclip" /></svg><span data-i18n="home.attach.file">{t('home.attach.file')}</span></button><button className="ds-menu__item" data-attach="image"><svg className="i"><use href="#i-image" /></svg><span data-i18n="home.attach.image">{t('home.attach.image')}</span></button><button className="ds-menu__item" data-attach="link"><svg className="i"><use href="#i-link" /></svg><span data-i18n="home.attach.link">{t('home.attach.link')}</span></button></div></div>
    <div className="model"><div className="ds-pop"><button aria-expanded="false" aria-haspopup="menu" className="ds-chip ds-chip--quiet" data-menu="m-model"><b id="modelName">Gemini 3.8 Flash</b><span data-i18n="home.level.medium" id="levelName">{t('home.level.medium')}</span><svg className="i" style={{ width: '14px', height: '14px' }}><use href="#i-chevron-down" /></svg></button>
     <div hidden className="ds-menu ds-menu--up ds-menu--end" id="m-model" role="menu"><div className="ds-menu__label" data-i18n="home.model">{t('home.model')}</div>
      <button aria-checked="true" className="ds-menu__item" data-model="Gemini 3.8 Flash" role="menuitemradio">Gemini 3.8 Flash<svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-model="GLM-5.2" role="menuitemradio">GLM-5.2<svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-model="Kimi K2.7 Code" role="menuitemradio">Kimi K2.7 Code<svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-model="GPT Image 2" role="menuitemradio">GPT Image 2<svg className="i ck"><use href="#i-check" /></svg></button><button aria-checked="false" className="ds-menu__item" data-model="Seedance 2.0" role="menuitemradio">Seedance 2.0<svg className="i ck"><use href="#i-check" /></svg></button><hr />
      <div className="ds-menu__label" data-i18n="home.reasoning">{t('home.reasoning')}</div><div className="menu-pad"><div className="ds-seg" id="levels"><button aria-pressed="false" data-i18n="home.level.low" data-level="low" type="button">{t('home.level.low')}</button><button aria-pressed="true" data-i18n="home.level.medium" data-level="medium" type="button">{t('home.level.medium')}</button><button aria-pressed="false" data-i18n="home.level.high" data-level="high" type="button">{t('home.level.high')}</button></div></div></div></div></div>
    <button aria-label={t('home.send')} className="ds-btn ds-btn--round" data-i18n-aria="home.send"  id="send"><svg className="i" style={{ width: '20px', height: '20px', strokeWidth: 2.2 }}><use href="#i-arrow-up" /></svg></button>
   </div></div>
  <section className="fr-setup" id="frsetup">
 <div className="fr-head"><h2 className="ds-title" data-i18n="fr.t" style={{ margin: 0 }}>{t('fr.t')}</h2><span className="fr-prog" data-i18n="fr.p">{t('fr.p')}</span></div>
 <p className="ds-hint" data-i18n="fr.d">{t('fr.d')}</p>
 <div className="fr-row done"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><div className="fr-tx"><b data-i18n="fr.s1t">{t('fr.s1t')}</b><span data-i18n="fr.s1d">{t('fr.s1d')}</span></div></div>
 <div className="fr-row done"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M8.5 12.3l2.4 2.4 4.6-5.2" /></svg><div className="fr-tx"><b data-i18n="fr.s2t">{t('fr.s2t')}</b><span data-i18n="fr.s2d">{t('fr.s2d')}</span></div></div>
 <div className="fr-row"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg><div className="fr-tx"><b data-i18n="fr.s3t">{t('fr.s3t')}</b><span data-i18n="fr.s3d">{t('fr.s3d')}</span></div><a className="ds-btn ds-btn--quiet fr-act" data-i18n="fr.a3" href="marketplace-standalone.html">{t('fr.a3')}</a></div>
 <div className="fr-row"><svg className="i" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /></svg><div className="fr-tx"><b data-i18n="fr.s4t">{t('fr.s4t')}</b><span data-i18n="fr.s4d">{t('fr.s4d')}</span></div><button className="ds-btn ds-btn--quiet fr-act" data-i18n="fr.a4" id="frgo">{t('fr.a4')}</button></div>
</section>
<div className="strip-wrap" id="strip"><div className="ds-strip"><span className="ds-badge" data-i18n="home.new">{t('home.new')}</span>
   <button className="ds-chip ds-chip--quiet" data-model="GLM-5.2"><span className="ds-logo-dot">Z</span>GLM-5.2</button><button className="ds-chip ds-chip--quiet" data-model="Kimi K2.7 Code"><span className="ds-logo-dot">K</span>Kimi K2.7 Code</button><button className="ds-chip ds-chip--quiet" data-model="GPT Image 2"><span className="ds-logo-dot">G</span>GPT Image 2</button><button className="ds-chip ds-chip--quiet" data-model="Seedance 2.0"><span className="ds-logo-dot">S</span>Seedance 2.0</button>
   <button aria-label={t('home.dismiss')} className="ds-icon-btn" data-i18n-aria="home.dismiss"  id="stripx"><svg className="i" style={{ width: '15px', height: '15px' }}><use href="#i-x" /></svg></button></div></div>
  <section className="ideas" id="ideas"><h2 className="ds-title" data-i18n="home.ideas.t" style={{ margin: 0 }}>{t('home.ideas.t')}</h2><p className="ds-hint" data-i18n="home.ideas.d">{t('home.ideas.d')}</p>
   <div className="cards">
    <button className="ds-card idea" data-prompt-key="home.idea1.p"><div className="ds-card__media"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" viewBox="0 0 160 92"><rect height="78" rx="5" strokeOpacity=".3" transform="rotate(-7 76 47)" width="64" x="44" y="8" /><rect height="80" rx="5" strokeOpacity=".65" style={{ fill: 'var(--ds-ill-cut,#06070a)' }} width="64" x="56" y="6" /><path d="M66 34h44M66 42h40M66 50h44M66 58h28" strokeOpacity=".4" strokeWidth="3" /><path d="M66 22h20" strokeOpacity=".95" strokeWidth="3" /></svg></div><div className="ds-card__title" data-i18n="home.idea1.t">{t('home.idea1.t')}</div><div className="ds-card__text" data-i18n="home.idea1.d">{t('home.idea1.d')}</div></button>
    <button className="ds-card idea" data-prompt-key="home.idea2.p"><div className="ds-card__media"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" viewBox="0 0 160 92"><rect height="20" rx="10" strokeOpacity=".65" width="116" x="22" y="10" /><path d="M33 20l4 4 7-9" strokeOpacity=".95" /><path d="M54 20h62" strokeOpacity=".4" strokeWidth="3" /><rect height="20" rx="10" strokeOpacity=".45" width="116" x="22" y="36" /><path d="M33 46l4 4 7-9" strokeOpacity=".7" /><path d="M54 46h46" strokeOpacity=".35" strokeWidth="3" /><rect height="20" rx="10" strokeOpacity=".28" width="116" x="22" y="62" /><circle cx="38" cy="72" r="5" strokeOpacity=".5" /><path d="M54 72h34" strokeOpacity=".28" strokeWidth="3" /></svg></div><div className="ds-card__title" data-i18n="home.idea2.t">{t('home.idea2.t')}</div><div className="ds-card__text" data-i18n="home.idea2.d">{t('home.idea2.d')}</div></button>
    <button className="ds-card idea" data-prompt-key="home.idea3.p"><div className="ds-card__media"><svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" viewBox="0 0 160 92"><circle cx="70" cy="42" r="24" strokeOpacity=".75" style={{ fill: 'var(--ds-ill-cut,#06070a)' }} /><path d="M88 60l24 22" strokeOpacity=".8" strokeWidth="3" /><path d="M54 38h32M54 48h20" strokeOpacity=".4" strokeWidth="3" /><circle cx="124" cy="20" fill="currentColor" fillOpacity=".7" r="4" stroke="none" /><circle cx="140" cy="48" fill="currentColor" fillOpacity=".45" r="3" stroke="none" /><path d="M124 20l16 28M124 20L96 30" strokeOpacity=".3" /></svg></div><div className="ds-card__title" data-i18n="home.idea3.t">{t('home.idea3.t')}</div><div className="ds-card__text" data-i18n="home.idea3.d">{t('home.idea3.d')}</div></button>
   </div></section>
 </div>
<div className="ds-toast" id="toast" role="status" />
    </div>
  );
});

export default FirstRun;
