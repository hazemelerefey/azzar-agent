'use client';

import '../azzar-ds.css';

import { memo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import EmptySuggestions from '@/features/Home/EmptySuggestions';
import InputArea from '@/features/Home/InputArea';
import { NewModelShortcuts } from '@/features/Home/NewModelShortcuts';
import { type HomeMode } from '@/features/Home/types';
import { useUserStore } from '@/store/user';
import { userProfileSelectors } from '@/store/user/slices/auth/selectors';

/**
 * Home, rebuilt on the approved AZZAR design (azzar-ds.css, .azzar-ds scope).
 * Interactive pieces stay live app components: the composer is the real home
 * InputArea, the model strip is NewModelShortcuts, the ideas rail is
 * EmptySuggestions. The ds-* wrappers carry the approved look only.
 */
const L = {
  frT: ['Get set up', 'جهّز حسابك'],
  frP: ['2 of 4 done', '٢ من ٤ تمت'],
  frD: ['Two quick things left, then AZZAR is fully yours.', 'خطوتان سريعتان ويكمل حسابك.'],
  s1t: ['Verify your email', 'تأكيد البريد الإلكتروني'],
  s1d: ['hazem@workshop.com confirmed.', 'تم تأكيد hazem@workshop.com.'],
  s2t: ['Name your workspace', 'تسمية مساحة العمل'],
  s2d: ['Cairo Workshop.', 'ورشة القاهرة.'],
  s3t: ['Install your first agent', 'ثبّت أول وكيل'],
  s3d: ['The Marketplace has 44 roles. Admins install, members request.', 'المتجر فيه ٤٤ دورًا. المدير يثبّت والأعضاء يطلبون.'],
  a3: ['Open Marketplace', 'افتح المتجر'],
  s4t: ['Give AZZAR your first task', 'أعط أذار أول مهمة'],
  s4d: ['Write it in the composer above.', 'اكتبها في المربع بالأعلى.'],
  a4: ['Start writing', 'ابدأ الكتابة'],
} as const;

const Check = (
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
);
const Circle = (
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
  </svg>
);

const AzzarHome = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const composerRef = useRef<HTMLDivElement>(null);
  const focusComposer = () => {
    composerRef.current?.querySelector('textarea')?.focus();
    composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const name = useUserStore(userProfileSelectors.nickName);
  const [mode, setMode] = useState<HomeMode>('chat');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="center" id="home" style={{ margin: '0 auto', maxWidth: 860, padding: '64px 24px 48px' }}>
        <div className="who">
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
        <h1 className="ds-display" style={{ marginBottom: 26 }}>
          {t('home.hero', { name })}
        </h1>
        <div className="ds-composer" ref={composerRef} style={{ padding: 8 }}>
          <InputArea
            inputValue={inputValue}
            mode={mode}
            onInputValueChange={setInputValue}
            onModeChange={setMode}
          />
        </div>
        <section className="fr-setup" style={{ marginTop: 24 }}>
          <div className="fr-head">
            <h2 className="ds-title" style={{ margin: 0 }}>
              {pick(L.frT)}
            </h2>
            <span className="fr-prog">{pick(L.frP)}</span>
          </div>
          <p className="ds-hint">{pick(L.frD)}</p>
          <div className="fr-row done">
            {Check}
            <div className="fr-tx">
              <b>{pick(L.s1t)}</b>
              <span>{pick(L.s1d)}</span>
            </div>
          </div>
          <div className="fr-row done">
            {Check}
            <div className="fr-tx">
              <b>{pick(L.s2t)}</b>
              <span>{pick(L.s2d)}</span>
            </div>
          </div>
          <div className="fr-row">
            {Circle}
            <div className="fr-tx">
              <b>{pick(L.s3t)}</b>
              <span>{pick(L.s3d)}</span>
            </div>
            <Link className="ds-btn ds-btn--quiet fr-act" to="/marketplace">
              <span>{pick(L.a3)}</span>
            </Link>
          </div>
          <div className="fr-row">
            {Circle}
            <div className="fr-tx">
              <b>{pick(L.s4t)}</b>
              <span>{pick(L.s4d)}</span>
            </div>
            <button className="ds-btn ds-btn--quiet fr-act" onClick={focusComposer} type="button">
              <span>{pick(L.a4)}</span>
            </button>
          </div>
        </section>
        <div className="strip-wrap" style={{ marginTop: 16 }}>
          <NewModelShortcuts />
        </div>
        <section className="ideas" style={{ marginTop: 40 }}>
          <h2 className="ds-title" style={{ margin: 0 }}>
            {t('home.ideas.t')}
          </h2>
          <p className="ds-hint">{t('home.ideas.d')}</p>
          <EmptySuggestions />
        </section>
      </div>
    </div>
  );
});

AzzarHome.displayName = 'AzzarHome';

export default AzzarHome;
