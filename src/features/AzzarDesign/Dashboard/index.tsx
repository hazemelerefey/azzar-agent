'use client';

import '../azzar-ds.css';
import './ds-dashboard.css';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { STEP_OF, TASKS, TOTAL_STEPS, UNITS } from '../data';
import { dg, egp } from '../format';
import { StChip, StFig } from '../St';

/**
 * Dashboard, a verbatim JSX conversion of the approved azzar-01-dashboard
 * content: same DOM structure, classes, inline styles, SVGs (including the
 * KPI sparklines) and copy. Figures are the approved fixture set (see
 * data.ts, TODO(wire) note) until the backend concepts exist. The approved
 * page behavior is kept: decision buttons gate to the toast. Judgment calls
 * disclosed to Main: department tiles link to the app's departments page
 * (the approved target was its standalone department page), and the chevron
 * in "Open task" is a plain inline SVG (the approved <use> symbol).
 */

const AzzarDashboard = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const [toast, setToast] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  const gate = useCallback(
    (key: string) => {
      setToast(t(key));
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToast(''), 1800);
    },
    [t],
  );

  const decisions = TASKS.filter((x) => x.st === 'approval' || x.st === 'input');
  const running = TASKS.filter((x) => x.st === 'progress' || x.st === 'created');
  const featured = decisions[0];
  const totalCost = UNITS.reduce((a, u) => a + u.cost, 0);
  const totalLimit = UNITS.reduce((a, u) => a + u.limit, 0);
  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);

  return (
    <>
      <div className="ds-center ds-center--wide">
        <div className="db-page">
          <div className="ds-page-head">
            <div className="grow">
              <h1 className="ds-h1">
                <span>{t('db.title')}</span>{' '}
              </h1>
            </div>
          </div>

          <div className="kpi-head">
            <span className="kpi-cap">{t('db.kPeriod')}</span>
            <span className="kpi-period">{t('db.kPeriodVal')}</span>
          </div>
          <div className="kpi-row">
            <article className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-lab">{t('db.kDeliv')}</span>
                <span className="kpi-delta good">
                  <svg aria-hidden="true" viewBox="0 0 10 10">
                    <path d="M5 1.4 9 7H1Z" />
                  </svg>
                  <b>{dg('3', ar)}</b>
                </span>
              </div>
              <div className="kpi-val">{dg('12', ar)}</div>
              <div className="kpi-chart">
                <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 120 40">
                  <line className="base" x1="0" x2="120" y1="39.5" y2="39.5" />
                  <rect height="5.0" rx="1.5" width="12.0" x="0.0" y="34.0" />
                  <rect height="5.0" rx="1.5" width="12.0" x="21.6" y="34.0" />
                  <rect height="10.0" rx="1.5" width="12.0" x="43.2" y="29.0" />
                  <rect height="20.0" rx="1.5" width="12.0" x="64.8" y="19.0" />
                  <rect height="15.0" rx="1.5" width="12.0" x="86.4" y="24.0" />
                  <rect className="cur" height="30.0" rx="1.5" width="12.0" x="108.0" y="9.0" />
                </svg>
              </div>
              <div className="kpi-cmp">{t('db.kVs')}</div>
            </article>
            <article className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-lab">{t('db.kOnTime')}</span>
                <span className="kpi-delta good">
                  <svg aria-hidden="true" viewBox="0 0 10 10">
                    <path d="M5 1.4 9 7H1Z" />
                  </svg>
                  <b>{dg('4', ar)}</b> <i>{t('db.kPts')}</i>
                </span>
              </div>
              <div className="kpi-val">{dg('92%', ar)}</div>
              <div className="kpi-chart">
                <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 120 40">
                  <line className="base" x1="0" x2="120" y1="39.5" y2="39.5" />
                  <path
                    className="ar"
                    d="M2.0,39.0 L25.2,31.5 L48.4,35.2 L71.6,24.0 L94.8,24.0 L118.0,9.0 L118.0,39 L2.0,39 Z"
                  />
                  <polyline
                    className="ln"
                    points="2.0,39.0 25.2,31.5 48.4,35.2 71.6,24.0 94.8,24.0 118.0,9.0"
                  />
                </svg>
              </div>
              <div className="kpi-cmp">{t('db.kVs')}</div>
            </article>
            <article className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-lab">{t('db.kWait')}</span>
                <span className="kpi-delta good">
                  <svg aria-hidden="true" viewBox="0 0 10 10">
                    <path d="M5 8.6 1 3h8Z" />
                  </svg>
                  <b>{dg('5', ar)}</b> <i>{t('db.kH')}</i>
                </span>
              </div>
              <div className="kpi-val">
                {dg('14', ar)}
                <i>{t('db.kH')}</i>
              </div>
              <div className="kpi-chart">
                <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 120 40">
                  <line className="base" x1="0" x2="120" y1="39.5" y2="39.5" />
                  <path
                    className="ln"
                    d="M2.0,9.0 H25.2 V16.5 H48.4 V21.5 H71.6 V24.0 H94.8 V26.5 H118.0 V39.0"
                  />
                </svg>
              </div>
              <div className="kpi-cmp">{t('db.kVs')}</div>
            </article>
            <article className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-lab">{t('db.kCost')}</span>
                <span className="kpi-delta good">
                  <svg aria-hidden="true" viewBox="0 0 10 10">
                    <path d="M5 8.6 1 3h8Z" />
                  </svg>
                  <b>{dg('1.80', ar)}</b> <i>{t('db.kEgp')}</i>
                </span>
              </div>
              <div className="kpi-val">
                {dg('15.20', ar)}
                <i>{t('db.kEgp')}</i>
              </div>
              <div className="kpi-chart">
                <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 120 40">
                  <line className="base" x1="0" x2="120" y1="39.5" y2="39.5" />
                  <rect className="cur" height="5.5" rx="2.5" width="90.9" x="2" y="0.0" />
                  <rect height="5.5" rx="2.5" width="101.6" x="2" y="6.9" />
                  <rect height="5.5" rx="2.5" width="105.2" x="2" y="13.8" />
                  <rect height="5.5" rx="2.5" width="108.2" x="2" y="20.7" />
                  <rect height="5.5" rx="2.5" width="111.2" x="2" y="27.6" />
                  <rect height="5.5" rx="2.5" width="116.0" x="2" y="34.5" />
                  <line className="axis" x1="1.5" x2="1.5" y1="0" y2="40" />
                </svg>
              </div>
              <div className="kpi-cmp">{t('db.kVs')}</div>
            </article>
          </div>

          <div className="db-hero">
            <section className="db-needs">
              <div className="db-h">
                <span className="db-h-t">{t('db.needs')}</span>
                <span className="pg-cap" id="needscap">
                  {dg(decisions.length, ar)} {t('db.waitingItems')}
                </span>
              </div>
              <div id="decisions">
                {featured ? (
                  <div className="db-dec">
                    <div className="db-dec-top">
                      <StChip id={featured.st} size={15} />
                      <span className="db-dec-cost">{egp(featured.cost, ar)}</span>
                    </div>
                    <h2 className="db-dec-name">{pick([featured.en, featured.ar])}</h2>
                    <p className="db-dec-meta">
                      {pick(featured.dept)}, {pick(featured.agent)}
                      {featured.wait
                        ? `, ${t('db.waiting')} ${dg(featured.wait, ar)} ${t('db.hours')}`
                        : ''}
                    </p>
                    <p className="db-dec-what">
                      {pick(featured.scope)}.{' '}
                      {t(featured.st === 'approval' ? 'db.whatApprove' : 'db.whatInput')}
                    </p>
                    <div className="db-dec-act">
                      <button
                        className="ds-btn"
                        style={{ fontSize: 13, height: 34, padding: '0 16px' }}
                        type="button"
                        onClick={() => gate('db.approveToast')}
                      >
                        {t('db.approve')}
                      </button>
                      <button
                        className="ds-btn--ghost"
                        style={{ fontSize: 13, height: 34, padding: '0 16px' }}
                        type="button"
                        onClick={() => gate('db.rejectToast')}
                      >
                        {t('db.reject')}
                      </button>
                      <button className="db-open" type="button" onClick={() => gate('db.openToast')}>
                        <span>{t('db.openTask')}</span>
                        <svg className="i" style={{ height: 13, width: 13 }}>
                          <use href="#i-chevron-right" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ) : null}
                {decisions.slice(1).map((x) => (
                  <div className="db-dec-row" key={x.id}>
                    <StFig id={x.st} size={15} />
                    <span className="nm">{pick([x.en, x.ar])}</span>
                    <span className="pg-cap">{pick(x.dept)}</span>
                    <span className="db-dec-cost">{egp(x.cost, ar)}</span>
                  </div>
                ))}
              </div>
            </section>
            <aside className="db-flight">
              <div className="db-h">
                <span className="db-h-t">{t('db.flight')}</span>
                <span className="pg-cap" id="flightcap">
                  {dg(running.length, ar)} {t('db.runningItems')}
                </span>
              </div>
              <div id="running">
                {running.map((x) => {
                  const s = STEP_OF[x.id] ?? 0;
                  return (
                    <div className="db-run" key={x.id}>
                      <div className="db-run-name">{pick([x.en, x.ar])}</div>
                      <div className="db-run-meta">
                        {pick(x.agent)}, {t('db.step')} {dg(s + 1, ar)} {t('db.of')}{' '}
                        {dg(TOTAL_STEPS, ar)}
                      </div>
                      <div className="db-track">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <i className={i <= s ? 'on' : undefined} key={i} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>

          <section className="ds-panel">
            <div className="pg-panel-h">
              <span className="pg-panel-t">{t('db.spend')}</span>
              <span className="pg-cap" id="spendtot">
                {egp(totalCost, ar)} / {dg(totalLimit.toFixed(2), ar)} {ar ? 'ج.م' : 'EGP'}
              </span>
            </div>
            <div id="spendrows">
              {UNITS.map((u) => {
                const p = Math.round((u.cost / u.limit) * 100);
                const over = u.cost > u.limit;
                return (
                  <div className="db-spendrow" key={u.id}>
                    <div className="db-spendline">
                      <span className="pg-strong">{pick([u.en, u.ar])}</span>
                      <span className="pg-num" style={{ marginInlineStart: 'auto' }}>
                        {egp(u.cost, ar)} / {dg(u.limit, ar)} {ar ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                    <div className="db-spendline">
                      <div className="bar">
                        <span
                          style={{
                            background: over ? 'var(--ds-danger)' : 'var(--ds-accent)',
                            width: `${Math.min(100, p)}%`,
                          }}
                        />
                      </div>
                      <span
                        className="pg-cap"
                        style={{
                          color: over ? 'var(--ds-danger)' : 'var(--ds-text-2)',
                          minWidth: 112,
                          textAlign: 'end',
                        }}
                      >
                        {dg(`${p}%`, ar)}, {t(over ? 'db.over' : 'db.within')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="db-units">
            <div className="db-h">
              <span className="db-h-t">{t('db.depts')}</span>
              <span className="pg-cap" id="unitscap">
                {dg(UNITS.length, ar)}
              </span>
            </div>
            <div className="db-units-grid" id="depttiles">
              {UNITS.map((u) => (
                <Link className="db-unit" key={u.id} to="/departments">
                  <div className="db-unit-top">
                    <span className="ds-avatar">{u.en.charAt(0)}</span>
                    <span className="pg-strong">{pick([u.en, u.ar])}</span>
                  </div>
                  <span className="pg-meta">
                    {dg(u.agents, ar)} {t('db.agents')}, {dg(u.tasks, ar)} {t('db.tasks')}
                  </span>
                  <StChip id={u.status} size={15} />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} id="toast" role="status">
        {toast}
      </div>
      <svg aria-hidden="true" style={{ display: 'none' }}>
        <defs>
          <symbol id="i-chevron-right" viewBox="0 0 24 24">
            <path d="M9 6l6 6-6 6" />
          </symbol>
        </defs>
      </svg>
    </>
  );
});

AzzarDashboard.displayName = 'AzzarDashboard';

export default AzzarDashboard;
