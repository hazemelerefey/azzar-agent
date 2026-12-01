'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { AuBrand, Eye } from './shared';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Create your account', 'أنشئ حسابك'],
  sub: ['One account for Personal and Business workspaces.', 'حساب واحد لمساحات العمل الشخصية وللأعمال.'],
  name: ['Full name', 'الاسم الكامل'],
  namePh: ['Your name', 'اسمك'],
  email: ['Work email', 'بريد العمل'],
  emailPh: ['you@company.com', 'you@company.com'],
  pass: ['Password', 'كلمة المرور'],
  passPh: ['8 characters or more', '٨ أحرف أو أكثر'],
  show: ['Show password', 'أظهر كلمة المرور'],
  hide: ['Hide password', 'أخف كلمة المرور'],
  type: ['Account type', 'نوع الحساب'],
  personal: ['Personal', 'شخصي'],
  business: ['Business', 'أعمال'],
  bizHint: ['Business adds a shared workspace. You invite your team after setup.', 'حساب الأعمال يضيف مساحة عمل مشتركة. تدعو فريقك بعد الإعداد.'],
  strength0: ['Use 8 characters or more.', 'استخدم ٨ أحرف أو أكثر.'],
  strength1: ['Weak. Add length or numbers.', 'ضعيفة. زد الطول أو الأرقام.'],
  strength2: ['Good. Longer is stronger.', 'جيدة. الأطول أقوى.'],
  strength3: ['Strong password.', 'كلمة مرور قوية.'],
  create: ['Create account', 'إنشاء الحساب'],
  have: ['Already have an account?', 'لديك حساب بالفعل؟'],
  login: ['Log in', 'تسجيل الدخول'],
  terms: ['By continuing you agree to the terms of use.', 'بالمتابعة أنت توافق على شروط الاستخدام.'],
} as const;

const AzzarSignup = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState('');
  const [biz, setBiz] = useState(true);

  const strength = pw.length === 0 ? 2 : pw.length < 8 ? 1 : pw.length >= 14 || (pw.length >= 10 && /\d/.test(pw)) ? 3 : 2;
  const hint = [L.strength0, L.strength1, L.strength2, L.strength3][pw.length === 0 ? 2 : strength];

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
            <label className="ds-label" htmlFor="nm">
              {pick(L.name)}
            </label>
            <input autoComplete="name" className="ds-input" id="nm" placeholder={pick(L.namePh)} type="text" />
          </div>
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
                autoComplete="new-password"
                className="ds-input"
                id="pw"
                placeholder={pick(L.passPh)}
                type={showPw ? 'text' : 'password'}
                value={pw}
                onChange={(e) => setPw(e.target.value)}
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
            <div className="au-meter" data-s={pw.length === 0 ? 2 : strength}>
              <i />
              <i />
              <i />
            </div>
            <p className="au-hint">{pick(hint)}</p>
          </div>
          <div className="au-field">
            <label className="ds-label">{pick(L.type)}</label>
            <div aria-label="Account type" className="au-seg" role="group">
              <button aria-pressed={!biz} className="au-seg-b" type="button" onClick={() => setBiz(false)}>
                {pick(L.personal)}
              </button>
              <button aria-pressed={biz} className="au-seg-b" type="button" onClick={() => setBiz(true)}>
                {pick(L.business)}
              </button>
            </div>
            <p className="au-hint">{pick(L.bizHint)}</p>
          </div>
          <button className="ds-btn au-btn" type="button">
            <span>{pick(L.create)}</span>
          </button>
          <p className="au-hint" style={{ marginTop: 12, textAlign: 'center' }}>
            {pick(L.terms)}
          </p>
          <p className="au-foot">
            <span>{pick(L.have)}</span>{' '}
            <Link className="au-link" to="/login">
              {pick(L.login)}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
});

export default AzzarSignup;
