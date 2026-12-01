'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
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
  const name = useUserStore(userProfileSelectors.nickName);
  const [mode, setMode] = useState<HomeMode>('chat');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="center" id="home" style={{ margin: '0 auto', maxWidth: 860, padding: '64px 24px 48px' }}>
        <div className="who">
          <span className="azzar-badge azzar-badge--lg" />
          <span className="azzar-wordmark">AZZAR</span>
        </div>
        <h1 className="ds-display" style={{ marginBottom: 26 }}>
          {t('home.hero', { name })}
        </h1>
        <div className="ds-composer" style={{ padding: 8 }}>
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
