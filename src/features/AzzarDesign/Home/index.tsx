'use client';

import '../azzar-ds.css';
import './ds-home.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { HomeMode } from '@/features/Home/types';
import { useUserStore } from '@/store/user';
import { userProfileSelectors } from '@/store/user/slices/auth/selectors';

import { HomeRuntimeProvider, useHomeActions } from './homeRuntime';

/**
 * Home, a verbatim JSX conversion of the approved azzar-00-home markup:
 * same DOM structure, classes, inline styles, SVGs, fonts and copy. No app
 * components are substituted for visual parts. Real behavior is attached as
 * handlers only, through homeRuntime (send via the real useSend pipeline,
 * real model switching by chip title, real dismiss persistence). Copy comes
 * from the design namespace, whose keys carry the approved dictionary.
 *
 * Icon <use> symbols are provided by the hidden defs block below, the same
 * approach as the approved page; the symbols are copied verbatim.
 *
 * Open behavior items reported to Main (not applied, no visual change made):
 * attach menu actions, the dynamic real model list in the model menu, the
 * real current model name in the chip, and the approved "Ask" mode, which
 * has no counterpart in the app's chat/task mode pair.
 */

type ApprovedMode = 'agent' | 'ask' | 'plan';

const MODE_TO_HOME_MODE: Record<ApprovedMode, HomeMode> = {
  agent: 'chat',
  ask: 'chat',
  plan: 'task',
};

const STRIP_MODELS = [
  { letter: 'Z', title: 'GLM-5.2' },
  { letter: 'K', title: 'Kimi K2.7 Code' },
  { letter: 'G', title: 'GPT Image 2' },
  { letter: 'S', title: 'Seedance 2.0' },
] as const;

const MODEL_MENU = ['Gemini 3.8 Flash', 'GLM-5.2', 'Kimi K2.7 Code', 'GPT Image 2', 'Seedance 2.0'] as const;

const LEVELS = ['low', 'medium', 'high'] as const;

const IDEAS = [
  {
    key: 'idea1',
    svg: (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        viewBox="0 0 160 92"
      >
        <rect height="78" rx="5" strokeOpacity=".3" transform="rotate(-7 76 47)" width="64" x="44" y="8" />
        <rect height="80" rx="5" strokeOpacity=".65" style={{ fill: 'var(--ds-ill-cut,#06070a)' }} width="64" x="56" y="6" />
        <path d="M66 34h44M66 42h40M66 50h44M66 58h28" strokeOpacity=".4" strokeWidth="3" />
        <path d="M66 22h20" strokeOpacity=".95" strokeWidth="3" />
      </svg>
    ),
  },
  {
    key: 'idea2',
    svg: (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        viewBox="0 0 160 92"
      >
        <rect height="20" rx="10" strokeOpacity=".65" width="116" x="22" y="10" />
        <path d="M33 20l4 4 7-9" strokeOpacity=".95" />
        <path d="M54 20h62" strokeOpacity=".4" strokeWidth="3" />
        <rect height="20" rx="10" strokeOpacity=".45" width="116" x="22" y="36" />
        <path d="M33 46l4 4 7-9" strokeOpacity=".7" />
        <path d="M54 46h46" strokeOpacity=".35" strokeWidth="3" />
        <rect height="20" rx="10" strokeOpacity=".28" width="116" x="22" y="62" />
        <circle cx="38" cy="72" r="5" strokeOpacity=".5" />
        <path d="M54 72h34" strokeOpacity=".28" strokeWidth="3" />
      </svg>
    ),
  },
  {
    key: 'idea3',
    svg: (
      <svg
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        viewBox="0 0 160 92"
      >
        <circle cx="70" cy="42" r="24" strokeOpacity=".75" style={{ fill: 'var(--ds-ill-cut,#06070a)' }} />
        <path d="M88 60l24 22" strokeOpacity=".8" strokeWidth="3" />
        <path d="M54 38h32M54 48h20" strokeOpacity=".4" strokeWidth="3" />
        <circle cx="124" cy="20" fill="currentColor" fillOpacity=".7" r="4" stroke="none" />
        <circle cx="140" cy="48" fill="currentColor" fillOpacity=".45" r="3" stroke="none" />
        <path d="M124 20l16 28M124 20L96 30" strokeOpacity=".3" />
      </svg>
    ),
  },
] as const;

