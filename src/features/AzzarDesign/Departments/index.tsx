'use client';

import '../azzar-ds.css';
import './ds-departments.css';

import { memo, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { dg } from '../format';
import { StChip } from '../St';

/** Approved page's nd(): Arabic-Indic digits only, decimal point untouched. */
const nd = (v: string | number, ar: boolean): string => {
  const s = String(v);
  return ar ? s.replaceAll(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]) : s;
};

const SEALS: Record<string, ReactNode> = {
  "mkt": <><path d="M9.5 22c0-7 5-11 11.5-12" /> <circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "sales": <><path d="M9.5 22l6-6 3.5 2.5 6.5-8.5" /> <circle cx="25.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
  "fin": <><circle cx="15.5" cy="16" r="6.5" /> <path d="M15.5 12.5v7M13 14h5M13 18h5" /> <circle cx="24" cy="9" fill="currentColor" r="1.9" stroke="none" /></>,
  "sup": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z" /> <circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none" /></>,
  "legal": <><path d="M16 9.5l6 2v4.8c0 3.6-2.6 5.7-6 6.7-3.4-1-6-3.1-6-6.7v-4.8z" /> <path d="M13.5 15.5l1.8 1.8 3.5-3.4" /></>,
  "hr": <><path d="M10.5 21.5c0-3 2.2-5 5.5-5s5.5 2 5.5 5" /> <path d="M13 11.5h6" /> <circle cx="21.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "it": <><path d="M16 9.5v5.5M16 15l-4.5 3.5M16 15l4.5 3.5" /> <path d="M9.5 12.5h13" opacity=".35" /> <circle cx="11.5" cy="21.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "ops": <><path d="M9.5 12h6l-3 4h6l-3 4h6" /> <circle cx="25" cy="22" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_campaigns": <><path d="M9.5 22c0-7 5-11 11.5-12"/><path d="M24.8 12.2l1.6 1.6M26.2 9.5h2.2M24.8 6.8l1.6-1.6"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_lead-generation": <><path d="M9.5 22c0-7 5-11 11.5-12"/><circle cx="12" cy="20" r="1.5"/><circle cx="16.5" cy="15.5" r="1.5"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_research": <><circle cx="14.5" cy="14" r="4.5" /> <path d="M18 17.5l3.5 3.5" /> <circle cx="23.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_brand": <><path d="M10 21c1.5-5 4-8 7-9M14 21c1.5-4 3.5-6.5 6-7.5" /> <circle cx="22.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
};

