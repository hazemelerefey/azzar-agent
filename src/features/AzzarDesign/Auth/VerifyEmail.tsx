'use client';

import '../azzar-ds.css';

import { memo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AuBrand, CircleCheck, CircleInfo } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Verify your email', 'تحقق من بريدك'],
  sub: ['Type the 6 digit code we sent to hazem@workshop.com.', 'أدخل الرمز المكوّن من ٦ أرقام الذي أرسلناه إلى hazem@workshop.com.'],
  verify: ['Verify and continue', 'تحقق وتابع'],
  resend: ['Resend code', 'أعد إرسال الرمز'],
  change: ['Wrong email? Change it', 'بريد خاطئ؟ غيّره'],
  errCap: ['State: wrong code', 'حالة، رمز خاطئ'],
  err: ['That code did not work. 2 attempts left.', 'هذا الرمز لم يعمل. تبقّى محاولتان.'],
  okCap: ['State: verified', 'حالة، تم التحقق'],
  okT: ['Email verified', 'تم التحقق من البريد'],
  okB: ['Your account is ready. Continue to your workspace.', 'حسابك جاهز. تابع إلى مساحة عملك.'],
  okGo: ['Continue to AZZAR', 'متابعة إلى AZZAR'],
} as const;

const AzzarVerifyEmail = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [digits, setDigits] = useState(['4', '2', '8', '', '', '']);
  const [failed, setFailed] = useState(false);
  const [ok, setOk] = useState(false);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1);
    setDigits((prev) => prev.map((x, j) => (j === i ? d : x)));
    if (d && i < 5) refs.current[i + 1]?.focus();
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="au-page ds-grain ds-aurora">
        <div className="au-card">
          <AuBrand />
          <h1 className="au-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="au-sub">{pick(L.sub)}</p>
          <div className="au-otp">
            {digits.map((d, i) => (
              <input
                aria-label={`digit ${i + 1}`}
                autoComplete="one-time-code"
                className={ok ? 'ok' : failed && d ? 'bad' : ''}
                inputMode="numeric"
                key={`d${i + 1}`}
                maxLength={1}
                onChange={(e) => setDigit(i, e.target.value)}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                value={d}
              />
            ))}
          </div>
          {failed ? (
            <div className="au-err on">
              <CircleInfo />
              <span>{pick(L.err)}</span>
            </div>
          ) : null}
          <button className="ds-btn au-btn" onClick={() => setFailed(true)} type="button">
            <span>{pick(L.verify)}</span>
          </button>
          <div className="au-row" style={{ margin: '14px 0 0' }}>
            <button className="au-link" type="button">
              {pick(L.resend)}
            </button>
            <button className="au-link" type="button">
              {pick(L.change)}
            </button>
          </div>
        </div>
        <div className="au-states">
          <div className="au-state">
            <div className="au-state-cap">{pick(L.errCap)}</div>
            <div className="au-err on">
              <CircleInfo />
              <span>{pick(L.err)}</span>
            </div>
          </div>
          <div className="au-state">
            <div className="au-state-cap">{pick(L.okCap)}</div>
            <div className="au-note" style={{ marginBottom: 12 }}>
              <CircleCheck />
              <span>
                <b style={{ color: 'var(--ds-text)' }}>{pick(L.okT)}</b>
                <br />
                <span>{pick(L.okB)}</span>
              </span>
            </div>
            <button className="ds-btn au-btn" onClick={() => setOk(true)} type="button">
              <span>{pick(L.okGo)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarVerifyEmail;
