'use client';

import '../azzar-ds.css';

import { memo, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { type DesignTask,TASKS } from '../data';
import { dg, egp } from '../format';
import { StChip, StFig } from '../St';

const STAGE: Record<string, number> = {
  accepted: 6,
  approval: 5,
  created: 1,
  delivered: 6,
  input: 3,
  progress: 3,
};

const COLS = [
  { cls: 'new', id: 'created', sts: ['created'] },
  { cls: 'flow', id: 'progress', sts: ['progress'] },
  { cls: 'done', id: 'done', sts: ['delivered', 'accepted'] },
];

type Filter = 'active' | 'all' | 'done' | 'needs';

const match = (t: DesignTask, f: Filter): boolean => {
  if (f === 'all') return true;
  if (f === 'active') return t.st === 'created' || t.st === 'progress';
  if (f === 'needs') return t.st === 'input' || t.st === 'approval';
  return t.st === 'delivered' || t.st === 'accepted' || t.st === 'declined' || t.st === 'stopped';
};

/**
 * Tasks board, rebuilt on the approved design. Fixture tasks (data.ts,
 * TODO(wire)); approve/reject update local state and fire the design's
 * toasts, exactly like the approved page.
 */
const AzzarTasksBoard = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const [tasks, setTasks] = useState(TASKS);
  const [filter, setFilter] = useState<Filter>('all');
  const [quick, setQuick] = useState('');
  const [toast, setToast] = useState('');

  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);
  const tid = (x: DesignTask) => `T-${100 + tasks.indexOf(x) + 1}`;
  const fireToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };

  const needs = useMemo(
    () => (filter === 'active' || filter === 'done' ? [] : tasks.filter((x) => x.st === 'approval' || x.st === 'input')),
    [tasks, filter],
  );
  const totalCost = tasks.reduce((a, x) => a + x.cost, 0);

  const act = (id: string, ok: boolean) => {
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, st: ok ? 'progress' : 'stopped' } : x)));
    fireToast(t(ok ? 'mh.approvedMsg' : 'mh.rejectedMsg'));
  };

  const rail = (st: string) => {
    const n = STAGE[st] || 0;
    return (
      <>
        <div className="tb-rail">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i className={i < n ? 'on' : undefined} key={i} />
          ))}
        </div>
        <span className="tb-rail-l">
          {t('tb.stage')} {dg(n, ar)} {t('tb.of')} {dg(6, ar)}
        </span>
      </>
    );
  };

  const card = (x: DesignTask, cls: string) => {
    const meta = `${pick(x.dept)}, ${pick(x.agent)}`;
    if (cls === 'new')
      return (
        <a className="tb-card tb-card--new" href="#" key={x.id} onClick={(e) => e.preventDefault()}>
          <span className="tb-id">{tid(x)}</span>
          <span className="tb-card-t">{pick([x.en, x.ar])}</span>
          <span className="tb-card-m">{meta}</span>
          <div className="tb-card-f">
            <StChip id={x.st} size={14} />
            <span className="tb-cost">{egp(x.cost, ar)}</span>
          </div>
        </a>
      );
    if (cls === 'done')
      return (
        <a className="tb-card tb-card--done" href="#" key={x.id} onClick={(e) => e.preventDefault()}>
          <span className="tb-card-t">
            {tid(x)} {pick([x.en, x.ar])}
          </span>
          <span className="tb-cost">{egp(x.cost, ar)}</span>
          <span className="tb-card-m">{meta}</span>
          <div className="tb-card-f">
            <StChip id={x.st} size={14} />
          </div>
        </a>
      );
    return (
      <a className="tb-card" href="#" key={x.id} onClick={(e) => e.preventDefault()}>
        <span className="tb-id">{tid(x)}</span>
        <span className="tb-card-t">{pick([x.en, x.ar])}</span>
        <span className="tb-card-m">{meta}</span>
        {rail(x.st)}
        <span className="tb-card-m">{pick(x.scope)}</span>
        <div className="tb-card-f">
          <StChip id={x.st} size={14} />
          <span className="tb-cost">{egp(x.cost, ar)}</span>
        </div>
      </a>
    );
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="tb-page">
          <header className="tb-head">
            <div className="tb-head-l">
              <h1 className="tb-title">{t('mh.title')}</h1>
            </div>
            <a
              className="ds-btn"
              href="#"
              style={{ alignItems: 'center', display: 'inline-flex', height: 40, padding: '0 18px', textDecoration: 'none' }}
              onClick={(e) => e.preventDefault()}
            >
              {t('mh.newTask')}
            </a>
          </header>
          <section aria-label="summary" className="tb-stats">
            <div className="tb-stat">
              <span className="tb-stat-k">{t('tb.sTasks')}</span>
              <span className="tb-stat-v">{dg(tasks.length, ar)}</span>
            </div>
            <div className="tb-stat">
              <span className="tb-stat-k">{t('tb.sNeeds')}</span>
              <span className="tb-stat-v">{dg(needs.length, ar)}</span>
            </div>
            <div className="tb-stat">
              <span className="tb-stat-k">{t('tb.sSpent')}</span>
              <span className="tb-stat-v">{egp(totalCost, ar)}</span>
            </div>
          </section>
          <section className="tb-needs">
            {needs.map((x) => (
              <article className="tb-dec" key={x.id}>
                <div className="tb-dec-h">
                  <StFig id={x.st} size={16} />
                  <span>{t(`st.${x.st}`)}</span>
                  {x.wait ? (
                    <span className="tb-wait">
                      {t('mh.waitingH')} {dg(x.wait, ar)}
                      {t('mh.hours')}
                    </span>
                  ) : null}
                </div>
                <div className="tb-dec-b">
                  <span className="tb-id">{tid(x)}</span>
                  <h2 className="tb-dec-t">{pick([x.en, x.ar])}</h2>
                  <p className="tb-dec-s">{pick(x.scope)}</p>
                  <div className="tb-dec-m">
                    <span>
                      {pick(x.dept)}, {pick(x.agent)}
                    </span>
                    <span>
                      <b>{egp(x.cost, ar)}</b>
                    </span>
                  </div>
                </div>
                <div className="tb-dec-f">
                  {x.st === 'approval' ? (
                    <>
                      <button className="ds-btn" style={{ height: 36, padding: '0 16px' }} type="button" onClick={() => act(x.id, true)}>
                        {t('mh.approve')}
                      </button>
                      <button className="ds-btn--ghost" style={{ height: 36, padding: '0 16px' }} type="button" onClick={() => act(x.id, false)}>
                        {t('mh.reject')}
                      </button>
                      <a className="ds-btn--ghost" href="#" style={{ alignItems: 'center', display: 'inline-flex', height: 36, padding: '0 16px', textDecoration: 'none' }} onClick={(e) => e.preventDefault()}>
                        {t('tb.open')}
                      </a>
                    </>
                  ) : (
                    <a className="ds-btn" href="#" style={{ alignItems: 'center', display: 'inline-flex', height: 36, padding: '0 16px', textDecoration: 'none' }} onClick={(e) => e.preventDefault()}>
                      {t('tb.answer')}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
          <div className="tb-bar">
            <div className="tb-quick">
              <input
                aria-label={t('mh.create')}
                className="ds-input"
                placeholder={t('mh.quickPh')}
                value={quick}
                onChange={(e) => setQuick(e.target.value)}
              />
              <button className="ds-btn" style={{ height: 38, padding: '0 16px' }} type="button" onClick={() => fireToast(t('toast.demo'))}>
                {t('mh.create')}
              </button>
            </div>
            <div className="tb-chips">
              {(['all', 'active', 'needs', 'done'] as const).map((f) => (
                <button
                  aria-pressed={filter === f}
                  className="tb-chip"
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                >
                  {t(f === 'all' ? 'mh.all' : `mh.f.${f}`)}
                </button>
              ))}
            </div>
          </div>
          <div className="tb-board">
            {COLS.map((c) => {
              const ts = tasks.filter((x) => c.sts.includes(x.st) && match(x, filter));
              const sum = ts.reduce((a, x) => a + x.cost, 0);
              return (
                <div className="tb-col" key={c.id}>
                  <div className="tb-col-h">
                    <StFig id={c.sts[0]} size={16} />
                    <span className="tb-col-n">{t(`kb.${c.id}`)}</span>
                    <span className="tb-col-c">{dg(ts.length, ar)}</span>
                    <span className="tb-col-sum">{egp(sum, ar)}</span>
                  </div>
                  {ts.length ? ts.map((x) => card(x, c.cls)) : <span className="tb-empty">{t('mh.emptyCol')}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarTasksBoard.displayName = 'AzzarTasksBoard';

export default AzzarTasksBoard;
