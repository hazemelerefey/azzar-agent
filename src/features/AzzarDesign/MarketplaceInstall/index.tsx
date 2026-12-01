'use client';

import '../azzar-ds.css';
import './ds-marketplace-install.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Marketplace, install flow', 'المتجر، تدفق التثبيت'],
  sub: ['Installing an agent as an admin, and requesting one as a member.', 'تثبيت وكيل كمدير، وطلبه كعضو.'],
  back: ['Back to Marketplace', 'عودة إلى المتجر'],
  agentName: ['Research Specialist', 'متخصص البحث'],
  dept: ['Marketing', 'التسويق'],
  by: ['by AZZAR', 'من AZZAR'],
  ver: ['Version 2.3.0', 'الإصدار ٢٫٣٫٠'],
  desc: [
    'Researches a market, competitor or audience and delivers a sourced brief your team can act on.',
    'يبحث في سوق أو منافس أو جمهور ويسلّم ملخصًا موثقًا يمكن لفريقك العمل عليه.',
  ],
  cap1: ['Reads your brief and asks before it starts', 'يقرأ ملخصك ويسأل قبل أن يبدأ'],
  cap2: ['Searches the web and cites its sources', 'يبحث في الويب ويوثق مصادره'],
  cap3: ['Delivers a brief in English or Arabic', 'يسلّم الملخص بالإنجليزية أو العربية'],
  cap4: ['Hands off to a writer agent when you approve', 'يسلّم العمل لوكيل كتابة بعد موافقتك'],
  worksIn: ['Works in', 'يعمل في'],
  permsT: ['What it can do', 'ما يمكنه فعله'],
  p1: ['Read tasks in Marketing', 'قراءة مهام التسويق'],
  p2: ['Create drafts for your review', 'إنشاء مسودات لمراجعتك'],
  p3: ['Search the web', 'البحث في الويب'],
  p4: ['Spend up to 200.00 EGP per task', 'إنفاق حتى ٢٠٠٫٠٠ ج.م لكل مهمة'],
  costT: ['Cost', 'التكلفة'],
  costV: ['12.50', '١٢٫٥٠'],
  perTask: ['EGP per completed task', 'ج.م لكل مهمة مكتملة'],
  costN: ['A typical month with 14 tasks runs about 175.00 EGP.', 'شهر عادي بـ ١٤ مهمة يكلّف حوالي ١٧٥٫٠٠ ج.م.'],
  install: ['Install', 'ثبّت'],
  installing: ['Installing...', 'جار التثبيت...'],
  installed: ['Installed', 'مثبّت'],
  open: ['Open', 'افتح'],
  revT: ['Review before install', 'راجع قبل التثبيت'],
  revD: ['Research Specialist will be able to:', 'سيتمكن متخصص البحث من:'],
  confirm: ['Confirm install', 'أكّد التثبيت'],
  cancel: ['Cancel', 'إلغاء'],
  capM: ['Member view', 'عرض العضو'],
  request: ['Request install', 'اطلب التثبيت'],
  requested: ['Request sent. Your admin will review it.', 'أُرسل الطلب. سيراجعه المدير.'],
  memberN: ['Members cannot install agents. A request goes to the workspace admin.', 'الأعضاء لا يمكنهم تثبيت الوكلاء. يذهب الطلب إلى مدير مساحة العمل.'],
  capI: ['Admin, installing', 'المدير، جار التثبيت'],
  capOk: ['Admin, installed', 'المدير، مثبّت'],
  capR: ['Member, request sent', 'العضو، طلب مُرسل'],
} as const;

const Check = ({ ok }: { ok?: boolean }) => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={ok ? 1.7 : 1.8}
    style={ok ? undefined : { color: 'var(--ds-success)', height: 15, width: 15 }}
    viewBox="0 0 24 24"
  >
    {ok ? (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.3l2.4 2.4 4.6-5.2" />
      </>
    ) : (
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    )}
  </svg>
);

const Info = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.4v.2" />
  </svg>
);

const Perms = ({ pick }: { pick: (p: readonly [string, string]) => string }) => (
  <ul className="mk-perms">
    <li>{pick(L.p1)}</li>
    <li>{pick(L.p2)}</li>
    <li>{pick(L.p3)}</li>
    <li>{pick(L.p4)}</li>
  </ul>
);

