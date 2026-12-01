'use client';

import '../azzar-ds.css';

import { memo, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { dg } from '../format';

const SEALS: Record<string, ReactNode> = {
  "Marketing": <><path d="M9.5 22c0-7 5-11 11.5-12" /> <circle cx="22.5" cy="9.5" r="1.9" fill="currentColor" stroke="none" /></>,
  "Operations": <><path d="M9.5 12h6l-3 4h6l-3 4h6" /> <circle cx="25" cy="22" r="1.9" fill="currentColor" stroke="none" /></>,
};

const Seal = ({ id, variant }: { id: string; variant?: string }) => (
  <span className={variant ?? 'mm-seal'}>
    <svg aria-hidden viewBox="0 0 32 32">
      {variant === 'mm-useal' ? (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
          {SEALS[id]}
        </g>
      ) : (
        <>
          <rect className="tile" height="30.8" rx="9" width="30.8" x=".6" y=".6" />
          <rect className="frame" height="24.8" rx="6.4" width="24.8" x="3.6" y="3.6" />
          <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
            {SEALS[id]}
          </g>
        </>
      )}
    </svg>
  </span>
);

/** Fixture directory, roles and departments, exactly the approved static page. TODO(wire). */
const MBR = [
 {
  "en": "Hazem Elerefy",
  "ar": "حازم العريفي",
  "unit": [
   "Company",
   "الشركة"
  ],
  "role": [
   "Owner",
   "المالك"
  ],
  "seal": "",
  "can": [
   "Everything at company level, including appointing Admins",
   "كل حاجة على مستوى الشركة، بما فيها تعيين الأدمنز"
  ],
  "lock": "owner"
 },
 {
  "en": "Sara",
  "ar": "سارة",
  "unit": [
   "Marketing",
   "التسويق"
  ],
  "role": [
   "Admin, Marketing",
   "أدمن، التسويق"
  ],
  "seal": "Marketing",
  "can": [
   "Members, tools and spend of Marketing only",
   "أعضاء وأدوات وإنفاق التسويق بس"
  ],
  "lock": "lastadmin"
 },
 {
  "en": "Omar",
  "ar": "عمر",
  "unit": [
   "Marketing",
   "التسويق"
  ],
  "role": [
   "End user",
   "مستخدم عادي"
  ],
  "seal": "Marketing",
  "can": [
   "His own tasks in Marketing",
   "مهامه هو في التسويق"
  ],
  "lock": ""
 },
 {
  "en": "Lina",
  "ar": "لينا",
  "unit": [
   "Operations",
   "العمليات"
  ],
  "role": [
   "End user",
   "مستخدم عادي"
  ],
  "seal": "Operations",
  "can": [
   "Her own tasks in Operations",
   "مهامها هي في العمليات"
  ],
  "lock": ""
 }
] as const;

const ROLES = [
 {
  "n": [
   "Owner",
   "المالك"
  ],
  "sc": [
   "Company level, above Admins",
   "مستوى الشركة، فوق الأدمنز"
  ],
  "no": [
   "No one above, within account isolation",
   "مفيش حد فوقه، في حدود عزل الحساب"
  ],
  "dashed": false
 },
 {
  "n": [
   "Admin, per department",
   "أدمن، لكل قسم"
  ],
  "sc": [
   "One department only",
   "قسم واحد بس"
  ],
  "no": [
   "Exceed an Owner limit, or act in another department",
   "يتجاوز حد المالك، أو يتحرك في قسم تاني"
  ],
  "dashed": false
 },
 {
  "n": [
   "End user",
   "المستخدم العادي"
  ],
  "sc": [
   "Their own tasks, in their department",
   "مهامه هو، في قسمه"
  ],
  "no": [
   "Grant themselves more roles or permissions",
   "يمنح نفسه أدوار أو صلاحيات أكتر"
  ],
  "dashed": false
 },
 {
  "n": [
   "Individual user",
   "الحساب الفردي"
  ],
  "sc": [
   "Their own individual account",
   "حسابه الفردي هو"
  ],
  "no": [
   "Act in a company account",
   "يتحرك في حساب شركة"
  ],
  "dashed": true
 }
] as const;

const UNITS = [
 {
  "en": "Marketing",
  "ar": "التسويق",
  "seal": "Marketing",
  "admin": [
   "Sara",
   "سارة"
  ],
  "tools": [
   "Public research, campaign plan, content calendar, post drafting",
   "بحث عام، خطة حملة، تقويم محتوى، صياغة منشورات"
  ]
 },
 {
  "en": "Operations",
  "ar": "العمليات",
  "seal": "Operations",
  "admin": [
   "Not appointed yet",
   "مش متعيّن لسه"
  ],
  "tools": [
   "None enabled yet",
   "مفيش أدوات مفعّلة لسه"
  ]
 }
] as const;

const AUDIT0 = [
  { what: ['appointed Sara as Admin of Marketing', 'عيّن سارة أدمن لقسم التسويق'], when: ['12 Nov 2026', '١٢ نوفمبر ٢٠٢٦'], who: ['Hazem', 'حازم'] },
  { what: ['invited Omar to Marketing', 'وجّهت دعوة لعمر ينضم للتسويق'], when: ['18 Nov 2026', '١٨ نوفمبر ٢٠٢٦'], who: ['Sara', 'سارة'] },
  { what: ['set the allowed tools of the Marketing agent', 'حددت الأدوات المسموحة لوكيل التسويق'], when: ['20 Nov 2026', '٢٠ نوفمبر ٢٠٢٦'], who: ['Sara', 'سارة'] },
] as const;

type AuditEntry = { what: [string, string]; when: [string, string]; who: [string, string] };

const AzzarMembers = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const fill = (key: string, r: Record<string, string>) => {
    let s = t(key);
    for (const k of Object.keys(r)) s = s.split(`{${k}}`).join(r[k]);
    return s;
  };

  const [invited, setInvited] = useState<string[]>([]);
  const [audit, setAudit] = useState<AuditEntry[]>([...AUDIT0] as AuditEntry[]);
  const [confirmIdx, setConfirmIdx] = useState(-1);
  const [promoted, setPromoted] = useState<Record<number, boolean>>({});
  const [email, setEmail] = useState('');
  const [invErr, setInvErr] = useState(false);
  const [toast, setToast] = useState('');

  const fire = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const invite = () => {
    const v = email.trim();
    if (!v || !v.includes('@')) {
      setInvErr(true);
      return;
    }
    setInvErr(false);
    setInvited([...invited, v]);
    setEmail('');
    setAudit([
      { what: [fill('mb.auditInvite', { e: v }), fill('mb.auditInvite', { e: v })], who: [t('mb.you'), t('mb.you')], when: [t('mb.justNow'), t('mb.justNow')] },
      ...audit,
    ]);
  };

  const confirmChange = (i: number) => {
    const m = MBR[i];
    const r = { n: pick([m.en, m.ar]), d: pick(m.unit) };
    setPromoted({ ...promoted, [i]: true });
    setAudit([
      {
        what: [fill('mb.auditRole', { d: m.unit[0], n: m.en }), fill('mb.auditRole', { d: m.unit[1], n: m.ar })],
        when: [t('mb.justNow'), t('mb.justNow')],
        who: [t('mb.you'), t('mb.you')],
      },
      ...audit,
    ]);
    setConfirmIdx(-1);
    fire(fill('mb.applied', r));
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="mm">
          <header className="mm-head">
            <div className="mm-hrow">
              <h1 className="mm-title">{t('mb.title')}</h1>
            </div>
          </header>
          <div className="mm-main">
            <section className="mm-dir">
              <div className="mm-dir-h">
                <span className="mm-sec-t">{t('mb.dirT')}</span>
                <span className="mm-count">{fill('mb.memberCount', { n: dg(MBR.length, ar) })}</span>
              </div>
              <div className="mm-rows">
                {MBR.map((m, i) => {
                  const role = promoted[i] ? ([`Admin, ${m.unit[0]}`, `أدمن، ${m.unit[1]}`] as const) : m.role;
                  return (
                    <div className="mm-row" key={m.en}>
                      <span className="mm-ava">{pick([m.en, m.ar]).charAt(0)}</span>
                      <div style={{ minWidth: 0 }}>
                        <div className="mm-who">
                          <span className="mm-name">{pick([m.en, m.ar])}</span>
                          <span className="mm-unit">
                            {'seal' in m && m.seal ? <Seal id={m.seal} variant="mm-useal" /> : null}
                            {pick(m.unit)}
                          </span>
                          <span className="ds-badge">{pick(role)}</span>
                        </div>
                        <p className="mm-can">
                          <b>{t('mb.scopeT')}:</b> {pick(m.can)}
                        </p>
                        <div className="mm-act">
                          {m.lock === 'owner' ? <p className="mm-lock">{t('mb.lockOwner')}</p> : null}
                          {m.lock === 'lastadmin' && !promoted[i] ? <p className="mm-lock">{t('mb.lockAdmin')}</p> : null}
                          {m.lock !== 'owner' && m.lock !== 'lastadmin' && !promoted[i] ? (
                            <button className="mm-link" onClick={() => setConfirmIdx(i)} type="button">
                              {t('mb.change')}
                            </button>
                          ) : null}
                          {promoted[i] ? <span className="ds-badge ds-badge--success">{t('mb.confirm')}</span> : null}
                        </div>
                        {confirmIdx === i ? (
                          <div className="mm-confirm">
                            <div className="tk-edge">
                              <div className="tk-edge-in">
                                <p className="pg-strong" style={{ margin: '0 0 4px' }}>
                                  {fill('mb.confirmQ', { d: pick(m.unit), n: pick([m.en, m.ar]) })}
                                </p>
                                <p className="pg-meta" style={{ margin: 0 }}>
                                  {t('mb.confirmB')}
                                </p>
                                <div className="tk-btnrow">
                                  <button className="ds-btn" onClick={() => confirmChange(i)} style={{ height: 38, padding: '0 18px' }} type="button">
                                    {t('mb.confirm')}
                                  </button>
                                  <button className="ds-btn--ghost" onClick={() => setConfirmIdx(-1)} style={{ height: 38, padding: '0 18px' }} type="button">
                                    {t('mb.cancel')}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
            <div className="mm-rail">
              <section className="mm-card">
                <div className="mm-card-h">
                  <span className="mm-sec-t">{t('mb.inviteT')}</span>
                  <span className="mm-count">
                    {invited.length > 0 ? `${dg(invited.length, ar)} ${t('mb.waiting')}` : ''}
                  </span>
                </div>
                <div className="mm-invrow">
                  <input
                    className="ds-input"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('mb.invitePh')}
                    type="email"
                    value={email}
                  />
                  <button className="ds-btn" onClick={invite} type="button">
                    <span>{t('mb.inviteBtn')}</span>
                  </button>
                </div>
                {invErr ? <div className="tk-err">{t('mb.inviteErr')}</div> : null}
                <div className="mm-pending">
                  {invited.map((em) => (
                    <div className="mm-pend" key={em}>
                      <span className="mm-a-ic">@</span>
                      <div style={{ minWidth: 0 }}>
                        <b dir="ltr">{em}</b>
                        <br />
                        <span>{t('mb.invitedNote')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section className="mm-card">
                <div className="mm-card-h">
                  <span className="mm-sec-t">{t('mb.auditT')}</span>
                </div>
                <p className="mm-note">{t('mb.auditNote')}</p>
                <div className="mm-audit">
                  {audit.slice(0, 6).map((a, i) => (
                    <div className="mm-a" key={i}>
                      <span className="mm-a-ic">{pick(a.who).charAt(0)}</span>
                      <div style={{ minWidth: 0 }}>
                        <div className="mm-a-t">
                          {pick(a.who)} {pick(a.what)}
                        </div>
                        <div className="mm-a-w">{pick(a.when)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
          <section className="mm-roles">
            <div className="mm-roles-h">
              <span className="mm-sec-t">{t('mb.rolesT')}</span>
            </div>
            <div className="mm-rolegrid">
              {ROLES.map((r, i) => (
                <article className={`mm-role${'dashed' in r && r.dashed ? ' dashed' : ''}`} key={i}>
                  <div className="mm-role-n">{dg(`0${i + 1}`, ar)}</div>
                  <div className="mm-role-t">{pick(r.n)}</div>
                  {'dashed' in r && r.dashed ? <div className="mm-role-x">{t('mb.extT')}</div> : null}
                  <p>
                    <b>{t('mb.scopeT')}:</b> {pick(r.sc)}
                  </p>
                  <p>
                    <b>{t('mb.cannotT')}:</b> {pick(r.no)}
                  </p>
                </article>
              ))}
            </div>
            <p className="mm-note">{t('mb.rolesNote')}</p>
          </section>
          <section className="mm-units">
            <div className="mm-card-h">
              <span className="mm-sec-t">{t('mb.unitsT')}</span>
            </div>
            <div className="mm-unitgrid">
              {UNITS.map((u) => (
                <article className="mm-unit-c" key={u.en}>
                  <Seal id={u.seal} variant="mm-useal2" />
                  <div style={{ minWidth: 0 }}>
                    <h3 className="mm-unit-n">{pick([u.en, u.ar])}</h3>
                    <div className="mm-kv">
                      <i>{t('mb.adminL')}</i>
                      <b>{pick(u.admin)}</b>
                    </div>
                    <div className="mm-kv" style={{ marginTop: 8 }}>
                      <i>{t('mb.toolsL')}</i>
                      <b>{pick(u.tools)}</b>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mm-note">{t('mb.unitsNote')}</p>
          </section>
          <section className="mm-over">
            <span className="mm-sec-t">{t('mb.oversightT')}</span>
            <p>{t('mb.oversightB')}</p>
          </section>
        </div>
      </div>
      <div className={`ds-toast${toast ? ' show' : ''}`} role="status">
        {toast}
      </div>
    </div>
  );
});

AzzarMembers.displayName = 'AzzarMembers';

export default AzzarMembers;
