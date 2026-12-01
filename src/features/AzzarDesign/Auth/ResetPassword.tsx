'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AuBrand, CircleCheck } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Reset your password', 'إعادة تعيين كلمة المرور'],
  sub: ['We email you a reset link. It works once and expires in 15 minutes.', 'نرسل لك رابط إعادة التعيين بالبريد. يعمل مرة واحدة وينتهي خلال ١٥ دقيقة.'],
  email: ['Email', 'البريد الإلكتروني'],
  emailPh: ['you@company.com', 'you@company.com'],
  send: ['Send reset link', 'أرسل رابط إعادة التعيين'],
  back: ['Back to log in', 'رجوع لتسجيل الدخول'],
  sentCap: ['State: link sent', 'حالة، تم إرسال الرابط'],
  sentT: ['Check your email', 'راجع بريدك'],
  sentB: ['We sent a reset link to hazem@workshop.com. It works once and expires in 15 minutes.', 'أرسلنا رابط إعادة التعيين إلى hazem@workshop.com. يعمل مرة واحدة وينتهي خلال ١٥ دقيقة.'],
  resend: ['Resend link', 'أعد إرسال الرابط'],
  change: ['Use a different email', 'استخدم بريدًا مختلفًا'],
} as const;

const AzzarResetPassword = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [sent, setSent] = useState(false);

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="au-page ds-grain ds-aurora">
        <div className="au-card">
          <AuBrand />
          <h1 className="au-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="au-sub">{pick(L.sub)}</p>
          <div className="au-field">
            <label className="ds-label" htmlFor="em">
              {pick(L.email)}
            </label>
            <input autoComplete="email" className="ds-input" id="em" placeholder={pick(L.emailPh)} type="email" />
          </div>
          <button className="ds-btn au-btn" type="button" onClick={() => setSent(true)}>
            <span>{pick(L.send)}</span>
          </button>
          <p className="au-foot">
            <Link className="au-link" to="/login">
              {pick(L.back)}
            </Link>
          </p>
        </div>
        <div className="au-states">
          <div className="au-state">
            <div className="au-state-cap">{pick(L.sentCap)}</div>
            {sent ? (
              <>
                <div className="au-note" style={{ marginBottom: 10 }}>
                  <CircleCheck />
                  <span>
                    <b style={{ color: 'var(--ds-text)' }}>{pick(L.sentT)}</b>
                    <br />
                    <span>{pick(L.sentB)}</span>
                  </span>
                </div>
                <div style={{ alignItems: 'center', display: 'flex', gap: 16 }}>
                  <button className="au-link" type="button">
                    {pick(L.resend)}
                  </button>
                  <button className="au-link" type="button" onClick={() => setSent(false)}>
                    {pick(L.change)}
                  </button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarResetPassword;
