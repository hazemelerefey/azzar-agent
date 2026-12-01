'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TASKS } from '../data';
import { egp } from '../format';
import { StChip } from '../St';
import { Badge } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  back: ['Tasks', 'المهام'],
  meta: ['waiting for your approval', 'بانتظار موافقتك'],
  aiNote: ['Each draft is labelled AI-generated.', 'كل مسودة موسومة كمولّدة بالذكاء.'],
  draftT: ['Draft, week one posts', 'مسودة، منشورات الأسبوع الأول'],
  draftB: [
    'Post 1: The workshop opens its doors for Ramadan evenings. Post 2: A behind-the-scenes look at the new collection. Post 3: Customer stories from last Ramadan.',
    'المنشور ١: الورشة تفتح أبوابها لأمسيات رمضان. المنشور ٢: نظرة خلف الكواليس على المجموعة الجديدة. المنشور ٣: قصص عملاء من رمضان الماضي.',
  ],
  approve: ['Approve', 'وافق'],
  decline: ['Decline', 'ارفض'],
  approved: ['Approved', 'تمت الموافقة'],
  approvedD: ['The plan is accepted. Marketing starts on the calendar.', 'الخطة مقبولة. التسويق يبدأ العمل على التقويم.'],
  prov: ['AI-generated', 'مولّد بالذكاء'],
} as const;

const AzzarMobileTask = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [done, setDone] = useState(false);

  const t1 = TASKS.find((t) => t.id === 't1');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page">
        <div className="mb-shell">
          <div className="mb-top">
            <button aria-label="Back" className="mb-back" type="button">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                style={{ height: 18, width: 18 }}
                viewBox="0 0 24 24"
              >
                <path d="M14 6l-6 6 6 6" />
              </svg>
            </button>
            <span className="mb-backt">{pick(L.back)}</span>
            <span className="sp2" />
          </div>
          {t1 ? (
            <>
              <h1 className="mb-h1">{ar ? t1.ar : t1.en}</h1>
              <p className="mb-tmeta">
                <StChip id={t1.st} size={14} />
                <span>{`${pick(t1.dept)}, ${pick(L.meta)}`}</span>
              </p>
              <p className="mb-tcost">
                <b>{egp(t1.cost, ar)}</b>
              </p>
            </>
          ) : null}
          <div className="mb-draft">
            <div className="mb-draft-h">
              <b>{pick(L.draftT)}</b>
              <span className="prov">
                <Badge size={16} />
                <span>{pick(L.prov)}</span>
              </span>
            </div>
            <p>{pick(L.draftB)}</p>
            <p className="mb-ain">{pick(L.aiNote)}</p>
          </div>
          {done ? (
            <div className="mb-okcard">
              <svg
                className="i"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 12.3l2.4 2.4 4.6-5.2" />
              </svg>
              <div>
                <b>{pick(L.approved)}</b>
                <span>{pick(L.approvedD)}</span>
              </div>
            </div>
          ) : null}
          {!done ? (
            <div className="mb-actions">
              <button className="mb-act pri" onClick={() => setDone(true)} type="button">
                {pick(L.approve)}
              </button>
              <button className="mb-act" type="button">
                {pick(L.decline)}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
});

export default AzzarMobileTask;