const Seal = ({ id, mgr, variant }: { id: string; mgr?: boolean; variant?: string }) => (
  <span className={`dp-seal ${variant ?? ''}`}>
    <svg aria-hidden viewBox="0 0 32 32">
      <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
      {mgr ? <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" /> : null}
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {SEALS[id]}
      </g>
    </svg>
  </span>
);

type Dept = {
  agents: number;
  ar: string;
  cost: number;
  en: string;
  id: string;
  limit: number;
  ownAr?: string;
  ownEn?: string;
  status: string;
  tasks: [number, number];
  team?: string[];
  toolsAr?: string[];
  toolsEn?: string[];
};

/** Fixture departments, exactly the approved static page. TODO(wire). */
const UNITS: Dept[] = [
  {
    agents: 5,
    ar: 'التسويق',
    cost: 84.1,
    en: 'Marketing',
    id: 'mkt',
    limit: 120,
    ownAr: 'سارة',
    ownEn: 'Sara',
    status: 'progress',
    tasks: [3, 7],
    team: ['mkt', 's_campaigns', 's_lead-generation', 's_research', 's_brand'],
    toolsAr: ['بحث عام', 'خطة حملة', 'تقويم محتوى', 'كتابة منشورات'],
    toolsEn: ['Public research', 'Campaign plan', 'Content calendar', 'Post drafting'],
  },
  { agents: 1, ar: 'المبيعات', cost: 40.2, en: 'Sales', id: 'sales', limit: 80, status: 'delivered', tasks: [2, 5] },
  { agents: 1, ar: 'المالية', cost: 29.2, en: 'Finance', id: 'fin', limit: 27, status: 'approval', tasks: [1, 4] },
  { agents: 1, ar: 'الدعم', cost: 28.9, en: 'Support', id: 'sup', limit: 50, status: 'delivered', tasks: [2, 6] },
];

const OFF: { ar: string; en: string; id: string; n: number }[] = [
  { ar: 'الشؤون القانونية', en: 'Legal', id: 'legal', n: 4 },
  { ar: 'الموارد البشرية', en: 'HR', id: 'hr', n: 6 },
  { ar: 'التقنية', en: 'IT', id: 'it', n: 4 },
  { ar: 'العمليات', en: 'Operations', id: 'ops', n: 4 },
];

const AzzarDepartments = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (en: string, arv: string) => (ar ? arv : en);

  const meter = (cost: number, limit: number) => {
    const w = Math.max(cost, limit);
    const over = cost > limit;
    return (
      <div className="dp-meter">
        <div className="dp-mh">
          <span>{t('dp.spend')}</span>
          <b>
            {nd(cost.toFixed(2), ar)} {t('dp.of')} {nd(limit, ar)} {ar ? 'ج.م' : 'EGP'}
          </b>
        </div>
        <div className="dp-track">
          <div className="dp-fill" style={{ width: `${(cost / w) * 100}%` }} />
          <div className="dp-tick" style={{ insetInlineStart: `${(limit / w) * 100}%` }} />
        </div>
        <div className="dp-foot">
          {over
            ? `${t('dp.over')} ${nd((cost - limit).toFixed(2), ar)} ${ar ? 'ج.م' : 'EGP'}`
            : `${nd((limit - cost).toFixed(2), ar)} ${ar ? 'ج.م' : 'EGP'} ${t('dp.left')}`}
        </div>
      </div>
    );
  };

  const totalCost = UNITS.reduce((a, u) => a + u.cost, 0);
  const totalLimit = UNITS.reduce((a, u) => a + u.limit, 0);

  return (
    <div className="ds-center ds-center--wide">
      <div className="dp">
          <header className="dp-head">
            <div>
              <div className="dp-hrow">
                <h1 className="dp-title">{t('dp.title')}</h1>
              </div>
              <p className="dp-hint">{t('dp.hint')}</p>
            </div>
          </header>
          <section className="dp-grid" id="grid">
            {UNITS.map((u, i) => {
              const nm = pick(u.en, u.ar);
              if (i === 0) {
                return (
                  <article className="dp-card dp-feat" key={u.id}>
                    <div className="dp-top">
                      <div className="dp-id">
                        <Seal mgr id={u.id} variant="lg" />
                        <div>
                          <div className="dp-nm">{nm}</div>
                          <div className="dp-sub">
                            {t('dp.owner')}: {pick(u.ownEn ?? '', u.ownAr ?? '')}
                          </div>
                        </div>
                      </div>
                      <StChip id={u.status} size={16} />
                    </div>
                    <div className="dp-stats">
                      <div className="dp-st">
                        <b>{dg(u.agents, ar)}</b>
                        <span>{t('dp.agents')}</span>
                      </div>
                      <div className="dp-st">
                        <b>
                          {dg(u.tasks[0], ar)}
                          <small>
                            {' '}
                            {t('dp.of')} {dg(u.tasks[1], ar)}
                          </small>
                        </b>
                        <span>{t('dp.tasks')}</span>
                      </div>
                      <div className="dp-st">
                        <b>
                          {dg(70, ar)}
                          {ar ? '٪' : '%'}
                        </b>
                        <span>{t('dp.limit')}</span>
                      </div>
                    </div>
                    {meter(u.cost, u.limit)}
                    <div>
                      <div className="dp-cap">{t('dp.tools')}</div>
                      <div className="dp-tl">
                        {(ar ? u.toolsAr : u.toolsEn)?.map((tool) => <span key={tool}>{tool}</span>)}
                      </div>
                    </div>
                    <div>
                      <div className="dp-cap">{t('dp.team')}</div>
                      <div className="dp-team">
                        {u.team?.map((k) => <Seal id={k} key={k} mgr={k === 'mkt'} variant="sm" />)}
                      </div>
                    </div>
                    <Link className="dp-open" to="/department">
                      {t('dp.open')}
                    </Link>
                  </article>
                );
              }
              return (
                <Link className="dp-card" key={u.id} to="/department">
                  <div className="dp-top">
                    <div className="dp-id">
                      <Seal mgr id={u.id} />
                      <div>
                        <div className="dp-nm">{nm}</div>
                        <div className="dp-sub">{t('dp.noowner')}</div>
                      </div>
                    </div>
                  </div>
                  <StChip id={u.status} size={15} />
                  <div className="dp-sub" style={{ color: 'var(--ds-text)', fontWeight: 650 }}>
                    {dg(u.agents, ar)}{' '}
                    {ar ? (u.agents === 1 ? 'وكيل مثبّت' : 'وكلاء مثبّتين') : u.agents === 1 ? 'agent installed' : 'agents installed'}
                    , {dg(u.tasks[0], ar)} {t('dp.of')} {dg(u.tasks[1], ar)} {t('dp.tasks').toLowerCase()}
                  </div>
                  {meter(u.cost, u.limit)}
                </Link>
              );
            })}
            <article className="dp-card dp-total">
              <div className="dp-cap" style={{ margin: 0 }}>
                {t('dp.totalH')}
              </div>
              <div className="dp-big">
                {nd(totalCost.toFixed(2), ar)} {ar ? 'ج.م' : 'EGP'}
                <small>
                  {t('dp.of')} {nd(totalLimit, ar)} {ar ? 'ج.م' : 'EGP'} {t('dp.totalOf')}
                </small>
              </div>
              <div className="dp-foot">{t('dp.overN')}</div>
            </article>
          </section>
          <h2 className="dp-h2">{t('dp.off')}</h2>
          <section className="dp-off" id="off">
            {OFF.map((o) => (
              <article className="dp-card" key={o.id}>
                <div className="dp-id">
                  <Seal mgr id={o.id} variant="slot" />
                  <div>
                    <div className="dp-nm">{pick(o.en, o.ar)}</div>
                    <div className="dp-sub">
                      {dg(o.n, ar)} {t('dp.specs')}
                    </div>
                  </div>
                </div>
                <div className="dp-sub" style={{ color: 'var(--ds-text)', fontWeight: 600 }}>
                  {t('dp.offB')}
                </div>
              </article>
            ))}
          </section>
      </div>
    </div>
  );
});

AzzarDepartments.displayName = 'AzzarDepartments';

export default AzzarDepartments;
