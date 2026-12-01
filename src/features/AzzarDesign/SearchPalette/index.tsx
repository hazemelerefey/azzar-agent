'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Search and command palette', 'البحث ولوحة الأوامر'],
  sub: [
    'Cmd+K anywhere. Suggestions before typing, results grouped by type, shortcuts always visible.',
    'اضغط Cmd+K في أي مكان. اقتراحات قبل الكتابة، ونتائج مجمعة حسب النوع، واختصارات ظاهرة دائمًا.',
  ],
  cap: ['Palette, after typing', 'اللوحة بعد الكتابة'],
  ph: ['Search tasks, agents, pages, actions', 'ابحث في المهام والوكلاء والصفحات والإجراءات'],
  gRecent: ['Recent', 'الأخيرة'],
  gTasks: ['Tasks', 'المهام'],
  gAgents: ['Agents', 'الوكلاء'],
  gPages: ['Pages', 'الصفحات'],
  gActions: ['Actions', 'الإجراءات'],
  r1: ['Ramadan campaign plan and post drafts', 'خطة حملة رمضان ومسودات المنشورات'],
  r2: ['Invoice reconciliation, October', 'مطابقة فواتير أكتوبر'],
  r3: ['Weekly content calendar, April', 'تقويم المحتوى الأسبوعي، أبريل'],
  a1: ['Campaigns Specialist', 'متخصص الحملات'],
  a2: ['Marketing Manager', 'مدير التسويق'],
  p1: ['Spend limits', 'حدود الإنفاق'],
  p2: ['Marketplace', 'المتجر'],
  ac1: ['New task', 'مهمة جديدة'],
  ac2: ['Set a spend limit', 'ضع حد إنفاق'],
  esc: ['esc to close', 'esc للإغلاق'],
  enter: ['enter to open', 'enter للفتح'],
  arrows: ['arrows to move', 'الأسهم للتنقل'],
  empty: ['No results. Try different words.', 'مفيش نتائج. جرّب كلمات تانية.'],
} as const;

const IC_T = (
  <>
    <rect height="16" rx="1.5" width="6.5" x="4" y="4" />
    <rect height="10" rx="1.5" width="6.5" x="13.5" y="4" />
  </>
);
const IC_A = (
  <>
    <circle cx="12" cy="9" r="3.2" />
    <path d="M6 19.5c.7-3.4 3.1-5.2 6-5.2s5.3 1.8 6 5.2" />
  </>
);
const IC_P = (
  <>
    <path d="M6 4h12v16H6z" />
    <path d="M9.5 9h5M9.5 13h5" />
  </>
);
const IC_Z = <path d="M13 3L5 13h5l-1 8 8-10h-5z" />;

const Icon = ({ children, jp }: { children: ReactNode; jp?: boolean }) => (
  <svg
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin={jp ? 'round' : undefined}
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    {children}
  </svg>
);

type Item = { icon: ReactNode; jp?: boolean; key: keyof typeof L; type: string };
type Group = { items: Item[]; key: keyof typeof L };

const GROUPS: Group[] = [
  {
    items: [
      { icon: IC_T, key: 'r1', type: 'task' },
      { icon: IC_P, jp: true, key: 'p1', type: 'page' },
    ],
    key: 'gRecent',
  },
  {
    items: [
      { icon: IC_T, key: 'r2', type: 'task' },
      { icon: IC_T, key: 'r3', type: 'task' },
    ],
    key: 'gTasks',
  },
  {
    items: [
      { icon: IC_A, key: 'a1', type: 'agent' },
      { icon: IC_A, key: 'a2', type: 'agent' },
    ],
    key: 'gAgents',
  },
  {
    items: [
      { icon: IC_P, jp: true, key: 'p1', type: 'page' },
      { icon: IC_P, jp: true, key: 'p2', type: 'page' },
    ],
    key: 'gPages',
  },
  {
    items: [
      { icon: IC_Z, jp: true, key: 'ac1', type: 'action' },
      { icon: IC_Z, jp: true, key: 'ac2', type: 'action' },
    ],
    key: 'gActions',
  },
];

const TYPE_GROUP: Record<string, keyof typeof L> = {
  action: 'gActions',
  agent: 'gAgents',
  page: 'gPages',
  task: 'gTasks',
};

const AzzarSearchPalette = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [q, setQ] = useState('ram');

  const ql = q.toLowerCase();
  const groups = GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((it) => !ql || pick(L[it.key]).toLowerCase().includes(ql)),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora">
        <div className="st-wrap">
          <div className="st-brand">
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
          <h1 className="st-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="st-sub">{pick(L.sub)}</p>
          <div className="cp-back" />
          <div className="cp-panel">
            <div className="cp-input">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.7"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M16.5 16.5L21 21" />
              </svg>
              <input
                autoComplete="off"
                onChange={(e) => setQ(e.target.value)}
                placeholder={pick(L.ph)}
                value={q}
              />
              <kbd>Cmd K</kbd>
            </div>
            <div className="cp-cap">{pick(L.cap)}</div>
            <div>
              {groups.length === 0 ? (
                <div className="cp-empty">{pick(L.empty)}</div>
              ) : (
                groups.map((g) => (
                  <div key={g.key}>
                    <div className="cp-g">{pick(L[g.key])}</div>
                    {g.items.map((it) => (
                      <div className="cp-item" key={`${g.key}-${it.key}`}>
                        <span className="ci">
                          <Icon jp={it.jp}>{it.icon}</Icon>
                        </span>
                        <span className="ct">{pick(L[it.key])}</span>
                        <span className="cm">{pick(L[TYPE_GROUP[it.type]])}</span>
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
            <div className="cp-foot">
              <span>
                <kbd>esc</kbd> <span>{pick(L.esc)}</span>
              </span>
              <span>
                <kbd>&#8593;&#8595;</kbd> <span>{pick(L.arrows)}</span>
              </span>
              <span>
                <kbd>&#8629;</kbd> <span>{pick(L.enter)}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarSearchPalette;
