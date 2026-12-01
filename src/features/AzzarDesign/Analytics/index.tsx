'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg, egp } from '../format';
import { StChip } from '../St';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  "h1": ["Analytics", "التحليلات"],
  "sub": ["Workspace activity and spend, November 2026.", "نشاط مساحة العمل والإنفاق، نوفمبر ٢٠٢٦."],
  "k1": ["Tasks delivered", "المهام المسلّمة"],
  "k1v": ["12", "١٢"],
  "k2": ["Agent spend", "إنفاق الوكلاء"],
  "k2v": ["182.40", "١٨٢٫٤٠"],
  "k3": ["Active agents", "الوكلاء النشطون"],
  "k3v": ["8", "٨"],
  "k4": ["Average per delivered task", "متوسط المهمة المسلّمة"],
  "k4v": ["15.20", "١٥٫٢٠"],
  "egp": ["EGP", "ج.م"],
  "deptT": ["Spend by department", "الإنفاق حسب القسم"],
  "dM": ["Marketing", "التسويق"],
  "dF": ["Finance", "المالية"],
  "dS": ["Sales", "المبيعات"],
  "dSup": ["Support", "الدعم"],
  "dailyT": ["Daily spend, last 14 days", "الإنفاق اليومي، آخر ١٤ يومًا"],
  "statT": ["Tasks by status", "المهام حسب الحالة"],
  "r7": ["7 days", "٧ أيام"],
  "r30": ["30 days", "٣٠ يومًا"],
  "r90": ["90 days", "٩٠ يومًا"],
} as const;

const DEPTS: [keyof typeof L, number][] = [
  ['dM', 84.1],
  ['dS', 40.2],
  ['dF', 29.2],
  ['dSup', 28.9],
];
const DAILY = [8.2, 14.6, 9.4, 18.8, 6.2, 22.4, 12.8, 10.5, 16.4, 11.2, 15.6, 9.8, 14.2, 12.3];
const STATS: [string, number][] = [
  ['delivered', 12],
  ['progress', 2],
  ['approval', 1],
  ['input', 1],
  ['accepted', 1],
  ['created', 1],
];

const AzzarAnalytics = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [range, setRange] = useState('30');

  const mx = Math.max(...DEPTS.map((d) => d[1]));
  const W = 860;
  const H = 170;
  const P = 8;
  const dmx = Math.max(...DAILY);
  const pts = DAILY.map((v, i) => {
    const x = P + (i * (W - 2 * P)) / (DAILY.length - 1);
    const y = H - P - (v / dmx) * (H - 2 * P);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora" style={{ minHeight: '100%' }}>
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
          <div className="an-head">
            <h1 className="st-h1" style={{ margin: 0 }}>
              {pick(L.h1)}{' '}
            </h1>
            <div className="an-range">
              {(['7', '30', '90'] as const).map((r) => (
                <button className={`an-r${range === r ? ' on' : ''}`} key={r} onClick={() => setRange(r)} type="button">
                  {pick(L[`r${r}` as 'r7'])}
                </button>
              ))}
            </div>
          </div>
          <p className="st-sub">{pick(L.sub)}</p>
          <div className="an-kpis">
            <div className="an-kpi">
              <span>{pick(L.k1)}</span>
              <b>{dg(pick(L.k1v), ar)}</b>
            </div>
            <div className="an-kpi">
              <span>{pick(L.k2)}</span>
              <b>
                <span>{dg(pick(L.k2v), ar)}</span> <i>{pick(L.egp)}</i>
              </b>
            </div>
            <div className="an-kpi">
              <span>{pick(L.k3)}</span>
              <b>{dg(pick(L.k3v), ar)}</b>
            </div>
            <div className="an-kpi">
              <span>{pick(L.k4)}</span>
              <b>
                <span>{dg(pick(L.k4v), ar)}</span> <i>{pick(L.egp)}</i>
              </b>
            </div>
          </div>
          <div className="an-grid">
            <div className="an-card">
              <div className="an-ct">{pick(L.dailyT)}</div>
              <div>
                <svg role="img" style={{ display: 'block', width: '100%' }} viewBox={`0 0 ${W} ${H}`}>
                  <polyline
                    fill="none"
                    points={pts}
                    stroke="var(--ds-text)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
            <div className="an-card">
              <div className="an-ct">{pick(L.deptT)}</div>
              <div>
                {DEPTS.map(([k, v]) => (
                  <div className="an-bar" key={k}>
                    <span className="bl">{pick(L[k])}</span>
                    <span className="bt">
                      <i style={{ width: `${Math.round((v / mx) * 100)}%` }} />
                    </span>
                    <span className="bv">{egp(v, ar)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="an-card">
              <div className="an-ct">{pick(L.statT)}</div>
              <div className="an-stats">
                {STATS.map(([st, n]) => (
                  <span className="an-stat" key={st}>
                    <b>{dg(n, ar)}</b>
                    <StChip id={st} size={14} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

AzzarAnalytics.displayName = 'AzzarAnalytics';

export default AzzarAnalytics;
