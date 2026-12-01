'use client';

import '../azzar-ds.css';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { STEP_OF, TASKS, TOTAL_STEPS, UNITS } from '../data';
import { dg, egp } from '../format';
import { StChip, StFig } from '../St';

/**
 * Dashboard, rebuilt on the approved design. Figures are the approved
 * fixture set (see data.ts, TODO(wire) note) until the backend concepts
 * (org KPIs, department spend) exist.
 */
const KPIS = [
  { delta: '3', key: 'db.kDeliv', unit: '', value: '12' },
  { delta: '4', key: 'db.kOnTime', unit: 'db.kPts', value: '92%' },
  { delta: '5', key: 'db.kWait', unit: 'db.kH', value: '14' },
  { delta: '1.80', key: 'db.kCost', unit: 'db.kEgp', value: '15.20' },
];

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
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="db-page">
          <div className="ds-page-head">
            <div className="grow">
              <h1 className="ds-h1">{t('db.title')}</h1>
            </div>
          </div>
          <div className="kpi-head">
            <span className="kpi-cap">{t('db.kPeriod')}</span>
            <span className="kpi-period">{t('db.kPeriodVal')}</span>
          </div>
          <div className="kpi-row">
            {KPIS.map((k) => (
              <article className="kpi-card" key={k.key}>
                <div className="kpi-top">
                  <span className="kpi-lab">{t(k.key)}</span>
                  <span className="kpi-delta good">
                    <b>{dg(k.delta, ar)}</b>
                    {k.unit ? <i>{t(k.unit)}</i> : null}
                  </span>
                </div>
                <div className="kpi-val">{dg(k.value, ar)}</div>
                <div className="kpi-chart" />
                <div className="kpi-cmp">{t('db.kVs')}</div>
              </article>
            ))}
          </div>

          <div className="db-hero">
            <section className="db-needs">
              <div className="db-h">
                <span className="db-h-t">{t('db.needs')}</span>
                <span className="pg-cap">
                  {dg(decisions.length, ar)} {t('db.waitingItems')}
                </span>
              </div>
              <div>
                {featured ? (
                  <div className="db-dec">
                    <div className="db-dec-top">
                      <StChip id={featured.st} />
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
                      </button>
                    </div>
                  </div>
                ) : null}
                {decisions.slice(1).map((x) => (
                  <div className="db-dec-row" key={x.id}>
                    <StFig id={x.st} />
                    <span className="nm">{pick([x.en, x.ar])}</span>
                    <span className="pg-cap">{pick(x.dept)}</span>
                    <span className="db-dec-cost">{egp(x.cost, ar)}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="db-needs">
              <div className="db-h">
                <span className="db-h-t">{t('db.flight')}</span>
                <span className="pg-cap">
                  {dg(running.length, ar)} {t('db.runningItems')}
                </span>
              </div>
              <div>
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
            </section>
          </div>

          <section className="ds-panel">
            <div className="pg-panel-h">
              <span className="pg-panel-t">{t('db.spend')}</span>
              <span className="pg-cap">
                {egp(totalCost, ar)} / {dg(totalLimit.toFixed(2), ar)} {ar ? 'ج.م' : 'EGP'}
              </span>
            </div>
            <div>
              {UNITS.map((u) => {
                const p = Math.round((u.cost / u.limit) * 100);
                const over = u.cost > u.limit;
                return (
                  <div className="db-spendrow" key={u.id}>
                    <div className="db-spendline">
                      <span className="pg-strong">{pick([u.en, u.ar])}</span>
                      <span className="pg-num" style={{ marginInlineStart: 'auto' }}>
                        {egp(u.cost, ar)} / {dg(u.limit.toFixed(2), ar)} {ar ? 'ج.م' : 'EGP'}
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
                          color: over ? 'var(--ds-danger)' : 'var(--ds-muted)',
                          minWidth: 112,
                          textAlign: 'end',
                        }}
                      >
                        {dg(p, ar)}%, {t(over ? 'db.over' : 'db.within')}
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
              <span className="pg-cap">{dg(UNITS.length, ar)}</span>
            </div>
            <div className="db-units-grid">
              {UNITS.map((u) => (
                <a className="db-unit" href="#" key={u.id} onClick={(e) => e.preventDefault()}>
                  <div className="db-unit-top">
                    <span className="ds-avatar">{u.en.charAt(0)}</span>
                    <span className="pg-strong">{pick([u.en, u.ar])}</span>
                  </div>
                  <span className="pg-meta">
                    {dg(u.agents, ar)} {t('db.agents')}, {dg(u.tasks, ar)} {t('db.tasks')}
                  </span>
                  <StChip id={u.status} />
                </a>
              ))}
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

AzzarDashboard.displayName = 'AzzarDashboard';

export default AzzarDashboard;
