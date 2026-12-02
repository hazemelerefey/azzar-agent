'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';

const L = {
  search: ['Search', 'بحث'],
  home: ['Home', 'الرئيسية'],
  marketplace: ['Marketplace', 'المتجر'],
  myagents: ['My Agents', 'وكلائي'],
  departments: ['Departments', 'الأقسام'],
  projects: ['Projects', 'المشاريع'],
  briefing: ['Briefing', 'الموجز'],
  tasks: ['Tasks', 'المهام'],
  dashboards: ['Dashboards', 'لوحات المعلومات'],
  resources: ['Resources', 'الموارد'],
  azzar: ['Azzar AI', 'Azzar AI'],
  addagent: ['Add Agent', 'إضافة وكيل'],
  memory: ['Memory', 'الذاكرة'],
  help: ['Help', 'المساعدة'],
  settings: ['Settings', 'الإعدادات'],
  switchws: ['Switch workspace', 'تبديل مساحة العمل'],
  signout: ['Sign out', 'تسجيل الخروج'],
  noprojects: ['No projects yet', 'مفيش مشاريع لسه'],
  agents: ['Agents', 'الوكلاء'],
  collapse: ['Collapse sidebar', 'طي الشريط الجانبي'],
  opennav: ['Open navigation', 'فتح التنقل'],
  lang: ['Switch language', 'تغيير اللغة'],
  rail: ['Toggle activity panel', 'إظهار لوحة النشاط'],
  railT: ['Activity', 'النشاط'],
  railEmpty: ['Nothing running', 'مفيش حاجة شغالة دلوقتي'],
  railHint: ['Tasks you start appear here with live progress.', 'المهام اللي بتبدأها بتظهر هنا وتقدمها أول بأول.'],
} as const;

const ICONS: Record<string, ReactNode> = {
  agents: (
    <>
      <rect height="11" rx="3" width="14" x="5" y="8" />
      <path d="M12 8V4M9 13h.01M15 13h.01" />
    </>
  ),
  book: <path d="M5 4v16M10 4v16M15 5l4 15" />,
  brain: (
    <path d="M9 5a3 3 0 00-3 3 3 3 0 00-1 5 3 3 0 004 4h2V5zM15 5a3 3 0 013 3 3 3 0 011 5 3 3 0 01-4 4h-2" />
  ),
  building: (
    <>
      <rect height="18" rx="2" width="14" x="5" y="3" />
      <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" />
    </>
  ),
  chevron: <path d="M9 6l6 6-6 6" />,
  folder: (
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
  ),
  grid: (
    <>
      <rect height="7" rx="1" width="7" x="4" y="4" />
      <rect height="7" rx="1" width="7" x="13" y="4" />
      <rect height="7" rx="1" width="7" x="4" y="13" />
      <rect height="7" rx="1" width="7" x="13" y="13" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01" />
    </>
  ),
  home: <path d="M3 11l9-8 9 8M5 10v10h14V10" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  newspaper: (
    <>
      <rect height="16" rx="2" width="16" x="4" y="4" />
      <path d="M8 9h8M8 13h8M8 17h4" />
    </>
  ),
  panel: (
    <>
      <rect height="16" rx="2" width="18" x="3" y="4" />
      <path d="M9 4v16" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
  store: (
    <path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9c0 2 2 3 4 3s4-1 4-3c0 2 2 3 4 3s4-1 4-3" />
  ),
  tasks: <path d="M4 6l2 2 3-3M4 14l2 2 3-3M13 7h7M13 15h7" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 5a3.5 3.5 0 010 7M18 14.8c2.5.6 4 2.3 4 5.2" />
    </>
  ),
};

const Icon = memo<{ n: string }>(({ n }) => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    {ICONS[n]}
  </svg>
));
Icon.displayName = 'Icon';

const Badge = () => (
  <span className="azzar-badge">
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
);

const MAIN_NAV: [string, string, keyof typeof L][] = [
  ['home', '/home', 'home'],
  ['store', '/marketplace', 'marketplace'],
  ['agents', '/my-agents', 'myagents'],
  ['building', '/departments', 'departments'],
  ['folder', '/projects', 'projects'],
  ['newspaper', '/briefing', 'briefing'],
  ['tasks', '/tasks', 'tasks'],
  ['grid', '/dashboard', 'dashboards'],
  ['book', '/resources', 'resources'],
];

