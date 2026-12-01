'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TASKS } from '../data';
import { dg, egp } from '../format';
import { StChip } from '../St';

const SEALS: Record<string, ReactNode> = {
  Finance: (
    <>
      <circle cx="15.5" cy="16" r="6.5" /> <path d="M15.5 12.5v7M13 14h5M13 18h5" />{' '}
      <circle cx="24" cy="9" fill="currentColor" r="1.9" stroke="none" />
    </>
  ),
  Marketing: (
    <>
      <path d="M9.5 22c0-7 5-11 11.5-12" /> <circle cx="22.5" cy="9.5" fill="currentColor" r="1.9" stroke="none" />
    </>
  ),
  Sales: (
    <>
      <path d="M9.5 22l6-6 3.5 2.5 6.5-8.5" /> <circle cx="25.5" cy="10" fill="currentColor" r="1.9" stroke="none" />
    </>
  ),
};

const Seal = ({ dept }: { dept: string }) => (
  <span className="pj-seal">
    <svg aria-hidden viewBox="0 0 32 32">
      <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
      <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {SEALS[dept]}
      </g>
    </svg>
  </span>
);

/** Fixture projects, exactly the approved static page. TODO(wire). */
const PROJ: { ar: string; deadline: [string, string]; depts: string[]; en: string; id: string; st: string; tasks: string[] }[] = [
  {
    ar: 'حملة رمضان',
    deadline: ['31 January 2027', '٣١ يناير ٢٠٢٧'],
    depts: ['Marketing'],
    en: 'Ramadan campaign',
    id: 'ram',
    st: 'approval',
    tasks: ['t1', 't3', 't2'],
  },
  {
    ar: 'إقفال الربع الرابع',
    deadline: ['31 December 2026', '٣١ ديسمبر ٢٠٢٦'],
    depts: ['Finance', 'Sales'],
    en: 'Q4 close',
    id: 'q4',
    st: 'progress',
    tasks: ['t4', 't7'],
  },
];

const OUT = ['t5', 't6', 't8'];

const DN: Record<string, [string, string]> = {
  Finance: ['Finance', 'المالية'],
  Marketing: ['Marketing', 'التسويق'],
  Sales: ['Sales', 'المبيعات'],
};

const isDone = (st: string) => st === 'delivered' || st === 'accepted';

const AzzarProjects = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);
  const [toast, setToast] = useState('');

  const fire = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const allTasks = PROJ.flatMap((p) => p.tasks.map((id) => TASKS.find((x) => x.id === id)!));
  const budget = allTasks.reduce((a, x) => a + x.cost, 0);
  const sep = ar ? '، ' : ', ';

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="pj">
          <header className="pj-head">
            <div className="pj-hrow">
              <h1 className="pj-title">{t('pj.title')}</h1>
            </div>
            <button className="ds-btn" onClick={() => fire(t('pj.newT'))} style={{ height: 40, padding: '0 18px' }} type="button">
              <svg
                aria-hidden
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                style={{ height: 15, width: 15 }}
                viewBox="0 0 24 24"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span>{t('pj.new')}</span>
            </button>
          </header>
          <section className="pj-trio">
            <div className="pj-n">
              <b>{dg(PROJ.length, ar)}</b>
              <span>{t('pj.projects')}</span>
            </div>
            <div className="pj-n">
              <b>{dg(allTasks.length, ar)}</b>
              <span>{t('pj.tasksIn')}</span>
            </div>
            <div className="pj-n">
              <b>{egp(budget, ar)}</b>
              <span>{t('pj.budgets')}</span>
            </div>
          </section>
          <section className="pj-grid">
            {PROJ.map((p, i) => {
              const ts = p.tasks.map((id) => TASKS.find((x) => x.id === id)!);
              const b = ts.reduce((a, x) => a + x.cost, 0);
              const dn = ts.filter((x) => isDone(x.st)).length;
              const run = ts.filter((x) => x.st === 'progress').length;
              const need = ts.filter((x) => x.st === 'approval' || x.st === 'input').length;
              return (
                <article className={`pj-sheet${i === 0 ? ' wide' : ''}`} key={p.id}>
                  <div className="pj-top">
                    <div className="pj-seals">
                      {p.depts.map((d) => (
                        <Seal dept={d} key={d} />
                      ))}
                    </div>
                    <StChip id={p.st} size={16} />
                  </div>
                  <h2 className="pj-name">{ar ? p.ar : p.en}</h2>
                  <div className="pj-meta">
                    <div className="pj-m">
                      <i>{t('pj.dept')}</i>
                      <b>{p.depts.map((d) => pick(DN[d])).join(sep)}</b>
                    </div>
                    <div className="pj-m">
                      <i>{t('pj.deadline')}</i>
                      <b>{pick(p.deadline)}</b>
                    </div>
                    <div className="pj-m">
                      <i>{t('pj.budget')}</i>
                      <b>{egp(b, ar)}</b>
                    </div>
                  </div>
                  <div className="pj-nums">
                    <div className="pj-nm">
                      <b>{dg(ts.length, ar)}</b>
                      <span>{t('pj.scope')}</span>
                    </div>
                    <div className="pj-nm">
                      <b>{dg(run, ar)}</b>
                      <span>{t('pj.running')}</span>
                    </div>
                    <div className="pj-nm">
                      <b>{dg(need, ar)}</b>
                      <span>{t('pj.need')}</span>
                    </div>
                    <div className="pj-nm">
                      <b>{dg(dn, ar)}</b>
                      <span>{t('pj.done')}</span>
                    </div>
                  </div>
                  <div className="pj-cells">
                    {ts.map((x) => (
                      <span className={isDone(x.st) ? 'on' : ''} key={x.id} />
                    ))}
                  </div>
                  <div className="pj-tasks">
                    {ts.map((x) => (
                      <div className="pj-tk" key={x.id} onClick={() => fire(t('pj.open'))}>
                        <div>
                          <StChip id={x.st} size={15} />
                          <h4>{pick([x.en, x.ar])}</h4>
                          <small>{pick(x.agent)}</small>
                        </div>
                        <div className="c">{egp(x.cost, ar)}</div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
            <article className="pj-out">
              <h2>{t('pj.out')}</h2>
              <p>{t('pj.outB')}</p>
              <div className="pj-orow">
                {OUT.map((id) => {
                  const x = TASKS.find((v) => v.id === id)!;
                  return (
                    <div className="pj-ot" key={id} onClick={() => fire(t('pj.open'))}>
                      <StChip id={x.st} size={14} />
                      <span>{pick([x.en, x.ar])}</span>
                    </div>
                  );
                })}
              </div>
            </article>
            <p className="pj-how">{t('pj.how')}</p>
          </section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarProjects.displayName = 'AzzarProjects';

export default AzzarProjects;
