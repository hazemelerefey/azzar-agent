'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TASKS } from '../data';
import { dg, egp } from '../format';
import { StChip } from '../St';
import { BellBtn, MobileTabs } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Tasks', 'المهام'],
  fAll: ['All', 'الكل'],
  fNeed: ['Needs you', 'بانتظارك'],
  fActive: ['Active', 'النشطة'],
  fDone: ['Done', 'المكتملة'],
  none: ['Nothing matches this filter.', 'مفيش نتائج للفلتر ده.'],
  tbHome: ['Home', 'الرئيسية'],
  tbTasks: ['Tasks', 'المهام'],
  tbMk: ['Marketplace', 'المتجر'],
  tbAgents: ['Agents', 'الوكلاء'],
  tbMenu: ['Menu', 'القائمة'],
} as const;

const ORDER = ['t1', 't3', 't4', 't7', 't2', 't5'];

const AzzarMobileTasks = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [filter, setFilter] = useState('all');

  const filters: Array<[string, readonly [string, string]]> = [
    ['all', L.fAll],
    ['need', L.fNeed],
    ['active', L.fActive],
    ['done', L.fDone],
  ];
  const list = ORDER.map((id) => TASKS.find((t) => t.id === id))
    .filter((t) => t !== undefined)
    .filter((t) => {
      if (filter === 'all') return true;
      if (filter === 'need') return t.st === 'approval' || t.st === 'input';
      if (filter === 'active') return t.st === 'progress' || t.st === 'created';
      return t.st === 'delivered' || t.st === 'accepted';
    });
  const tabLabels: Record<string, string> = {
    agents: pick(L.tbAgents),
    home: pick(L.tbHome),
    menu: pick(L.tbMenu),
    mk: pick(L.tbMk),
    tasks: pick(L.tbTasks),
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page">
        <div className="mb-shell">
          <div className="mb-top">
            <h1 className="mb-hi" style={{ margin: 0 }}>
              <span>{pick(L.h1)}</span>{' '}
            </h1>
            <span className="sp2" />
            <BellBtn count={dg(3, ar)} />
          </div>
          <div className="mb-filters">
            {filters.map(([id, label]) => (
              <button
                className={`mb-f${filter === id ? ' on' : ''}`}
                key={id}
                onClick={() => setFilter(id)}
                type="button"
              >
                {pick(label)}
              </button>
            ))}
          </div>
          <div>
            {list.length === 0 ? (
              <div className="mb-none">{pick(L.none)}</div>
            ) : (
              list.map((t) => (
                <div className="mb-task" key={t.id}>
                  <div className="tt">
                    <b>{ar ? t.ar : t.en}</b>
                    <span>
                      <StChip id={t.st} size={13} />{' '}
                      <span style={{ color: 'var(--ds-muted)', fontWeight: 400 }}>{pick(t.dept)}</span>
                    </span>
                  </div>
                  <span className="mb-cost">{egp(t.cost, ar)}</span>
                </div>
              ))
            )}
          </div>
          <MobileTabs active="tasks" labels={tabLabels} />
        </div>
      </div>
    </div>
  );
});

export default AzzarMobileTasks;
