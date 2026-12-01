'use client';

import '../azzar-ds.css';

import { memo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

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





const AzzarHome = memo(() => {
  const { t } = useTranslation('design');
  const composerRef = useRef<HTMLDivElement>(null);

  const name = useUserStore(userProfileSelectors.nickName);
  const [mode, setMode] = useState<HomeMode>('chat');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="center" id="home" style={{ margin: '0 auto', maxWidth: 1040, padding: '24px 32px 56px' }}>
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
