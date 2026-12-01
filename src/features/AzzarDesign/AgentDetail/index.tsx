'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { TASKS, UNITS } from '../data';
import { dg, egp } from '../format';
import { StChip } from '../St';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  back: ['My Agents', 'وكلائي'],
  h1: ['Campaigns Specialist', 'متخصص الحملات'],
  role: ['Specialist', 'متخصص'],
  reports: ['Reports to Marketing Manager', 'يتبع مدير التسويق'],
  nowT: ['Doing now', 'يعمل الآن'],
  nowB: ['Drafting 7 posts for the week.', 'بيكتب ٧ منشورات للأسبوع.'],
  recentT: ['Recent tasks', 'المهام الأخيرة'],
  s1: ['Tasks this month', 'مهام هذا الشهر'],
  s2: ['Cost this month', 'تكلفة هذا الشهر'],
  s3: ['Average per task', 'متوسط المهمة'],
  limit: ['Department spend, November', 'إنفاق القسم، نوفمبر'],
  toolsT: ['Tools', 'الأدوات'],
  tool1: ['Calendar', 'التقويم'],
  tool2: ['Post copy', 'نص المنشور'],
  instT: ['Instructions', 'التعليمات'],
  instB: [
    'Write in the brand voice. Keep posts under 90 words. Ask before publishing anything.',
    'اكتب بنبرة العلامة. اجعل المنشور أقل من ٩٠ كلمة. اسأل قبل نشر أي شيء.',
  ],
  pause: ['Pause agent', 'أوقف الوكيل'],
  resume: ['Resume', 'استأنف'],
} as const;

const AzzarAgentDetail = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [paused, setPaused] = useState(false);

  // Cross-page data: tasks of this agent from the shared dataset (t1, t3).
  const mine = TASKS.filter((t) => t.agent[0] === L.h1[0]);
  const cost = mine.reduce((s, t) => s + t.cost, 0);
  const avg = mine.length ? cost / mine.length : 0;
  const mkt = UNITS.find((u) => u.id === 'mkt');
  const pct = mkt ? Math.round((mkt.cost / mkt.limit) * 100) : 0;

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora">
        <div className="st-wrap">
          <Link className="ad-back" to="/my-agents">
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              style={{ height: 15, width: 15 }}
              viewBox="0 0 24 24"
            >
              <path d="M14 6l-6 6 6 6" />
            </svg>
            <span>{pick(L.back)}</span>
          </Link>
          <div className="ad-head">
            <span className="ad-tile">CS</span>
            <div className="ad-ht">
              <h1 className="st-h1" style={{ margin: 0 }}>
                <span>{pick(L.h1)}</span>{' '}
              </h1>
              <span className="ad-meta">
                {pick(L.role)}, {mkt ? pick([mkt.en, mkt.ar]) : ''}
              </span>
              <span className="ad-meta2">{pick(L.reports)}</span>
            </div>
            <span className="ad-st">
              <StChip id={paused ? 'stopped' : 'progress'} size={15} />
            </span>
          </div>
          <div className="ad-grid">
            <div className="ad-main">
              <div className="ad-card ad-now">
                <div className="ad-ct">{pick(L.nowT)}</div>
                <p>{pick(L.nowB)}</p>
              </div>
              <div className="ad-card">
                <div className="ad-ct">{pick(L.recentT)}</div>
                {mine.map((t) => (
                  <div className="ad-row" key={t.id}>
                    <div className="tt">
                      <b>{ar ? t.ar : t.en}</b>
                    </div>
                    <StChip id={t.st} size={13} />
                    <span className="c">
                      {egp(t.cost, ar)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="ad-side">
              <div className="ad-card ad-stats">
                <div className="ad-stat">
                  <span>{pick(L.s1)}</span>
                  <b>{dg(mine.length, ar)}</b>
                </div>
                <div className="ad-stat">
                  <span>{pick(L.s2)}</span>
                  <b>{egp(cost, ar)}</b>
                </div>
                <div className="ad-stat">
                  <span>{pick(L.s3)}</span>
                  <b>{egp(avg, ar)}</b>
                </div>
                {mkt ? (
                  <div className="ad-limit">
                    <span className="ad-ll">{pick(L.limit)}</span>
                    <span className="ad-lv">{`${pick([mkt.en, mkt.ar])} ${egp(mkt.cost, ar)} ${ar ? 'من' : 'of'} ${egp(mkt.limit, ar)}`}</span>
                    <span className="ad-ltrack">
                      <i style={{ width: `${pct}%` }} />
                    </span>
                  </div>
                ) : null}
              </div>
              <div className="ad-card">
                <div className="ad-ct">{pick(L.toolsT)}</div>
                <div className="ad-tools">
                  <span>{pick(L.tool1)}</span>
                  <span>{pick(L.tool2)}</span>
                </div>
              </div>
              <div className="ad-card">
                <div className="ad-ct">{pick(L.instT)}</div>
                <p className="ad-inst">{pick(L.instB)}</p>
              </div>
              <button
                className="ds-btn ds-btn--quiet"
                style={{ width: '100%' }}
                type="button"
                onClick={() => setPaused((p) => !p)}
              >
                <span>{pick(paused ? L.resume : L.pause)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarAgentDetail;
