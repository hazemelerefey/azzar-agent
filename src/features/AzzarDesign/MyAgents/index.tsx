'use client';

import '../azzar-ds.css';
import './ds-myagents.css';

import { memo, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg } from '../format';
import { StChip } from '../St';

/** Approved page's nd(): Arabic-Indic digits only, decimal point untouched. */
const nd = (v: string | number, ar: boolean): string => {
  const s = String(v);
  return ar ? s.replaceAll(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]) : s;
};

const SEALS: Record<string, ReactNode> = {
  "m_growth-marketing": <><path d="M9.5 22c0-7 5-11 11.5-12" /> <circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_campaigns": <><path d="M9.5 22c0-7 5-11 11.5-12"/><path d="M24.8 12.2l1.6 1.6M26.2 9.5h2.2M24.8 6.8l1.6-1.6"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_lead-generation": <><path d="M9.5 22c0-7 5-11 11.5-12"/><circle cx="12" cy="20" r="1.5"/><circle cx="16.5" cy="15.5" r="1.5"/><circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_research": <><circle cx="14.5" cy="14" r="4.5" /> <path d="M18 17.5l3.5 3.5" /> <circle cx="23.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_brand": <><path d="M10 21c1.5-5 4-8 7-9M14 21c1.5-4 3.5-6.5 6-7.5" /> <circle cx="22.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
  "m_revenue-sales": <><path d="M9.5 22l6-6 3.5 2.5 6.5-8.5" /> <circle cx="25.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_revenue": <><path d="M10 21.5l5-5 3 2 5-6"/><path d="M18 10.5h5v5"/><circle cx="23" cy="22.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_pipeline": <><path d="M10.5 9.5h11l-4.2 5v4.8l-2.6 1.7v-6.5z"/><circle cx="16" cy="23" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_lead-conversion": <><path d="M10 21.5l5-5 3 2 5-6"/><circle cx="15" cy="16.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_deal-closing": <><path d="M10 21.5l5-5 3 2 5-6" /> <path d="M20 12.5h3v3" /> <circle cx="10" cy="21.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "m_money-finance": <><circle cx="15.5" cy="16" r="6.5" /> <path d="M15.5 12.5v7M13 14h5M13 18h5" /> <circle cx="24" cy="9" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_bookkeeping": <><path d="M12 9.5h10M12 22h10M12 9.5V22"/><path d="M16 13.5h4M16 17.5h4"/><circle cx="18" cy="11.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_forecasting": <><path d="M10 21l4-4 2.6 1.8 3.4-3.8"/><path d="M20 15l2.8-3.4 1.2 4" opacity=".6"/><circle cx="23.8" cy="9.5" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_budgeting": <><path d="M10 22V12M14.5 22v-6M19 22v-9" /> <path d="M9.5 9.5h11" opacity=".35" /> <circle cx="22.5" cy="10" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_payroll": <><circle cx="14.5" cy="16" r="6.5"/><path d="M11 16l2.4 2.4 4-4.2"/><circle cx="23" cy="10" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_tax": <><circle cx="14" cy="16" r="6.5"/><path d="M14 16V9.5M14 16l5.6 3.2"/><circle cx="23" cy="10" fill="currentColor" r="1.9" stroke="none"/></>,
  "m_customer-support": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z" /> <circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_satisfaction": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z"/><path d="M13.6 16.2c.8 1 1.9 1.6 2.9 1.6s2.1-.6 2.9-1.6"/><circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_troubleshooting": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z"/><path d="M13.2 12.5l4.6 4.6M17.8 12.5l-4.6 4.6"/><circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_retention": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z"/><path d="M16 17.6c-2.5-1.7-3.1-2.9-3.1-4 0-1 0.8-1.7 1.6-1.7 0.6 0 1.2 0.4 1.5 1 0.3-0.6 0.9-1 1.5-1 0.8 0 1.6 0.7 1.6 1.7 0 1.1-0.6 2.3-3.1 4z"/><circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none"/></>,
  "s_helpdesk": <><path d="M11 18v-3a5 5 0 0110 0v3" /> <path d="M11 18h2v3h-2zM19 18h2v3h-2z" /> <circle cx="23.5" cy="9" fill="currentColor" r="1.9" stroke="none" /></>,
  "s_questions": <><path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z"/><path d="M14.2 13.6c.1-1.2 1-1.9 2.1-1.9 1.1 0 2 .7 2 1.7 0 1.2-1 1.6-2 2.1v.7"/><circle cx="16.3" cy="17" fill="currentColor" r="0.6" stroke="none"/><circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none"/></>,
  "m_protection-legal": <><path d="M16 9.5l6 2v4.8c0 3.6-2.6 5.7-6 6.7-3.4-1-6-3.1-6-6.7v-4.8z" /> <path d="M13.5 15.5l1.8 1.8 3.5-3.4" /></>,
  "m_people-hr": <><path d="M10.5 21.5c0-3 2.2-5 5.5-5s5.5 2 5.5 5" /> <path d="M13 11.5h6" /> <circle cx="21.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "m_technology-it": <><path d="M16 9.5v5.5M16 15l-4.5 3.5M16 15l4.5 3.5" /> <path d="M9.5 12.5h13" opacity=".35" /> <circle cx="11.5" cy="21.5" fill="currentColor" r="1.9" stroke="none" /></>,
  "m_execution-operations": <><path d="M9.5 12h6l-3 4h6l-3 4h6" /> <circle cx="25" cy="22" fill="currentColor" r="1.9" stroke="none" /></>,
};

