'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg } from '../format';
import { StChip, StFig } from '../St';

/** Fixture content from the approved task detail page. TODO(wire). */
const STEPS: [string, string][] = [
  ['Research', 'البحث'],
  ['Plan', 'الخطة'],
  ['Calendar', 'التقويم'],
  ['Drafts', 'المسودات'],
  ['Your approval', 'موافقتك'],
  ['Delivered', 'التسليم'],
];
const SOURCES: [string, string][] = [
  ['Public pages on Ramadan trading hours in Egypt', 'صفحات عامة عن مواعيد العمل في رمضان في مصر'],
  ['Public pages on booking behaviour for workshops in Cairo', 'صفحات عامة عن سلوك الحجز للورش في القاهرة'],
  ['Brand files supplied with the task', 'ملفات العلامة المرفقة مع المهمة'],
];
const SRC_KIND = ['tp.srcKindWeb', 'tp.srcKindWeb', 'tp.srcKindFile'];
const PLAN: [string, string][] = [
  ['Three posts a week, so the calendar stays reviewable.', 'ثلاثة منشورات أسبوعيًا، ليبقى التقويم قابلًا للمراجعة.'],
  [
    'Post 1: the workshop story. Post 2: before and after of a finished job. Post 3: a booking reminder with the Cairo address.',
    'منشور 1: قصة الورشة. منشور 2: قبل وبعد لعمل مكتمل. منشور 3: تذكير بالحجز مع عنوان القاهرة.',
  ],
];
const AUDIT: [string, string][] = [
  ['Task created', 'أُنشئت المهمة'],
  ['Research finished, 3 sources', 'اكتمل البحث، 3 مصادر'],
  ['Plan and calendar finished', 'اكتملت الخطة والتقويم'],
  ['Drafts finished', 'اكتملت المسودات'],
  ['Approval requested', 'طُلبت الموافقة'],
];
const DRAFTS_INIT = [
  'ورشتنا في القاهرة فتحت باب الحجز لرمضان. احجز مكانك قبل ما العدد يكمل.',
  'قبل وبعد لشغلانة خلصت في ورشتنا. شوف الفرق بنفسك، واحجز مكانك في ورش رمضان.',
  'Our Cairo workshop opens bookings for Ramadan. Reserve your place before the list fills.',
];
const DAYS: [string, string][] = [
  ['Sat', 'السبت'],
  ['Sun', 'الأحد'],
  ['Mon', 'الاثنين'],
  ['Tue', 'الثلاثاء'],
  ['Wed', 'الأربعاء'],
  ['Thu', 'الخميس'],
  ['Fri', 'الجمعة'],
];
const POSTS: Record<number, [[string, string], string]> = {
  0: [['Workshop story', 'قصة الورشة'], 'tp.draftCap1'],
  3: [['Before and after of a finished job', 'قبل وبعد لعمل مكتمل'], 'tp.draftCap1'],
  5: [['Booking reminder, Cairo address', 'تذكير بالحجز، عنوان القاهرة'], 'tp.draftCap2'],
};
const DRAFT_META = [
  { day: 'tp.dSat', lang: 'tp.draftCap1' },
  { day: 'tp.dTue', lang: 'tp.draftCap1' },
  { day: 'tp.dThu', lang: 'tp.draftCap2' },
];