const IconDefs = () => (
  <svg aria-hidden="true" height="0" style={{ position: 'absolute' }} width="0">
    <defs>
      <symbol id="i-infinity" viewBox="0 0 24 24">
        <path d="M8 8a4 4 0 100 8c4 0 4-8 8-8a4 4 0 110 8c-4 0-4-8-8-8z" />
      </symbol>
      <symbol id="i-chevron-down" viewBox="0 0 24 24">
        <path d="M6 9l6 6 6-6" />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" />
      </symbol>
      <symbol id="i-paperclip" viewBox="0 0 24 24">
        <path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L14 7" />
      </symbol>
      <symbol id="i-image" viewBox="0 0 24 24">
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <circle cx="9" cy="10" r="1.5" />
        <path d="M21 16l-5-5-8 8" />
      </symbol>
      <symbol id="i-link" viewBox="0 0 24 24">
        <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
      </symbol>
      <symbol id="i-message" viewBox="0 0 24 24">
        <path d="M4 5h16v11H9l-5 4z" />
      </symbol>
      <symbol id="i-tasks" viewBox="0 0 24 24">
        <path d="M4 6l2 2 3-3M4 14l2 2 3-3M13 7h7M13 15h7" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="M5 12l5 5 9-10" />
      </symbol>
      <symbol id="i-x" viewBox="0 0 24 24">
        <path d="M6 6l12 12M18 6L6 18" />
      </symbol>
      <symbol id="i-arrow-up" viewBox="0 0 24 24">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </symbol>
    </defs>
  </svg>
);

