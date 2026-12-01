'use client';

import '../azzar-ds.css';
import './ds-spendlimits.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { UNITS } from '../data';
import { dg, egp } from '../format';
import { StFig } from '../St';

/** Authority rows from the approved page. TODO(wire). */
const AUTH: [string, string][][] = [
  [
    ['Owner', 'المالك'],
    ['Yes, company level', 'أيوه، على مستوى الشركة'],
    ['No one above', 'مفيش حد فوقه'],
  ],
  [
    ['Admin, per department', 'أدمن، لكل قسم'],
    ['Yes, within the Owner limit, for their department', 'أيوه، في حدود حد المالك، لقسمه'],
    ['The Owner limit', 'حد المالك'],
  ],
  [
    ['Individual account', 'الحساب الفردي'],
    ['Yes, for their own account', 'أيوه، لحسابه هو'],
    ['No one, it is their own account', 'مفيش، ده حسابه هو'],
  ],
  [
    ['End user', 'المستخدم العادي'],
    ['No, this page is hidden from them', 'لأ، الصفحة دي مخفية عنهم'],
    ['The Admin and Owner limits', 'حدود الأدمن والمالك'],
  ],
];

const PAUSED_COST = 120;

/** Approved convD for integer percentages: digits only, the % stays ASCII. */
const nd = (v: number | string, ar: boolean) =>
  ar ? String(v).replaceAll(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : String(v);

const AzzarSpendLimits = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: [string, string]) => (ar ? pair[1] : pair[0]);

  const [cap, setCap] = useState(277);
  const [capInput, setCapInput] = useState('277.00');
  const [temp, setTemp] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [asked, setAsked] = useState(false);
  const [decOut, setDecOut] = useState('');
  const decDone = decOut !== '';

  const used = UNITS.reduce((a, u) => a + u.cost, 0);
  const left = cap - used;
  const pct = cap > 0 ? Math.round((used / cap) * 100) : 0;
  const total = Math.max(cap, used);

  const save = () => {
    const v = Number.parseFloat(capInput.replaceAll(/[^0-9.]/g, ''));
    if (Number.isNaN(v) || v <= 0) return;
    setCap(v);
    setSaveMsg(t('sp.saved') + (temp ? ` ${t('sp.temp')}.` : ''));
  };

  return (
    <div className="ds-center ds-center--wide">
      <div className="sp-wrap">
        <Link className="sp-back" to="/dashboard">
          <svg
            className="i bk-ic"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            style={{ height: 13, width: 13 }}
            viewBox="0 0 24 24"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          <span>{t('sp.back')}</span>
        </Link>
        <header className="sp-head">
          <div className="sp-head-l">
            <h1 className="sp-title">{t('sp.title')}</h1>
          </div>
          <span className="sp-cycle">{t('sp.cycle')}</span>
        </header>
        <section aria-label="cycle totals" className="sp-stat">
          <div className="sp-stat-c">
            <span className="sp-k">{t('sp.cap')}</span>
            <span className="sp-v" id="vCap">
              {dg(cap.toFixed(2), ar)}
              <i>{t('sp.egp')}</i>
            </span>
          </div>
          <div className="sp-stat-c">
            <span className="sp-k">{t('sp.used')}</span>
            <span className="sp-v" id="vUsed">
              {dg(used.toFixed(2), ar)}
              <i>{t('sp.egp')}</i>
            </span>
          </div>
          <div className="sp-stat-c">
            <span className="sp-k">{t('sp.left')}</span>
            <span className="sp-v" id="vLeft">
              {dg(Math.max(left, 0).toFixed(2), ar)}
              <i>{t('sp.egp')}</i>
            </span>
          </div>
          <div className="sp-stat-c sp-stat-c--pct">
            <span className="sp-k">{t('sp.pct')}</span>
            <span className="sp-v" id="vPct">
              {nd(pct, ar)}
              <i>%</i>
            </span>
          </div>
        </section>
        <section className="sp-band">
          <div className="sp-band-h">
            <h2>{t('sp.barTitle')}</h2>
            <div className="sp-legend">
              <span className="sp-lg">
                <i className="sp-sw sp-sw--ink" />
                <span>{t('sp.legendSpent')}</span>
              </span>
              <span className="sp-lg">
                <i className="sp-sw sp-sw--open" />
                <span>{t('sp.legendLeft')}</span>
              </span>
            </div>
          </div>
          <div aria-label="spend against limit" className="sp-bar" id="bar" role="img">
            {used > cap ? (
              <span style={{ background: 'var(--ds-danger)', width: '100%' }} />
            ) : (
              <>
                {UNITS.map((u, i) => (
                  <span
                    key={u.id}
                    style={{
                      background: i % 2 ? 'var(--ds-text-2)' : 'var(--ds-text)',
                      width: `${(u.cost / total) * 100}%`,
                    }}
                  />
                ))}
                <span className="sp-rem" style={{ width: `${(Math.max(cap - used, 0) / total) * 100}%` }} />
              </>
            )}
          </div>
          <div className="sp-scale">
            <span>0</span>
            <span id="scaleCap">{dg(cap.toFixed(2), ar)}</span>
          </div>
          <div className="sp-seg-list" id="segs">
            {UNITS.map((u, i) => (
              <div className="sp-seg" key={u.id}>
                <b style={{ background: i % 2 ? 'var(--ds-text-2)' : 'var(--ds-text)' }} />
                <span>{pick([u.en, u.ar])}</span>
                <span className="sp-amt">{egp(u.cost, ar)}</span>
                <span className="sp-pct">{nd(cap > 0 ? Math.round((u.cost / cap) * 100) : 0, ar)}%</span>
              </div>
            ))}
            <div className="sp-seg is-rem">
              <b />
              <span>{t('sp.remaining')}</span>
              <span className="sp-amt">{egp(Math.max(left, 0), ar)}</span>
              <span className="sp-pct">{nd(cap > 0 ? Math.round((Math.max(left, 0) / cap) * 100) : 0, ar)}%</span>
            </div>
          </div>
        </section>
        <div className="sp-grid">
          <div className="sp-col">
            <section className="sp-sec">
              <div className="sp-sec-h">
                <h2>{t('sp.costT')}</h2>
              </div>
              <table className="sp-table">
                <thead>
                  <tr>
                    <th>{t('sp.colTask')}</th>
                    <th className="sp-r">{t('sp.colCost')}</th>
                    <th>{t('sp.colStatus')}</th>
                  </tr>
                </thead>
                <tbody id="rows">
                  {UNITS.map((u) => {
                    const over = u.cost > u.limit;
                    return (
                      <tr key={u.id}>
                        <td>{pick([u.en, u.ar])}</td>
                        <td className="sp-r sp-strong">{egp(u.cost, ar)}</td>
                        <td>
                          {over ? (
                            <span style={{ color: 'var(--ds-danger)' }}>
                              {t('sp.overBy')} {egp(u.cost - u.limit, ar)}
                            </span>
                          ) : (
                            t('sp.within')
                          )}{' '}
                          <span className="sp-amt">
                            {ar ? 'من حد ' : 'of '}
                            {egp(u.limit, ar)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr>
                    <td>{t('sp.total')}</td>
                    <td className="sp-r sp-strong" id="tTotal">
                      {egp(used, ar)}
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </section>
            <section className="sp-dec" id="dec">
              <div className="sp-dec-h">
                <StFig id="approval" size={16} />
                <span>{t('sp.pausedT')}</span>
                {asked ? <span className="sp-dec-badge">{t('sp.asked')}</span> : null}
              </div>
              <div className="sp-dec-b">
                <h3>{t('sp.pausedTask')}</h3>
                <p className="sp-dec-s">
                  <b id="decCost">{egp(PAUSED_COST, ar)}</b> <span>{t('sp.costSoFar')}</span>
                </p>
                <p className="sp-dec-n">{t('sp.whoRaises')}</p>
                <div className="sp-dec-f">
                  <button
                    className="ds-btn"
                    disabled={decDone}
                    id="raise"
                    style={{ height: 40, padding: '0 18px' }}
                    type="button"
                    onClick={() => {
                      setAsked(true);
                      setDecOut(t('sp.requested'));
                    }}
                  >
                    <span>{t('sp.reqRaise')}</span>
                  </button>
                  <button
                    className="ds-btn--ghost"
                    disabled={decDone}
                    id="keep"
                    style={{ height: 40, padding: '0 18px' }}
                    type="button"
                    onClick={() => setDecOut(t('sp.kept'))}
                  >
                    <span>{t('sp.keepPaused')}</span>
                  </button>
                </div>
                {decOut ? (
                  <p className="sp-out" id="decOut">
                    {decOut}
                  </p>
                ) : null}
              </div>
            </section>
          </div>
          <div className="sp-col">
            <section className="sp-sec sp-sec--edit">
              <div className="sp-sec-h">
                <h2>{t('sp.setT')}</h2>
              </div>
              <label className="sp-field">
                <span className="sp-k">{t('sp.limitL')}</span>
                <input
                  className="ds-input sp-input"
                  dir="ltr"
                  id="capIn"
                  inputMode="decimal"
                  type="text"
                  value={capInput}
                  onChange={(e) => setCapInput(e.target.value)}
                />
              </label>
              <div className="sp-edit-row">
                <button
                  className="ds-btn"
                  id="saveBtn"
                  style={{ height: 40, padding: '0 18px' }}
                  type="button"
                  onClick={save}
                >
                  <span>{t('sp.save')}</span>
                </button>
                <label className="sp-check">
                  <input checked={temp} id="temp" type="checkbox" onChange={(e) => setTemp(e.target.checked)} />
                  <span>{t('sp.temp')}</span>
                </label>
              </div>
              {saveMsg ? (
                <p className="sp-msg" id="saveMsg">
                  {saveMsg}
                </p>
              ) : null}
              {left < 0 ? (
                <p className="sp-warn" id="warn">
                  {t('sp.over')}
                </p>
              ) : null}
              <p className="sp-hint">{t('sp.setHint')}</p>
            </section>
            <section className="sp-sec">
              <div className="sp-sec-h">
                <h2>{t('sp.authT')}</h2>
              </div>
              <table className="sp-table sp-table--auth">
                <thead>
                  <tr>
                    <th>{t('sp.person')}</th>
                    <th>{t('sp.authority2')}</th>
                    <th>{t('sp.cannot')}</th>
                  </tr>
                </thead>
                <tbody id="auth">
                  {AUTH.map((r, i) => (
                    <tr key={i}>
                      <td>{pick(r[0])}</td>
                      <td>{pick(r[1])}</td>
                      <td>{pick(r[2])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
            <p className="sp-audit">{t('sp.auditNote')}</p>
          </div>
        </div>
        <section className="sp-explain">
          <h2>{t('sp.explainT')}</h2>
          <p>{t('sp.explainB')}</p>
        </section>
      </div>
    </div>
  );
});

AzzarSpendLimits.displayName = 'AzzarSpendLimits';

export default AzzarSpendLimits;
