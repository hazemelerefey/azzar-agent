'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AuBrand, CircleInfo, Eye } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Log in to AZZAR', 'تسجيل الدخول إلى AZZAR'],
  sub: ['Use your email to continue to your workspace.', 'استخدم بريدك الإلكتروني للمتابعة إلى مساحة عملك.'],
  email: ['Email', 'البريد الإلكتروني'],
  emailPh: ['you@company.com', 'you@company.com'],
  pass: ['Password', 'كلمة المرور'],
  passPh: ['Your password', 'كلمة المرور'],
  forgot: ['Forgot password?', 'نسيت كلمة المرور؟'],
  show: ['Show password', 'أظهر كلمة المرور'],
  hide: ['Hide password', 'أخف كلمة المرور'],
  login: ['Log in', 'دخول'],
  noAcc: ['New to AZZAR?', 'جديد على AZZAR؟'],
  create: ['Create an account', 'أنشئ حسابًا'],
  errCap: ['State: wrong password', 'حالة، كلمة مرور خاطئة'],
  err: ['The email or password is incorrect. Try again.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة. حاول مرة أخرى.'],
  loadCap: ['State: checking', 'حالة، جار التحقق'],
  checking: ['Checking...', 'جار التحقق...'],
  attempts: ['3 attempts left before a 10 minute pause.', 'تبقّى ٣ محاولات قبل إيقاف مؤقت ١٠ دقائق.'],
} as const;

const AzzarLogin = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [showPw, setShowPw] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="au-page ds-grain ds-aurora">
        <div className="au-card">
          <AuBrand />
          <h1 className="au-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="au-sub">{pick(L.sub)}</p>
          {failed ? (
            <div className="au-err on">
              <CircleInfo />
              <span>
                <span>{pick(L.err)}</span>{' '}
                <span style={{ color: 'var(--ds-muted)' }}>{pick(L.attempts)}</span>
              </span>
            </div>
          ) : null}
          <div className="au-field">
            <label className="ds-label" htmlFor="em">
              {pick(L.email)}
            </label>
            <input autoComplete="email" className="ds-input" id="em" placeholder={pick(L.emailPh)} type="email" />
          </div>
          <div className="au-field">
            <label className="ds-label" htmlFor="pw">
              {pick(L.pass)}
            </label>
            <div className="au-pass">
              <input
                autoComplete="current-password"
                className="ds-input"
                id="pw"
                placeholder={pick(L.passPh)}
                type={showPw ? 'text' : 'password'}
              />
              <button
                aria-label={pick(showPw ? L.hide : L.show)}
                className="au-eye"
                type="button"
                onClick={() => setShowPw((v) => !v)}
              >
                <Eye />
              </button>
            </div>
          </div>
          <div className="au-row">
            <span />
            <Link className="au-link" to="/reset-password">
              {pick(L.forgot)}
            </Link>
          </div>
          <button className="ds-btn au-btn" type="button" onClick={() => setFailed(true)}>
            <span>{pick(L.login)}</span>
          </button>
          <p className="au-foot">
            <span>{pick(L.noAcc)}</span>{' '}
            <Link className="au-link" to="/signup">
              {pick(L.create)}
            </Link>
          </p>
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
            <div className="au-state-cap">{pick(L.loadCap)}</div>
            <button disabled className="ds-btn au-btn" type="button">
              <span>{pick(L.checking)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarLogin;