const HomeContent = memo(() => {
  const { t, i18n } = useTranslation('design');
  const fullName = useUserStore(userProfileSelectors.fullName);
  const nickName = useUserStore(userProfileSelectors.nickName);
  // Approved display form, kept on real name data: AR greets with حازم
  // (Hazem's standing instruction), EN uses the real full name in the
  // approved casing, first token as-is and the rest lowercased
  // ("Hazem Elerefy" renders "Hazem elerefy").
  const realName = fullName || nickName || '';
  const name = i18n.language?.startsWith('ar')
    ? 'حازم'
    : realName
        .split(/\s+/)
        .filter(Boolean)
        .map((part, index) => (index === 0 ? part : part.toLowerCase()))
        .join(' ');

  const [mode, setMode] = useState<ApprovedMode>('agent');
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('medium');
  const [modelName, setModelName] = useState<string>('Gemini 3.8 Flash');
  const [openMenu, setOpenMenu] = useState<'add' | 'mode' | 'model' | null>(null);
  const [inputValue, setInputValue] = useState('');

  const actions = useHomeActions(MODE_TO_HOME_MODE[mode]);

  const toggleMenu = (menu: 'add' | 'mode' | 'model') =>
    setOpenMenu((current) => (current === menu ? null : menu));

  const handleSend = () => {
    const text = inputValue;
    if (!text.trim()) return;
    actions.send(text);
    setInputValue('');
  };

  const handleStripModel = (title: string) => {
    setModelName(title);
    void actions.switchModelByTitle(title);
  };

  return (
    <div className="center" id="home">
      <IconDefs />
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
      <h1 className="ds-display" id="hero" style={{ marginBottom: 26 }}>
        {t('home.hero', { name })}
      </h1>
      <div hidden className="thread" id="thread" />
      <div className="ds-composer" id="comp">
        <div className="ds-composer__tags" id="tags" />
        <textarea
          aria-label={t('home.msg')}
          id="ta"
          placeholder={t('home.ph')}
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              handleSend();
            }
          }}
        />
        <div className="ds-composer__bar">
          <div className="ds-pop">
            <button
              aria-expanded={openMenu === 'mode'}
              aria-haspopup="menu"
              className="ds-chip"
              data-menu="m-mode"
              type="button"
              onClick={() => toggleMenu('mode')}
            >
              <svg className="i">
                <use href="#i-infinity" />
              </svg>
              <span id="modeLbl">{t(`home.mode.${mode}`)}</span>
              <svg className="i" style={{ height: 14, width: 14 }}>
                <use href="#i-chevron-down" />
              </svg>
            </button>
            <div className="ds-menu ds-menu--up" hidden={openMenu !== 'mode'} id="m-mode" role="menu">
              {(
                [
                  ['agent', 'i-infinity'],
                  ['ask', 'i-message'],
                  ['plan', 'i-tasks'],
                ] as const
              ).map(([key, icon]) => (
                <button
                  aria-checked={mode === key}
                  className="ds-menu__item"
                  data-mode={key}
                  key={key}
                  role="menuitemradio"
                  type="button"
                  onClick={() => {
                    setMode(key);
                    setOpenMenu(null);
                  }}
                >
                  <svg className="i">
                    <use href={`#${icon}`} />
                  </svg>
                  <span>{t(`home.mode.${key}`)}</span>
                  <svg className="i ck">
                    <use href="#i-check" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
          <div className="ds-pop">
            <button
              aria-expanded={openMenu === 'add'}
              aria-haspopup="menu"
              aria-label={t('home.add')}
              className="ds-icon-btn"
              data-menu="m-add"
              style={{ borderColor: 'transparent' }}
              type="button"
              onClick={() => toggleMenu('add')}
            >
              <svg className="i">
                <use href="#i-plus" />
              </svg>
            </button>
            <div className="ds-menu ds-menu--up" hidden={openMenu !== 'add'} id="m-add" role="menu">
              {(
                [
                  ['file', 'i-paperclip'],
                  ['image', 'i-image'],
                  ['link', 'i-link'],
                ] as const
              ).map(([kind, icon]) => (
                <button
                  className="ds-menu__item"
                  data-attach={kind}
                  key={kind}
                  type="button"
                  onClick={() => {
                    actions.attach(kind);
                    setOpenMenu(null);
                  }}
                >
                  <svg className="i">
                    <use href={`#${icon}`} />
                  </svg>
                  <span>{t(`home.attach.${kind}`)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="model">
            <div className="ds-pop">
              <button
                aria-expanded={openMenu === 'model'}
                aria-haspopup="menu"
                className="ds-chip ds-chip--quiet"
                data-menu="m-model"
                type="button"
                onClick={() => toggleMenu('model')}
              >
                <b id="modelName">{modelName}</b>
                <span id="levelName">{t(`home.level.${level}`)}</span>
                <svg className="i" style={{ height: 14, width: 14 }}>
                  <use href="#i-chevron-down" />
                </svg>
              </button>
              <div
                className="ds-menu ds-menu--up ds-menu--end"
                hidden={openMenu !== 'model'}
                id="m-model"
                role="menu"
              >
                <div className="ds-menu__label">{t('home.model')}</div>
                {MODEL_MENU.map((title) => (
                  <button
                    aria-checked={modelName === title}
                    className="ds-menu__item"
                    data-model={title}
                    key={title}
                    role="menuitemradio"
                    type="button"
                    onClick={() => {
                      handleStripModel(title);
                      setOpenMenu(null);
                    }}
                  >
                    {title}
                    <svg className="i ck">
                      <use href="#i-check" />
                    </svg>
                  </button>
                ))}
                <hr />
                <div className="ds-menu__label">{t('home.reasoning')}</div>
                <div className="menu-pad">
                  <div className="ds-seg" id="levels">
                    {LEVELS.map((key) => (
                      <button
                        aria-pressed={level === key}
                        data-level={key}
                        key={key}
                        type="button"
                        onClick={() => setLevel(key)}
                      >
                        {t(`home.level.${key}`)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            aria-label={t('home.send')}
            className="ds-btn ds-btn--round"
            disabled={actions.loading}
            id="send"
            type="button"
            onClick={handleSend}
          >
            <svg className="i" style={{ strokeWidth: 2.2, height: 20, width: 20 }}>
              <use href="#i-arrow-up" />
            </svg>
          </button>
        </div>
      </div>
      {actions.stripDismissed ? null : (
        <div className="strip-wrap" id="strip">
          <div className="ds-strip">
            <span className="ds-badge">{t('home.new')}</span>
            {STRIP_MODELS.map(({ letter, title }) => (
              <button
                className="ds-chip ds-chip--quiet"
                data-model={title}
                key={title}
                type="button"
                onClick={() => handleStripModel(title)}
              >
                <span className="ds-logo-dot">{letter}</span>
                {title}
              </button>
            ))}
            <button
              aria-label={t('home.dismiss')}
              className="ds-icon-btn"
              id="stripx"
              type="button"
              onClick={actions.dismissStrip}
            >
              <svg className="i" style={{ height: 15, width: 15 }}>
                <use href="#i-x" />
              </svg>
            </button>
          </div>
        </div>
      )}
      <section className="ideas" id="ideas">
        <h2 className="ds-title" style={{ margin: 0 }}>
          {t('home.ideas.t')}
        </h2>
        <p className="ds-hint">{t('home.ideas.d')}</p>
        <div className="cards">
          {IDEAS.map(({ key, svg }) => (
            <button
              className="ds-card idea"
              data-prompt-key={`home.${key}.p`}
              key={key}
              type="button"
              onClick={() => setInputValue(t(`home.${key}.p`))}
            >
              <div className="ds-card__media">{svg}</div>
              <div className="ds-card__title">{t(`home.${key}.t`)}</div>
              <div className="ds-card__text">{t(`home.${key}.d`)}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
});

HomeContent.displayName = 'HomeContent';

const AzzarHome = memo(() => (
  <HomeRuntimeProvider>
    <HomeContent />
  </HomeRuntimeProvider>
));

AzzarHome.displayName = 'AzzarHome';

export default AzzarHome;
