'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { dg, egp } from '../format';
import { StChip } from '../St';

const SEALS: Record<string, ReactNode> = {
  "mgr": <><path d="M9.5 22c0-7 5-11 11.5-12" /> <circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "camp": <><path d="M9.5 22c0-7 5-11 11.5-12"/><path d="M24.8 12.2l1.6 1.6M26.2 9.5h2.2M24.8 6.8l1.6-1.6"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "lead": <><path d="M9.5 22c0-7 5-11 11.5-12"/><circle cx="12" cy="20" r="1.5"/><circle cx="16.5" cy="15.5" r="1.5"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "res": <><circle cx="14.5" cy="14" r="4.5" /> <path d="M18 17.5l3.5 3.5" /> <circle cx="23.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "brand": <><path d="M10 21c1.5-5 4-8 7-9M14 21c1.5-4 3.5-6.5 6-7.5" /> <circle cx="22.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
};

const Seal = ({ id, mgr, variant }: { id: string; mgr?: boolean; variant?: string }) => (
  <span className={`dd-seal ${variant ?? ''}`}>
    <svg aria-hidden viewBox="0 0 32 32">
      <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
      {mgr ? <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" /> : null}
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {SEALS[id]}
      </g>
    </svg>
  </span>
);

/** Fixture department detail (Marketing), exactly the approved static page. TODO(wire). */
const AG = [
  { ar: 'مدير التسويق', en: 'Marketing Manager', k: 'mgr', mgr: true, nowAr: 'بيقسّم ملخص رمضان على ثلاث متخصصين.', nowEn: 'Splitting the Ramadan brief across three specialists.', spend: 14.2, st: 'progress' },
  { ar: 'متخصص الحملات', en: 'Campaigns Specialist', k: 'camp', nowAr: 'بيكتب ٧ منشورات للأسبوع.', nowEn: 'Drafting 7 posts for the week.', spend: 36.9, st: 'progress' },
  { ar: 'متخصص العملاء المحتملين', en: 'Leads Specialist', k: 'lead', nowAr: 'في الانتظار: قايمة عملاء لعرض رمضان.', nowEn: 'Queued: lead list for the Ramadan offer.', spend: 6.4, st: 'created' },
  { ar: 'متخصص البحث', en: 'Research Specialist', k: 'res', nowAr: 'سلّم ٩ حقايق، كل واحدة بصفحتها.', nowEn: 'Delivered 9 facts, each with its page.', spend: 19.8, st: 'delivered' },
  { ar: 'متخصص العلامة التجارية', en: 'Brand Specialist', k: 'brand', nowAr: 'منتظر دليل نبرة علامتك.', nowEn: 'Waiting for your brand voice guide.', spend: 6.8, st: 'input' },
];

const TK = [
  { agent: ['Campaigns Specialist', 'متخصص الحملات'], ar: 'خطة حملة رمضان ومسودات المنشورات', cost: 120, en: 'Ramadan campaign plan and post drafts', id: 't1', st: 'approval' },
  { agent: ['Research Specialist', 'متخصص البحث'], ar: 'بحث المنافسين: تطبيقات التوصيل في القاهرة', cost: 85, en: 'Competitor research: Cairo delivery apps', id: 't2', st: 'delivered' },
  { agent: ['Campaigns Specialist', 'متخصص الحملات'], ar: 'تقويم المحتوى الأسبوعي، أبريل', cost: 105, en: 'Weekly content calendar, April', id: 't3', st: 'input' },
] as const;

const FILES: [string, string, string][] = [
  ['Brand logo', 'شعار العلامة', 'PDF'],
  ['Brand voice', 'نبرة العلامة', 'DOCX'],
  ['Product images', 'صور المنتجات', 'ZIP'],
];

const TOOLS: [string, string][] = [
  ['Public research', 'بحث عام'],
  ['Campaign plan', 'خطة حملة'],
  ['Content calendar', 'تقويم محتوى'],
  ['Post drafting', 'كتابة منشورات'],
];

const COST = 84.1;
const LIMIT = 120;

const AzzarDepartmentDetail = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [toast, setToast] = useState('');

  const fire = () => {
    setToast(t('dd.open'));
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="dd">
          <Link className="dd-back" to="/departments">
            <svg
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              style={{ height: 14, width: 14 }}
              viewBox="0 0 24 24"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
            <span>{t('dd.back')}</span>
          </Link>
          <header className="dd-head">
            <div className="dd-id">
              <Seal mgr id="mgr" />
              <div>
                <div className="dd-hrow">
                  <h1 className="dd-title">{ar ? 'التسويق' : 'Marketing'}</h1>
                </div>
                <div className="dd-sub">
                  {t('dd.owner')}: {ar ? 'سارة' : 'Sara'}
                </div>
              </div>
            </div>
            <StChip id="progress" size={17} />
          </header>
          <section className="dd-top">
            <article className="dd-card dd-mgr">
              <Seal mgr id="mgr" variant="lg" />
              <div>
                <div className="dd-cap">{t('dd.mgr')}</div>
                <div className="dd-nm">{ar ? 'مدير التسويق' : 'Marketing Manager'}</div>
              </div>
              <StChip id="progress" size={16} />
              <p className="dd-p">{t('dd.reports')}</p>
              <div>
                <div className="dd-cap">{t('dd.tools')}</div>
                <div className="dd-tl">
                  {TOOLS.map((tool) => (
                    <span key={tool[0]}>{pick(tool)}</span>
                  ))}
                </div>
              </div>
            </article>
            <article className="dd-card dd-spend">
              <div className="dd-cap" style={{ margin: 0 }}>
                {t('dd.spend')}
              </div>
              <div className="dd-big">
                <b>{egp(COST, ar)}</b>
                <span>
                  {t('dd.of')} {dg(LIMIT, ar)} {ar ? 'ج.م' : 'EGP'}, {egp(LIMIT - COST, ar)} {t('dd.left')}
                </span>
              </div>
              <div className="dd-track">
                <div className="dd-fill" style={{ width: `${(COST / LIMIT) * 100}%` }} />
                <div className="dd-tick" />
              </div>
              <div>
                <div className="dd-cap">{t('dd.by')}</div>
                <div className="dd-seg">
                  {AG.map((a) => (
                    <i key={a.k} style={{ flex: a.spend }} />
                  ))}
                </div>
              </div>
              <div className="dd-leg">
                {AG.map((a) => (
                  <span key={a.k}>
                    {pick([a.en, a.ar])}
                  </span>
                ))}
              </div>
            </article>
          </section>
          <section>
            <h2 className="dd-h2">{t('dd.team')}</h2>
            <div className="dd-specs">
              {AG.slice(1).map((a) => (
                <article className="dd-sp" key={a.k} onClick={fire}>
                  <div className="dd-sp-top">
                    <Seal id={a.k} />
                    <StChip id={a.st} size={15} />
                  </div>
                  <div className="dd-nm">{pick([a.en, a.ar])}</div>
                  <div>
                    <div className="dd-cap">{t('dd.now')}</div>
                    <p>{pick([a.nowEn, a.nowAr])}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="dd-low">
            <div>
              <h2 className="dd-h2">{t('dd.tasks')}</h2>
              <div className="dd-tasks">
                {TK.map((x) => (
                  <article className="dd-tk" key={x.id} onClick={fire}>
                    <div>
                      <StChip id={x.st} size={16} />
                      <h3>{pick([x.en, x.ar])}</h3>
                      <small>{pick(x.agent)}</small>
                    </div>
                    <div>
                      <div className="dd-cap" style={{ marginBottom: 2 }}>
                        {t('dd.taskCost')}
                      </div>
                      <div className="c">{egp(x.cost, ar)}</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <h2 className="dd-h2">{t('dd.files')}</h2>
              <div className="dd-files">
                {FILES.map((f) => (
                  <div className="dd-fl" key={f[0]} onClick={fire}>
                    <b>{f[2]}</b>
                    <span>{pick([f[0], f[1]])}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarDepartmentDetail.displayName = 'AzzarDepartmentDetail';

export default AzzarDepartmentDetail;
