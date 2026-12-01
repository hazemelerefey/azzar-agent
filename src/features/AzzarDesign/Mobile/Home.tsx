'use client';

import '../azzar-ds.css';

import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import { TASKS } from '../data';
import { dg, egp } from '../format';
import { StChip } from '../St';
import { Badge, BellBtn, MobileTabs } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  hi: ['Good morning, Hazem.', 'صباح الخير يا حازم.'],
  date: ['Tuesday, December 1', 'الثلاثاء ١ ديسمبر'],
  compPh: ['Ask, create, or start a task', 'اسأل أو ابدأ مهمة'],
  model: ['Gemini 3.8 Flash', 'Gemini 3.8 Flash'],
  need: ['Needs you', 'بانتظارك'],
  approve: ['Approve', 'وافق'],
  review: ['Review', 'راجع'],
  answer: ['Answer', 'أجب'],
  recent: ['Recent tasks', 'المهام الأخيرة'],
  waitingApproval: ['waiting for your approval', 'بانتظار موافقتك'],
  waitingInput: ['Waiting for your input', 'بانتظار إدخالك'],
  tbHome: ['Home', 'الرئيسية'],
  tbTasks: ['Tasks', 'المهام'],
  tbMk: ['Marketplace', 'المتجر'],
  tbAgents: ['Agents', 'الوكلاء'],
  tbMenu: ['Menu', 'القائمة'],
} as const;

const AzzarMobileHome = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);

  const t1 = TASKS.find((t) => t.id === 't1');
  const t3 = TASKS.find((t) => t.id === 't3');
  const recent = TASKS.filter((t) => ['t2', 't4', 't7'].includes(t.id));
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
            <Badge />
            <span className="azzar-wordmark">AZZAR</span>
            <span className="sp2" />
            <BellBtn count={dg(3, ar)} />
          </div>
          <h1 className="mb-hi">
            <span>{pick(L.hi)}</span>{' '}
          </h1>
          <p className="mb-date">{pick(L.date)}</p>
          <div className="mb-comp">
            <textarea placeholder={pick(L.compPh)} />
            <div className="mb-comp-f">
              <span className="mb-model">{pick(L.model)}</span>
              <button aria-label="Send" className="mb-send" type="button">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
                </svg>
              </button>
            </div>
          </div>
          <h2 className="mb-sec">{pick(L.need)}</h2>
          <div className="mb-need">
            {t1 ? (
              <div className="mb-ncard">
                <StChip id={t1.st} size={14} />
                <b>{ar ? t1.ar : t1.en}</b>
                <span className="mb-nm">{`${pick(t1.dept)}, ${pick(L.waitingApproval)}`}</span>
                <div className="mb-na">
                  <button className="mb-btn pri" type="button">
                    {pick(L.approve)}
                  </button>
                  <button className="mb-btn" type="button">
                    {pick(L.review)}
                  </button>
                </div>
              </div>
            ) : null}
            {t3 ? (
              <div className="mb-ncard">
                <StChip id={t3.st} size={14} />
                <b>{ar ? t3.ar : t3.en}</b>
                <span className="mb-nm">{pick(L.waitingInput)}</span>
                <div className="mb-na">
                  <button className="mb-btn pri" type="button">
                    {pick(L.answer)}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
          <h2 className="mb-sec">{pick(L.recent)}</h2>
          <div>
            {recent.map((t) => (
              <div className="mb-task" key={t.id}>
                <div className="tt">
                  <b>{ar ? t.ar : t.en}</b>
                  <span>
                    <StChip id={t.st} size={13} />
                  </span>
                </div>
                <span className="mb-cost">{egp(t.cost, ar)}</span>
              </div>
            ))}
          </div>
          <MobileTabs active="home" labels={tabLabels} />
        </div>
      </div>
    </div>
  );
});

export default AzzarMobileHome;