const AzzarTaskDetail = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);

  const [state, setState] = useState('approval');
  const [paused, setPaused] = useState(false);
  const [drafts, setDrafts] = useState(DRAFTS_INIT);
  const [edited, setEdited] = useState([false, false, false]);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState('');
  const [reasonErr, setReasonErr] = useState(false);
  const [answer, setAnswer] = useState('');
  const [toast, setToast] = useState('');
  const fireToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };
  const doneSteps = 4;

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="td-page">
          <a className="td-back" href="/tasks">
            {t('tp.back')}
          </a>
          <header className="td-head">
            <div className="td-head-main">
              <div className="td-title-row">
                <h1 className="td-title">{t('task.name')}</h1>
                <StChip id={state} />
              </div>
              <div className="td-facts">
                <div className="td-fact">
                  <span className="td-k">{t('tp.fDept')}</span>
                  <span className="td-v">{t('tp.fDeptV')}</span>
                </div>
                <div className="td-fact">
                  <span className="td-k">{t('tp.fAgent')}</span>
                  <span className="td-v">{t('tp.fAgentV')}</span>
                </div>
                <div className="td-fact">
                  <span className="td-k">{t('tp.fCost')}</span>
                  <span className="td-v td-num">
                    {dg('120.00', ar)} <i>{t('mk.egp')}</i>
                  </span>
                </div>
                <div className="td-fact">
                  <span className="td-k">{t('tp.fDue')}</span>
                  <span className="td-v td-num">2026-04-10</span>
                </div>
              </div>
            </div>
          </header>
          <section aria-label="stages" className="td-rail">
            <div className="td-rail-in">
              {STEPS.map((st, i) => (
                <div className={`td-st ${i < doneSteps ? 'done' : i === doneSteps ? 'on' : ''}`} key={i}>
                  <div className="td-bar" />
                  <div className="td-st-l">
                    <span className="td-st-i">{dg(i + 1, ar)}</span>
                    <span className="td-st-n">{pick(st)}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <div className="td-ai">
            <span className="td-ai-tag">{t('tp.aiTag')}</span>
            <span className="td-ai-t">{t('tp.aiB')}</span>
          </div>
          <div className="td-grid">
            <div className="td-left">
              <section className="td-sec">
                <div className="td-sec-h">
                  <h2>{t('tp.reviewT')}</h2>
                  <span className="td-note">{t('tp.draftsNote')}</span>
                </div>
                <div className="td-drafts">
                  {drafts.map((d, i) => (
                    <article className="td-draft" key={i}>
                      <div className="td-draft-h">
                        <span className="td-draft-n">{t(`tp.d${i + 1}label`)}</span>
                        <span className="td-lang">{t(DRAFT_META[i].lang)}</span>
                        <span className="td-ai-tag">{t('tp.aiTag')}</span>
                        <span className="td-day-t">{t(DRAFT_META[i].day)}</span>
                        {edited[i] ? (
                          <span className="ds-badge ds-badge--success">{t('tp.editedByYou')}</span>
                        ) : null}
                      </div>
                      <textarea
                        className="ds-textarea td-ta"
                        dir={i === 2 ? 'ltr' : 'rtl'}
                        rows={5}
                        value={d}
                        onChange={(e) => {
                          const v = e.target.value;
                          setDrafts((prev) => prev.map((x, j) => (j === i ? v : x)));
                          setEdited((prev) => prev.map((x, j) => (j === i ? true : x)));
                        }}
                      />
                    </article>
                  ))}
                </div>
              </section>
              <section className="td-sec">
                <div className="td-sec-h">
                  <h2>{t('tp.weekT')}</h2>
                </div>
                <div className="td-week">
                  {DAYS.map((d, i) => {
                    const p = POSTS[i];
                    return (
                      <div className={`td-day${p ? ' has' : ''}`} key={i}>
                        <div className="td-day-h">{pick(d)}</div>
                        <div className="td-day-b">
                          {p ? (
                            <div className="td-slot">
                              <b>{pick(p[0])}</b>
                              <span>{t(p[1])}</span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="td-plan">
                  {PLAN.map((p, i) => (
                    <div key={i}>{pick(p)}</div>
                  ))}
                </div>
              </section>
              <section className="td-sec">
                <div className="td-sec-h">
                  <h2>{t('tp.scopeT')}</h2>
                </div>
                <p className="td-body">{t('tp.scope')}</p>
                <p className="td-body td-body--2">{t('tp.skill')}</p>
              </section>
            </div>
            <aside className="td-right">
              <div>
                {paused ? (
                  <div className="td-dec">
                    <div className="td-dec-h">
                      <StFig id="input" size={16} />
                      <span>{t('tp.pauseT')}</span>
                    </div>
                    <div className="td-dec-b">
                      <p className="pg-strong" style={{ margin: 0 }}>
                        {t('tp.pauseQ')}
                      </p>
                      <p className="td-dec-p">{t('tp.pauseB')}</p>
                      <textarea
                        className="ds-textarea"
                        placeholder={t('tp.answerPh')}
                        rows={2}
                        style={{ width: '100%' }}
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                      />
                      <div className="td-btns">
                        <button
                          className="ds-btn"
                          style={{ height: 38, padding: '0 18px' }}
                          type="button"
                          onClick={() => {
                            if (!answer.trim()) return;
                            setPaused(false);
                            setState('progress');
                            fireToast(t('tp.resumedMsg'));
                          }}
                        >
                          {t('tp.sendResume')}
                        </button>
                        <button
                          className="ds-btn--ghost"
                          style={{ height: 38, padding: '0 18px' }}
                          type="button"
                          onClick={() => setPaused(false)}
                        >
                          {t('tp.keepPaused')}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : state === 'approval' ? (
                  <div className="td-dec">
                    <div className="td-dec-h">
                      <StFig id="approval" size={16} />
                      <span>{t('tp.approvalT')}</span>
                    </div>
                    <div className="td-dec-b">
                      <p className="td-dec-p">{t('tp.approvalB')}</p>
                      <div className="td-cons">
                        <div>
                          <b>{dg('3', ar)}</b>
                          <span>{t('tp.k1')}</span>
                        </div>
                        <div>
                          <b>
                            {dg('120.00', ar)} {t('mk.egp')}
                          </b>
                          <span>{t('tp.k2')}</span>
                        </div>
                        <div>
                          <b>{t('tp.v3')}</b>
                          <span>{t('tp.k3')}</span>
                        </div>
                      </div>
                      <div className="td-btns">
                        <button
                          className="ds-btn"
                          style={{ height: 40, padding: '0 20px' }}
                          type="button"
                          onClick={() => {
                            setState('progress');
                            fireToast(t('mh.approvedMsg'));
                          }}
                        >
                          {t('tp.approve')}
                        </button>
                        <button
                          className="ds-btn--ghost"
                          style={{ height: 40, padding: '0 20px' }}
                          type="button"
                          onClick={() => setRejecting((v) => !v)}
                        >
                          {t('tp.reject')}
                        </button>
                      </div>
                      {rejecting ? (
                        <div style={{ display: 'grid', gap: 10 }}>
                          <textarea
                            className="ds-textarea"
                            placeholder={t('tp.reasonPh')}
                            rows={2}
                            style={{ width: '100%' }}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                          />
                          {reasonErr ? <div className="td-err">{t('tp.reasonErr')}</div> : null}
                          <div className="td-btns">
                            <button
                              className="ds-btn"
                              style={{ background: 'var(--ds-danger)', height: 36, padding: '0 16px' }}
                              type="button"
                              onClick={() => {
                                if (!reason.trim()) {
                                  setReasonErr(true);
                                  return;
                                }
                                setState('declined');
                                setRejecting(false);
                                fireToast(t('mh.rejectedMsg'));
                              }}
                            >
                              {t('tp.confirmReject')}
                            </button>
                            <button
                              className="ds-btn--ghost"
                              style={{ height: 36, padding: '0 16px' }}
                              type="button"
                              onClick={() => setRejecting(false)}
                            >
                              {t('tp.cancel')}
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
              <section className="td-sec td-sec--tight">
                <div className="td-sec-h">
                  <h2>{t('tp.researchT')}</h2>
                </div>
                <p className="td-note td-note--blk">{t('tp.researchNote')}</p>
                <div className="td-src">
                  {SOURCES.map((s, i) => (
                    <div className="td-srow" key={i}>
                      <span className="td-sn">{dg(i + 1, ar)}</span>
                      <div>
                        <span className="td-st-t">{pick(s)}</span>
                        <span className="td-sk">{t(SRC_KIND[i])}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section className="td-sec td-sec--tight">
                <div className="td-sec-h">
                  <h2>{t('tp.publishT')}</h2>
                </div>
                <p className="td-body">{t('tp.publishB')}</p>
              </section>
              <section className="td-sec td-sec--tight">
                <div className="td-sec-h">
                  <h2>{t('tp.auditT')}</h2>
                </div>
                <ol className="td-audit">
                  {AUDIT.map((a, i) => (
                    <li key={i}>{pick(a)}</li>
                  ))}
                </ol>
              </section>
            </aside>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              className="ds-btn--ghost"
              style={{ fontSize: 12.5, height: 34 }}
              type="button"
              onClick={() => setPaused((v) => !v)}
            >
              {t('tp.pauseToggle')}
            </button>
          </div>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarTaskDetail.displayName = 'AzzarTaskDetail';

export default AzzarTaskDetail;
