'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { userProfileSelectors, useUserStore } from '@/store/user';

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
  Support: (
    <>
      <path d="M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z" /> <circle cx="22" cy="9" fill="currentColor" r="1.9" stroke="none" />
    </>
  ),
};

const Seal = ({ dept, small }: { dept: string; small?: boolean }) => (
  <span className={`bf-seal${small ? ' sm' : ''}`}>
    <svg aria-hidden viewBox="0 0 32 32">
      <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
      <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {SEALS[dept]}
      </g>
    </svg>
  </span>
);

/** Fixture completion times, exactly the approved static page. TODO(wire). */
const TIMES: Record<string, string> = { t2: '02:14', t5: '04:40', t8: '05:31' };

const AzzarBriefing = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);
  const name = useUserStore(userProfileSelectors.nickName) || 'Hazem';
  const [toast, setToast] = useState('');

  const fire = () => {
    setToast(t('br.toast'));
    setTimeout(() => setToast(''), 2200);
  };

  const dec = TASKS.filter((x) => x.st === 'approval' || x.st === 'input');
  const done = TASKS.filter((x) => TIMES[x.id]).sort((a, b) => (TIMES[a.id] < TIMES[b.id] ? -1 : 1));
  const run = TASKS.filter((x) => x.st === 'progress');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="bf">
          <header className="bf-head">
            <div className="bf-hrow">
              <span className="bf-cap">{t('br.title')}</span>
              <span className="bf-date">{t('br.date')}</span>
            </div>
            <h1 className="bf-h1">
              <span>{t('br.hi', { name })}</span> <span className="bf-need">{t('br.need')}</span>
            </h1>
            <p className="bf-lede">
              <span>{t('br.lede')}</span> <b>{egp(182.4, ar)}</b>
            </p>
          </header>
          <section>
            <h2 className="bf-h2">{t('br.decide')}</h2>
            <div className="bf-dec">
              {dec.map((x) => {
                const ap = x.st === 'approval';
                return (
                  <article className="bf-card" key={x.id}>
                    <div className="bf-top">
                      <Seal dept={x.dept[0]} />
                      <StChip id={x.st} size={17} />
                    </div>
                    {ap ? <span className="bf-lg">{t('br.longest')}</span> : null}
                    <div>
                      <h3 className="bf-t">{pick([x.en, x.ar])}</h3>
                      <div className="bf-who" style={{ marginTop: 6 }}>
                        {pick(x.dept)}, {pick(x.agent)}
                      </div>
                    </div>
                    <p className="bf-why">{t(ap ? 'br.why1' : 'br.why2')}</p>
                    <div className="bf-meta">
                      <div className="bf-m">
                        <i>{t('br.budget')}</i>
                        <b>{egp(x.cost, ar)}</b>
                      </div>
                      <div className="bf-m">
                        <i>{t('br.wait')}</i>
                        <b>{t(ap ? 'br.w1' : 'br.w2')}</b>
                      </div>
                    </div>
                    <div className="bf-btns">
                      {ap ? (
                        <>
                          <button className="bf-b" onClick={fire} type="button">
                            {t('br.approve')}
                          </button>
                          <button className="bf-b o" onClick={fire} type="button">
                            {t('br.reject')}
                          </button>
                        </>
                      ) : (
                        <button className="bf-b" onClick={fire} type="button">
                          {t('br.answer')}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section className="bf-low">
            <div>
              <h2 className="bf-h2">{t('br.done')}</h2>
              <div className="bf-done">
                {done.map((x) => (
                  <article className="bf-tile" key={x.id} onClick={fire}>
                    <div className="bf-time">{dg(TIMES[x.id], ar)}</div>
                    <div>
                      <h3>{pick([x.en, x.ar])}</h3>
                      <div className="bf-who" style={{ margin: '6px 0 10px' }}>
                        {pick(x.dept)}, {egp(x.cost, ar)}
                      </div>
                      <StChip id={x.st} size={15} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <h2 className="bf-h2">{t('br.running')}</h2>
              <div className="bf-run">
                {run.length > 0 ? (
                  run.map((x) => (
                    <article className="bf-rt" key={x.id} onClick={fire}>
                      <div className="bf-rrow">
                        <Seal dept={x.dept[0]} small />
                        <StChip id="progress" size={16} />
                      </div>
                      <h3>{pick([x.en, x.ar])}</h3>
                      <div className="bf-who">{pick(x.agent)}</div>
                    </article>
                  ))
                ) : (
                  <p className="bf-why">{t('br.none')}</p>
                )}
              </div>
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

AzzarBriefing.displayName = 'AzzarBriefing';

export default AzzarBriefing;