const Pearl = () => (
  <svg aria-hidden viewBox="0 0 256 256">
    <circle cx="128" cy="128" fill="var(--ds-text)" r="112" />
    <path
      d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168"
      fill="none"
      stroke="var(--ds-bg)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="26"
    />
    <circle cx="52" cy="172" fill="var(--ds-bg)" r="17" />
  </svg>
);

const Seal = ({ id, mgr, variant }: { id: string; mgr?: boolean; variant?: string }) => (
  <span className={`ma-seal ${variant ?? ''}`}>
    <svg aria-hidden viewBox="0 0 32 32">
      <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
      {mgr ? <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" /> : null}
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {SEALS[id]}
      </g>
    </svg>
  </span>
);

/** Fixture departments and agents, exactly the approved static page. TODO(wire). */
const DEPTS = [
 {
  "id": "mkt",
  "en": "Marketing",
  "ar": "التسويق",
  "mgr": "growth-marketing",
  "mname": [
   "Marketing Manager",
   "مدير التسويق"
  ],
  "inst": true,
  "mstate": "progress",
  "mnow": [
   "Splitting the Ramadan brief across three specialists.",
   "بيقسّم ملخص رمضان على ثلاث متخصصين."
  ],
  "mtools": [
   "Campaign plan, content calendar, post drafting",
   "خطة حملة، تقويم محتوى، كتابة منشورات"
  ],
  "specs": [
   {
    "f": "campaigns",
    "n": [
     "Campaigns Specialist",
     "متخصص الحملات"
    ],
    "st": "progress",
    "now": [
     "Drafting 7 posts for the week.",
     "بيكتب 7 منشورات للأسبوع."
    ],
    "tools": [
     "Calendar, post copy",
     "التقويم، نص المنشور"
    ]
   },
   {
    "f": "lead-generation",
    "n": [
     "Leads Specialist",
     "متخصص العملاء المحتملين"
    ],
    "st": "created",
    "now": [
     "Queued: lead list for the Ramadan offer.",
     "في الانتظار: قايمة عملاء لعرض رمضان."
    ],
    "tools": [
     "Public research",
     "بحث عام"
    ]
   },
   {
    "f": "research",
    "n": [
     "Research Specialist",
     "متخصص البحث"
    ],
    "st": "delivered",
    "now": [
     "Delivered 9 facts, each with its page.",
     "سلّم 9 حقايق، كل واحدة بصفحتها."
    ],
    "tools": [
     "Web research, your files",
     "بحث ويب، ملفاتك"
    ]
   },
   {
    "f": "brand",
    "n": [
     "Brand Specialist",
     "متخصص العلامة التجارية"
    ],
    "st": "input",
    "now": [
     "Waiting for your brand voice guide.",
     "منتظر دليل نبرة علامتك."
    ],
    "tools": [
     "Voice check",
     "فحص النبرة"
    ]
   }
  ],
  "total": 4
 },
 {
  "id": "sales",
  "en": "Sales",
  "ar": "المبيعات",
  "mgr": "revenue-sales",
  "mname": [
   "Sales Manager",
   "مدير المبيعات"
  ],
  "inst": true,
  "mstate": "delivered",
  "mnow": [
   "Delivered the offer drafts.",
   "سلّم مسودات العروض."
  ],
  "mtools": [
   "Lead research, offer drafts",
   "بحث العملاء المحتملين، مسودات العروض"
  ],
  "specs": [
   {
    "f": "revenue",
    "n": [
     "Revenue Specialist",
     "متخصص الإيرادات"
    ]
   },
   {
    "f": "pipeline",
    "n": [
     "Pipeline Specialist",
     "متخصص مسار الصفقات"
    ]
   },
   {
    "f": "lead-conversion",
    "n": [
     "Lead Conversion Specialist",
     "متخصص تحويل العملاء"
    ]
   },
   {
    "f": "deal-closing",
    "n": [
     "Deal Closing Specialist",
     "متخصص إغلاق الصفقات"
    ]
   }
  ],
  "total": 4
 },
 {
  "id": "fin",
  "en": "Finance",
  "ar": "المالية",
  "mgr": "money-finance",
  "mname": [
   "Finance Manager",
   "مدير المالية"
  ],
  "inst": true,
  "mstate": "approval",
  "mnow": [
   "Over the limit by 2.20 EGP. Needs your decision.",
   "تعدّى الحد بـ 2.20 ج.م. محتاج قرارك."
  ],
  "mtools": [
   "Invoice matching, reports",
   "مطابقة الفواتير، التقارير"
  ],
  "specs": [
   {
    "f": "bookkeeping",
    "n": [
     "Bookkeeping Specialist",
     "متخصص مسك الدفاتر"
    ]
   },
   {
    "f": "forecasting",
    "n": [
     "Forecasting Specialist",
     "متخصص التوقعات"
    ]
   },
   {
    "f": "budgeting",
    "n": [
     "Budgeting Specialist",
     "متخصص الميزانيات"
    ]
   },
   {
    "f": "payroll",
    "n": [
     "Payroll Specialist",
     "متخصص الرواتب"
    ]
   },
   {
    "f": "tax",
    "n": [
     "Tax Specialist",
     "متخصص الضرائب"
    ]
   }
  ],
  "total": 5
 },
 {
  "id": "sup",
  "en": "Support",
  "ar": "الدعم",
  "mgr": "customer-support",
  "mname": [
   "Support Manager",
   "مدير الدعم"
  ],
  "inst": true,
  "mstate": "delivered",
  "mnow": [
   "Answer drafts delivered from your content.",
   "سلّم مسودات إجابات من محتواك."
  ],
  "mtools": [
   "Answer drafts from company content",
   "مسودات إجابات من محتوى الشركة"
  ],
  "specs": [
   {
    "f": "satisfaction",
    "n": [
     "Satisfaction Specialist",
     "متخصص رضا العملاء"
    ]
   },
   {
    "f": "troubleshooting",
    "n": [
     "Troubleshooting Specialist",
     "متخصص حل الأعطال"
    ]
   },
   {
    "f": "retention",
    "n": [
     "Retention Specialist",
     "متخصص الاحتفاظ بالعملاء"
    ]
   },
   {
    "f": "helpdesk",
    "n": [
     "Helpdesk Specialist",
     "متخصص مكتب المساعدة"
    ]
   },
   {
    "f": "questions",
    "n": [
     "Questions Specialist",
     "متخصص الأسئلة"
    ]
   }
  ],
  "total": 5
 },
 {
  "id": "legal",
  "en": "Legal",
  "ar": "الشؤون القانونية",
  "mgr": "protection-legal",
  "mname": [
   "Legal Manager",
   "مدير الشؤون القانونية"
  ],
  "inst": false,
  "specs": [
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   }
  ],
  "total": 4
 },
 {
  "id": "hr",
  "en": "HR",
  "ar": "الموارد البشرية",
  "mgr": "people-hr",
  "mname": [
   "HR Manager",
   "مدير الموارد البشرية"
  ],
  "inst": false,
  "specs": [
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   }
  ],
  "total": 6
 },
 {
  "id": "it",
  "en": "IT",
  "ar": "التقنية",
  "mgr": "technology-it",
  "mname": [
   "IT Manager",
   "مدير التقنية"
  ],
  "inst": false,
  "specs": [
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   }
  ],
  "total": 4
 },
 {
  "id": "ops",
  "en": "Operations",
  "ar": "العمليات",
  "mgr": "execution-operations",
  "mname": [
   "Operations Manager",
   "مدير العمليات"
  ],
  "inst": false,
  "specs": [
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   },
   {
    "f": "x"
   }
  ],
  "total": 4
 }
] as const;