const AzzarShell = memo<{ children: ReactNode }>(({ children }) => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [collapsed, setCollapsed] = useState(false);
  const [rail, setRail] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [wsMenu, setWsMenu] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(true);
  // Approved behavior: the current view's nav item carries aria-current=page.
  const { pathname } = useLocation();
  const navCurrent = (to: string) =>
    pathname === to ||
    pathname === `/shell-${to.slice(1)}` ||
    (to === '/home' && (pathname === '/shell-composer' || pathname === '/shell-first-run')) ||
    // Approved task detail keeps the Tasks nav item current.
    (to === '/tasks' && (pathname.startsWith('/task') || pathname.startsWith('/shell-task') || pathname.startsWith('/shell-workflow') || pathname.startsWith('/shell-newtask'))) ||
    // Approved department detail keeps the Departments nav item current.
    (to === '/departments' && pathname.startsWith('/shell-department-detail'));

  return (
    // height:100vh, not 100%: the approved page relies on its html,body
    // height:100% chain, which app mount points do not guarantee; a viewport
    // height keeps .ds-shell's height:100% definite everywhere.
    <div className="azzar-ds" style={{ height: '100vh', width: '100%' }}>
      <div
        className={`ds-shell${collapsed ? ' is-collapsed' : ''}${rail ? ' has-rail' : ''}${mobileNav ? ' is-mobile-nav-open' : ''}`}
        id="shell"
      >
        <aside className="ds-side">
          <div className="ds-ws">
            <div className="ds-pop" style={{ flex: 1, minWidth: 0, position: 'relative' }}>
              <button
                aria-expanded={wsMenu}
                aria-haspopup="menu"
                className="ds-ws__btn"
                type="button"
                onClick={() => setWsMenu((v) => !v)}
              >
                <span className="ds-mono-av">HA</span>
                <b>Hazem elerefy</b>
              </button>
              {wsMenu ? (
                <div className="ds-menu" role="menu">
                  <Link className="ds-menu__item" to="/settings-design" onClick={() => setWsMenu(false)}>
                    <Icon n="settings" />
                    <span>{pick(L.settings)}</span>
                  </Link>
                  <button className="ds-menu__item" role="menuitem" type="button" onClick={() => setWsMenu(false)}>
                    <Icon n="users" />
                    <span>{pick(L.switchws)}</span>
                  </button>
                  <hr />
                  <button className="ds-menu__item" role="menuitem" type="button" onClick={() => setWsMenu(false)}>
                    <Icon n="users" />
                    <span>{pick(L.signout)}</span>
                  </button>
                </div>
              ) : null}
            </div>
            <button
              aria-label={pick(L.collapse)}
              className="ds-icon-btn"
              type="button"
              onClick={() => setCollapsed((v) => !v)}
            >
              <Icon n="panel" />
            </button>
          </div>
          <div className="ds-side__scroll">
            <nav aria-label="Main" className="ds-nav" id="nav">
              <Link to="/search">
                <Icon n="search" />
                <span className="lbl">{pick(L.search)}</span>
              </Link>
              {MAIN_NAV.map(([icon, to, key]) => (
                <Link key={key} to={to} {...(navCurrent(to) ? { 'aria-current': 'page' } : {})}>
                  <Icon n={icon} />
                  <span className="lbl">{pick(L[key])}</span>
                </Link>
              ))}
            </nav>
            <button
              aria-expanded={projectsOpen}
              className="ds-grp"
              type="button"
              onClick={() => setProjectsOpen((v) => !v)}
            >
              <span>{pick(L.projects)}</span>
              <Icon n="chevron" />
            </button>
            {projectsOpen ? (
              <div className="ds-sub ds-hint" style={{ padding: '0 12px 6px' }}>
                {pick(L.noprojects)}
              </div>
            ) : null}
            <button
              aria-expanded={agentsOpen}
              className="ds-grp"
              type="button"
              onClick={() => setAgentsOpen((v) => !v)}
            >
              <span>{pick(L.agents)}</span>
              <Icon n="chevron" />
            </button>
            {agentsOpen ? (
              <nav aria-label="Agents" className="ds-nav ds-sub">
                <Link to="/home">
                  <Badge />
                  <span className="lbl">{pick(L.azzar)}</span>
                </Link>
                <Link to="/my-agents">
                  <Icon n="plus" />
                  <span className="lbl">{pick(L.addagent)}</span>
                </Link>
              </nav>
            ) : null}
          </div>
          <nav aria-label="Utility" className="ds-nav ds-side__foot">
            <Link to="/memory" {...(navCurrent('/memory') ? { 'aria-current': 'page' } : {})}>
              <Icon n="brain" />
              <span className="lbl">{pick(L.memory)}</span>
            </Link>
            <Link to="/help" {...(navCurrent('/help') && pathname !== '/shell-help' ? { 'aria-current': 'page' } : {})}>
              {/* Approved help page: its sidebar Help link carries no
                  data-view, so the engine never marks it current. */}
              <Icon n="help" />
              <span className="lbl">{pick(L.help)}</span>
            </Link>
          </nav>
        </aside>
        {mobileNav ? (
          <button
            aria-label={pick(L.opennav)}
            className="ds-nav-backdrop"
            style={{ border: 'none', cursor: 'default', display: 'block' }}
            type="button"
            onClick={() => setMobileNav(false)}
          />
        ) : null}
        <main className="ds-window ds-grain ds-aurora win" id="main">
          <div className="ds-topbar">
            <button
              aria-expanded={mobileNav}
              aria-label={pick(L.opennav)}
              className="ds-icon-btn"
              id="navbtn"
              type="button"
              onClick={() => setMobileNav((v) => !v)}
            >
              <Icon n="menu" />
            </button>
            <button
              aria-label={pick(L.lang)}
              className="ds-icon-btn"
              id="langbtn"
              type="button"
              // Approved rule: the lang switch renders in Cairo under RTL.
              style={{
                font: ar ? "600 12.5px 'Cairo',var(--ds-font)" : '600 12.5px var(--ds-font)',
                padding: '0 12px',
                width: 'auto',
              }}
              onClick={() => i18n.changeLanguage(ar ? 'en' : 'ar')}
            >
              {ar ? 'EN' : 'عربي'}
            </button>
            <span style={{ flex: 1 }} />
            <button
              aria-label={pick(L.rail)}
              aria-pressed={rail}
              className="ds-icon-btn"
              type="button"
              onClick={() => setRail((v) => !v)}
            >
              <Icon n="panel" />
            </button>
          </div>
          {children}
        </main>
        {rail ? (
          <aside className="ds-panel ds-rail" id="rail">
            <h2 className="ds-title">{pick(L.railT)}</h2>
            <div className="ds-empty">
              <div className="ds-card__title">{pick(L.railEmpty)}</div>
              <p className="ds-hint">{pick(L.railHint)}</p>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
});

AzzarShell.displayName = 'AzzarShell';

export default AzzarShell;
