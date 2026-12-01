'use client';

import '../azzar-ds.css';
import './ds-tasks.css';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { type DesignTask, TASKS } from '../data';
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
 * Tasks board, a verbatim JSX conversion of the approved azzar-02-tasks-board
 * content: same DOM structure, classes, inline styles and copy. Fixture tasks
 * (data.ts, TODO(wire)). Approved behavior kept: filters, quick create
 * (prepends a created task and resets the filter to All), approve/reject move
 * the task and fire the toast. Judgment calls disclosed to Main: task cards
 * and Open/Answer link to the app's task route (/task/<id>, which renders the
 * approved TaskDetail page for any id), New Task links to /new-task; the
 * approved targets were its standalone pages.
 */
const AzzarTasksBoard = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const [tasks, setTasks] = useState<DesignTask[]>(TASKS);
  const [filter, setFilter] = useState<Filter>('all');
  const [quick, setQuick] = useState('');
  const [toast, setToast] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  const fireToast = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(''), 1800);
  }, []);

  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);
  const tid = (x: DesignTask) => `T-${100 + tasks.indexOf(x) + 1}`;

  const needs = filter === 'active' || filter === 'done' ? [] : tasks.filter((x) => x.st === 'approval' || x.st === 'input');
  const totalCost = tasks.reduce((a, x) => a + x.cost, 0);

  const act = (id: string, ok: boolean) => {
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, st: ok ? 'progress' : 'stopped' } : x)));
    fireToast(t(ok ? 'mh.approvedMsg' : 'mh.rejectedMsg'));
  };

  const quickCreate = () => {
    const q = quick.trim();
    if (!q) return;
    setTasks((prev) => [
      { agent: ['AZZAR', 'AZZAR'], ar: q, cost: 0, dept: ['AZZAR', 'AZZAR'], en: q, id: `t${Date.now()}`, scope: ['', ''], st: 'created' },
      ...prev,
    ]);
    setQuick('');
    setFilter('all');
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
          {t('tb.stage')} {dg(n, ar)} {t('tb.of')}
        </span>
      </>
    );
  };

  const card = (x: DesignTask, cls: string) => {
    const meta = `${pick(x.dept)}, ${pick(x.agent)}`;
    if (cls === 'new')
      return (
        <Link className="tb-card tb-card--new" key={x.id} to={`/task/${x.id}`}>
          <span className="tb-id">{tid(x)}</span>
          <span className="tb-card-t">{pick([x.en, x.ar])}</span>
          <span className="tb-card-m">{meta}</span>
          <div className="tb-card-f">
            <StChip id={x.st} size={14} />
            <span className="tb-cost">{egp(x.cost, ar)}</span>
          </div>
        </Link>
      );
    if (cls === 'done')
      return (
        <Link className="tb-card tb-card--done" key={x.id} to={`/task/${x.id}`}>
          <span className="tb-card-t">
            <span className="tb-id">{tid(x)}</span> {pick([x.en, x.ar])}
          </span>
          <span className="tb-cost">{egp(x.cost, ar)}</span>
          <span className="tb-card-m">{meta}</span>
          <div className="tb-card-f">
            <StChip id={x.st} size={14} />
          </div>
        </Link>
      );
    return (
      <Link className="tb-card" key={x.id} to={`/task/${x.id}`}>
        <span className="tb-id">{tid(x)}</span>
        <span className="tb-card-t">{pick([x.en, x.ar])}</span>
        <span className="tb-card-m">{meta}</span>
        {rail(x.st)}
        <span className="tb-card-m">{pick(x.scope)}</span>
        <div className="tb-card-f">
          <StChip id={x.st} size={14} />
          <span className="tb-cost">{egp(x.cost, ar)}</span>
        </div>
      </Link>
    );
  };

  return (
    <>
      <div className="ds-center ds-center--wide">
        <div className="tb-page">
          <header className="tb-head">
            <div className="tb-head-l">
              <h1 className="tb-title">
                <span>{t('mh.title')}</span>{' '}
              </h1>
            </div>
            <Link
              className="ds-btn"
              style={{ alignItems: 'center', display: 'inline-flex', height: 40, padding: '0 18px', textDecoration: 'none' }}
              to="/new-task"
            >
              <svg className="i" style={{ height: 15, width: 15 }}>
                <use href="#i-plus" />
              </svg>
              <span>{t('mh.newTask')}</span>
            </Link>
          </header>

          <section aria-label="summary" className="tb-stats" id="stats">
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
              <span className="tb-stat-v">
                {dg(totalCost.toFixed(2), ar)}
                <i>{ar ? 'ج.م' : 'EGP'}</i>
              </span>
            </div>
          </section>

          <section className="tb-needs" id="needs">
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
                    <span>{`${pick(x.dept)}, ${pick(x.agent)}`}</span>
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
                      <Link
                        className="ds-btn--ghost"
                        style={{ alignItems: 'center', display: 'inline-flex', height: 36, padding: '0 16px', textDecoration: 'none' }}
                        to={`/task/${x.id}`}
                      >
                        {t('tb.open')}
                      </Link>
                    </>
                  ) : (
                    <Link
                      className="ds-btn"
                      style={{ alignItems: 'center', display: 'inline-flex', height: 36, padding: '0 16px', textDecoration: 'none' }}
                      to={`/task/${x.id}`}
                    >
                      {t('tb.answer')}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </section>

          <div className="tb-bar">
            <div className="tb-quick">
              <input
                aria-label="Quick create"
                className="ds-input"
                id="quick"
                placeholder={t('mh.quickPh')}
                value={quick}
                onChange={(e) => setQuick(e.target.value)}
              />
              <button className="ds-btn" id="quickgo" style={{ height: 38, padding: '0 16px' }} type="button" onClick={quickCreate}>
                <span>{t('mh.create')}</span>
              </button>
            </div>
            <div className="tb-chips">
              {(['all', 'active', 'needs', 'done'] as const).map((f) => (
                <button
                  aria-pressed={filter === f}
                  className="tb-chip"
                  data-f={f}
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                >
                  {t(f === 'all' ? 'mh.all' : `mh.f.${f}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="tb-board" id="board">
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

AzzarTasksBoard.displayName = 'AzzarTasksBoard';

export default AzzarTasksBoard;
