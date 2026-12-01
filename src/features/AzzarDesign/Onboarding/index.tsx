'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  st1: ['Workspace', 'مساحة العمل'],
  st2: ['First task', 'أول مهمة'],
  st3: ['Done', 'تم'],
  h1a: ['Name your workspace', 'اختار اسم للشغل بتاعك'],
  suba: ['This is where your work with AZZAR lives. You can rename it anytime.', 'هنا يعيش شغلك مع أذار. تقدر تغيّر الاسم في أي وقت.'],
  wsname: ['Workspace name', 'اسم مساحة العمل'],
  h1b: ['Give AZZAR your first task', 'أعط أذار أول مهمة'],
  subb: ['Write one sentence. AZZAR scopes it and comes back with a plan.', 'اكتب جملة واحدة. أذار يحدد النطاق ويرجع لك بخطة.'],
  taskPh: ['Example: plan a Ramadan campaign for my workshop', 'مثال: خطط حملة رمضان للورشة'],
  chip1: ['Plan a campaign', 'خطط حملة'],
  chip2: ['Summarize a document', 'لخّص مستندًا'],
  chip3: ['Research a topic', 'ابحث في موضوع'],
  h1c: ['You are set', 'كل شيء جاهز'],
  subc: ['AZZAR is on it. Watch progress from Home.', 'أذار بدأ. تابع التقدم من الرئيسية.'],
  back: ['Back', 'رجوع'],
  cont: ['Continue', 'متابعة'],
  skip: ['Skip setup', 'تخطّ الإعداد'],
  gohome: ['Go to Home', 'اذهب إلى الرئيسية'],
} as const;

const AzzarOnboarding = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [step, setStep] = useState(1);
  const [ws, setWs] = useState('Cairo Workshop');
  const [task, setTask] = useState('');

  const steps = [L.st1, L.st2, L.st3];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="au-page ds-grain ds-aurora">
        <div className="au-card">
          <div className="au-brand">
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
          <div className="wz-steps">
            {steps.map((s, i) => (
              <div className={`wz-step${step === i + 1 ? ' on' : ''}${step > i + 1 ? ' done' : ''}`} key={s[0]}>
                <i />
                <span>{pick(s)}</span>
              </div>
            ))}
          </div>
          {step === 1 ? (
            <div>
              <h1 className="wz-h1">
                <span>{pick(L.h1a)}</span>{' '}
              </h1>
              <p className="wz-sub">{pick(L.suba)}</p>
              <div className="wz-field">
                <label className="ds-label" htmlFor="ws">
                  {pick(L.wsname)}
                </label>
                <input className="ds-input" id="ws" type="text" value={ws} onChange={(e) => setWs(e.target.value)} />
              </div>
            </div>
          ) : null}
          {step === 2 ? (
            <div>
              <h1 className="wz-h1">
                <span>{pick(L.h1b)}</span>
              </h1>
              <p className="wz-sub">{pick(L.subb)}</p>
              <div className="wz-field">
                <textarea
                  className="ds-textarea"
                  id="ft"
                  placeholder={pick(L.taskPh)}
                  rows={3}
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                />
                <div className="wz-chips">
                  {[L.chip1, L.chip2, L.chip3].map((c) => (
                    <button className="ds-chip ds-chip--quiet" key={c[0]} type="button" onClick={() => setTask(pick(c))}>
                      {pick(c)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          {step === 3 ? (
            <div className="wz-done">
              <svg
                className="i"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                style={{ color: 'var(--ds-success)', height: 44, width: 44 }}
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M8.5 12.3l2.4 2.4 4.6-5.2" />
              </svg>
              <h1 className="wz-h1" style={{ justifyContent: 'center' }}>
                <span>{pick(L.h1c)}</span>
              </h1>
              <p className="wz-sub">{pick(L.subc)}</p>
              <Link className="ds-btn au-btn" style={{ textDecoration: 'none', width: '100%' }} to="/home">
                {pick(L.gohome)}
              </Link>
            </div>
          ) : null}
          {step < 3 ? (
            <div className="wz-foot">
              {step > 1 ? (
                <button className="ds-btn ds-btn--quiet wz-back" type="button" onClick={() => setStep((s) => s - 1)}>
                  {pick(L.back)}
                </button>
              ) : null}
              <button className="ds-btn" type="button" onClick={() => setStep((s) => Math.min(3, s + 1))}>
                <span>{pick(L.cont)}</span>
              </button>
            </div>
          ) : null}
          {step < 3 ? (
            <Link className="au-link wz-skip" to="/home">
              {pick(L.skip)}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
});

export default AzzarOnboarding;