const AzzarMarketplaceInstall = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [modal, setModal] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [requested, setRequested] = useState(false);

  const confirmInstall = () => {
    setModal(false);
    setInstalling(true);
    setTimeout(() => {
      setInstalling(false);
      setInstalled(true);
    }, 900);
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora">
        <div className="st-wrap">
          <div className="st-brand">
            <span className="azzar-badge azzar-badge--lg">
              <svg aria-label="AZZAR" role="img" viewBox="0 0 256 256">
                <circle className="azz-av-bg" cx="128" cy="128" r="112" />
                <path
                  className="azz-av-st"
                  d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="26"
                />
                <circle className="azz-av-dot" cx="52" cy="172" r="17" />
              </svg>
            </span>
            <span className="azzar-wordmark">AZZAR</span>
          </div>
          <h1 className="st-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="st-sub">{pick(L.sub)}</p>

          <div className="mk-detail">
            <div className="mk-main">
              <div className="mk-head">
                <span className="mk-tile">RS</span>
                <div className="mk-ht">
                  <b>{pick(L.agentName)}</b>
                  <span className="mk-meta">
                    <span>{pick(L.worksIn)}</span> <span>{pick(L.dept)}</span> <span>{pick(L.by)}</span>{' '}
                    <span>{pick(L.ver)}</span>
                  </span>
                </div>
              </div>
              <p className="mk-desc">{pick(L.desc)}</p>
              <ul className="mk-caps">
                {[L.cap1, L.cap2, L.cap3, L.cap4].map((c) => (
                  <li key={c[0]}>
                    <Check />
                    <span>{pick(c)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="mk-side">
              <div className="mk-side-t">{pick(L.permsT)}</div>
              <Perms pick={pick} />
              <div className="mk-cost">
                <span className="mk-side-t">{pick(L.costT)}</span>
                <span className="mk-costv">
                  <b>{pick(L.costV)}</b> <span>{pick(L.perTask)}</span>
                </span>
                <span className="mk-costn">{pick(L.costN)}</span>
              </div>
              <button
                className="ds-btn"
                disabled={installing || installed}
                style={{ width: '100%' }}
                type="button"
                onClick={() => setModal(true)}
              >
                <span>{pick(installed ? L.installed : installing ? L.installing : L.install)}</span>
              </button>
            </aside>
          </div>

          <div className="st-grid" style={{ marginTop: 14 }}>
            <div className="st-card">
              <div className="st-cap">{pick(L.capM)}</div>
              <p className="mk-mnote">
                <Info />
                <span>{pick(L.memberN)}</span>
              </p>
              <button
                className="ds-btn ds-btn--quiet"
                disabled={requested}
                style={{ height: 38, padding: '0 16px', width: 'auto' }}
                type="button"
                onClick={() => setRequested(true)}
              >
                <span>{pick(L.request)}</span>
              </button>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capI)}</div>
              <button
                disabled
                className="ds-btn"
                style={{ alignItems: 'center', display: 'inline-flex', gap: 8, height: 38, padding: '0 16px', width: 'auto' }}
                type="button"
              >
                <svg className="i sp" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 3a9 9 0 1 1-9 9" />
                </svg>
                <span>{pick(L.installing)}</span>
              </button>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capOk)}</div>
              <div className="mk-ok">
                <Check ok />
                <span>{pick(L.installed)}</span>
                <button className="ds-btn ds-btn--quiet lc-mini" type="button">
                  {pick(L.open)}
                </button>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capR)}</div>
              <div className="mk-ok">
                <Check ok />
                <span>{pick(L.requested)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal ? (
        <div className="mk-modal">
          <div aria-labelledby="mhead" aria-modal="true" className="mk-mcard" role="dialog">
            <b id="mhead">{pick(L.revT)}</b>
            <span className="mk-md">{pick(L.revD)}</span>
            <Perms pick={pick} />
            <div className="mk-mactions">
              <button className="ds-btn" style={{ flex: 1 }} type="button" onClick={confirmInstall}>
                <span>{pick(L.confirm)}</span>
              </button>
              <button className="lc-link" type="button" onClick={() => setModal(false)}>
                {pick(L.cancel)}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <span hidden>
        <Link to="/marketplace">{pick(L.back)}</Link>
      </span>
    </div>
  );
});

export default AzzarMarketplaceInstall;