type Filter = 'all' | 'work' | 'need';

const Kv = ({ k, v }: { k: string; v: string }) => {
  const { t } = useTranslation('design');
  return (
    <div className="ma-kv">
      <i>{t(k)}</i>
      <p>{v}</p>
    </div>
  );
};

const AzzarMyAgents = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [filt, setFilt] = useState<Filter>('all');
  const [toast, setToast] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const fire = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(''), 1800);
  }, []);

  const agents: { st: string }[] = [];
  for (const d of DEPTS) {
    if (d.inst) agents.push({ st: d.mstate ?? 'created' });
    for (const s of d.specs) if (d.inst && 'st' in s && s.st) agents.push({ st: s.st });
  }
  const count = (f: Filter) =>
    agents.filter(
      (a) => f === 'all' || (f === 'work' && a.st === 'progress') || (f === 'need' && (a.st === 'approval' || a.st === 'input')),
    ).length;
  const show = (st: string) =>
    filt === 'all' || (filt === 'work' && st === 'progress') || (filt === 'need' && (st === 'approval' || st === 'input'));

  const inst = DEPTS.filter((d) => d.inst).reduce(
    (a, d) => a + 1 + d.specs.filter((s) => 'st' in s && s.st).length,
    0,
  );

  const fams = DEPTS.filter((d) => d.inst)
    .map((d) => {
      const mshow = show(d.mstate ?? '');
      const cards: ReactNode[] = [];
      let n = 0;
      d.specs.forEach((s) => {
        if ('st' in s && s.st) {
          if (show(s.st)) {
            n += 1;
            cards.push(
              <article className="ma-card" data-open="1" key={s.f} onClick={() => fire(t('ag.opens'))}>
                <div className="ma-card-top">
                  <Seal id={`s_${s.f}`} />
                  <StChip id={s.st} size={15} />
                </div>
                <div>
                  <div className="ma-nm">{pick(s.n)}</div>
                  <div className="ma-sub">{pick([d.en, d.ar])}</div>
                </div>
                <Kv k="ag.now" v={pick(s.now)} />
                <Kv k="ag.tools" v={pick(s.tools)} />
              </article>,
            );
          }
        } else if (filt === 'all') {
          n += 1;
          cards.push(
            <article className="ma-card slot" key={s.f}>
              <div className="ma-card-top">
                <Seal id={`s_${s.f}`} variant="slot" />
              </div>
              <div>
                <div className="ma-nm">{'n' in s ? pick(s.n as unknown as [string, string]) : ''}</div>
                <div className="ma-sub">{pick([d.en, d.ar])}</div>
              </div>
              <p className="ma-slottxt">{t('ag.slot')}</p>
            </article>,
          );
        }
      });
      if (!mshow && n === 0) return null;
      const ib = d.specs.filter((s) => 'st' in s && s.st).length + 1;
      return (
        <section className="ma-fam" key={d.id}>
          <article className="ma-mgr" data-open="1" onClick={() => fire(t('ag.opens'))}>
            <div className="ma-dep">{pick([d.en, d.ar])}</div>
            <div className="ma-mgr-top">
              <Seal mgr id={`m_${d.mgr}`} variant="lg" />
              <div>
                <div className="ma-nm">{pick(d.mname)}</div>
                <div className="ma-sub">{t('ag.manager')}</div>
              </div>
            </div>
            <StChip id={d.mstate ?? 'created'} size={16} />
            <Kv k="ag.now" v={pick(d.mnow ?? ['', ''])} />
            <Kv k="ag.tools" v={pick(d.mtools ?? ['', ''])} />
            <div className="ma-kv">
              <i>
                {dg(ib, ar)} {t('ag.of')} {dg(d.total + 1, ar)} {t('ag.fam')}
              </i>
              <div className="ma-bar">
                {Array.from({ length: d.total + 1 }, (_, i) => (
                  <span className={i < ib ? 'on' : ''} key={i} />
                ))}
              </div>
            </div>
          </article>
          <div className="ma-grid" data-n={d.specs.length}>
            {cards}
          </div>
        </section>
      );
    })
    .filter(Boolean);

  return (
    <>
      <div className="ds-center ds-center--wide">
        <div className="ma">
          <header className="ma-head">
            <div className="ma-head-l">
              <h1 className="ma-title">{t('ag.title')}</h1>
            </div>
            <button className="ds-btn" id="addagent" style={{ height: 40, padding: '0 18px' }} type="button" onClick={() => fire(t('ag.gated'))}>
              <svg className="i" style={{ height: 15, width: 15 }}>
                <use href="#i-plus" />
              </svg>
              <span>{t('ag.add')}</span>
            </button>
          </header>
          <section className="ma-top">
            <article className="ma-orc">
              <div className="ma-pearl" id="pearl">
                <Pearl />
              </div>
              <div className="ma-orc-b">
                <div className="ma-orc-h">
                  <b className="ma-orc-n">AZZAR</b>
                  <span className="ma-role">{t('ag.orc')}</span>
                  <span id="orcst">
                    <StChip id="progress" size={16} />
                  </span>
                </div>
                <p className="ma-orc-p">{t('ag.orchB')}</p>
                <p className="ma-orc-now">{t('ag.orcNow')}</p>
                <div className="ma-orc-k" id="orck">
                  <div className="ma-k">
                    <b>{nd(14, ar)}</b>
                    <span>{t('ag.routed')}</span>
                  </div>
                  <div className="ma-k">
                    <b>
                      {nd('12.60', ar)} {ar ? 'ج.م' : 'EGP'}
                    </b>
                    <span>{t('ag.cost')}</span>
                  </div>
                  <div className="ma-k">
                    <b>{nd(2, ar)}</b>
                    <span>{t('ag.waiting')}</span>
                  </div>
                </div>
              </div>
            </article>
            <div className="ma-tally" id="tally">
              <div className="ma-tile">
                <span>{t('ag.t.inst')}</span>
                <b>
                  {dg(inst, ar)}
                  <small>{t('ag.t.of')}</small>
                </b>
              </div>
              <div className="ma-tile">
                <span>{t('ag.t.work')}</span>
                <b>{dg(count('work'), ar)}</b>
              </div>
              <div className="ma-tile hot">
                <span>{t('ag.t.need')}</span>
                <b>{dg(count('need'), ar)}</b>
              </div>
              <div className="ma-tile">
                <span>{t('ag.t.open')}</span>
                <b>{dg(44 - inst, ar)}</b>
              </div>
            </div>
          </section>
          <div className="ma-filters" id="filters" role="group">
            {(['all', 'work', 'need'] as Filter[]).map((f) => (
              <button aria-pressed={filt === f} className="ma-chip" data-f={f} key={f} type="button" onClick={() => setFilt(f)}>
                {t(`ag.f.${f}`)} <b>{dg(count(f), ar)}</b>
              </button>
            ))}
          </div>
          <div className="ma-fams" id="fams">{fams.length > 0 ? fams : <p className="ma-empty">{t('ag.none')}</p>}</div>
          <section id="rest">
            {filt === 'all' ? (
              <>
                <h2 className="ma-resth">{t('ag.rest')}</h2>
              <div className="ma-restgrid">
                {DEPTS.filter((d) => !d.inst).map((d) => (
                  <article className="ma-card slot" key={d.id}>
                    <div className="ma-card-top">
                      <Seal mgr id={`m_${d.mgr}`} variant="slot" />
                    </div>
                    <div>
                      <div className="ma-nm">{pick(d.mname)}</div>
                      <div className="ma-sub">
                        {dg(d.total, ar)} {t('ag.spec')}
                      </div>
                    </div>
                    <p className="ma-slottxt">{t('ag.mgrSlot')}</p>
                  </article>
                ))}
              </div>
              </>
            ) : null}
          </section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} id="toast" role="status">
        {toast}
      </div>
      <svg aria-hidden="true" style={{ display: 'none' }}>
        <defs>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
        </defs>
      </svg>
    </>
  );
});

AzzarMyAgents.displayName = 'AzzarMyAgents';

export default AzzarMyAgents;
