'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire rows). */
const L = {
  "h1": ["Audit log", "سجل التدقيق"],
  "sub": ["Every action in the workspace: who, what, where from, and when.", "كل إجراء في مساحة العمل: من، ماذا، من أين، ومتى."],
  "fAll": ["All actors", "كل الفاعلين"],
  "fMe": ["Hazem", "حازم"],
  "fAgents": ["Agents", "الوكلاء"],
  "fApi": ["API", "API"],
  "cActor": ["Actor", "الفاعل"],
  "cAction": ["Action", "الإجراء"],
  "cTarget": ["Target", "الهدف"],
  "cChan": ["Channel", "القناة"],
  "cWhen": ["When", "متى"],
  "a1": ["Approved a task", "وافق على مهمة"],
  "a2": ["Routed a task", "وجّه مهمة"],
  "a3": ["Changed a spend limit", "غيّر حد إنفاق"],
  "a4": ["Created an API key", "أنشأ مفتاح API"],
  "a5": ["Installed an agent", "ثبّت وكيلًا"],
  "a6": ["Changed a member role", "غيّر دور عضو"],
  "g1": ["Ramadan campaign plan", "خطة حملة رمضان"],
  "g2": ["Weekly content calendar, April", "تقويم المحتوى الأسبوعي، أبريل"],
  "g3": ["Finance, monthly", "المالية، شهري"],
  "g4": ["Production key", "مفتاح الإنتاج"],
  "g5": ["Research Specialist", "أخصائي البحث"],
  "g6": ["Sara, to admin", "سارة، إلى أدمن"],
  "chWeb": ["Web", "الويب"],
  "chAg": ["Agent", "وكيل"],
  "chApi": ["API", "API"],
  "w1": ["Today, 2:14 PM", "اليوم، ٢:١٤ م"],
  "w2": ["Today, 2:14 PM", "اليوم، ٢:١٤ م"],
  "w3": ["Today, 11:02 AM", "اليوم، ١١:٠٢ ص"],
  "w4": ["Yesterday, 6:40 PM", "أمس، ٦:٤٠ م"],
  "w5": ["Yesterday, 1:20 PM", "أمس، ١:٢٠ م"],
  "w6": ["2 days ago", "منذ يومين"],
  "me": ["Hazem", "حازم"],
  "mgr": ["Marketing Manager", "مدير التسويق"],
  "orc": ["AZZAR", "AZZAR"],
  "detT": ["What changed", "ما الذي تغير"],
  "detF": ["Monthly spend limit", "حد الإنفاق الشهري"],
  "detB": ["27.00 EGP", "٢٧٫٠٠ ج.م"],
  "detA": ["35.00 EGP", "٣٥٫٠٠ ج.م"],
  "before": ["Before", "قبل"],
  "after": ["After", "بعد"],
} as const;

const ROWS = [
  { a: 'me', actor: 'me', action: 'a1', ch: 'chWeb', expandable: false, target: 'g1', when: 'w1' },
  { a: 'mgr', actor: 'mgr', action: 'a2', ch: 'chAg', expandable: false, target: 'g2', when: 'w2' },
  { a: 'me', actor: 'me', action: 'a3', ch: 'chWeb', expandable: true, target: 'g3', when: 'w3' },
  { a: 'me', actor: 'me', action: 'a4', ch: 'chApi', expandable: false, target: 'g4', when: 'w4' },
  { a: 'me', actor: 'me', action: 'a5', ch: 'chWeb', expandable: false, target: 'g5', when: 'w5' },
  { a: 'me', actor: 'me', action: 'a6', ch: 'chWeb', expandable: false, target: 'g6', when: 'w6' },
] as const;

type Filter = 'all' | 'me' | 'agents' | 'chApi';

const AzzarAuditLog = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [f, setF] = useState<Filter>('all');
  const [open, setOpen] = useState(false);

  const match = (r: (typeof ROWS)[number]) => {
    if (f === 'all') return true;
    if (f === 'me') return r.a === 'me';
    if (f === 'agents') return r.a !== 'me';
    return r.ch === 'chApi';
  };

  const chips: { key: Filter; label: string }[] = [
    { key: 'all', label: pick(L.fAll) },
    { key: 'me', label: pick(L.fMe) },
    { key: 'agents', label: pick(L.fAgents) },
    { key: 'chApi', label: pick(L.fApi) },
  ];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora" style={{ minHeight: '100%' }}>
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
          <h1 className="st-h1">{pick(L.h1)} </h1>
          <p className="st-sub">{pick(L.sub)}</p>
          <div className="au-filters">
            {chips.map((c) => (
              <button className={`an-r${f === c.key ? ' on' : ''}`} key={c.key} onClick={() => setF(c.key)} type="button">
                {c.label}
              </button>
            ))}
          </div>
          <div className="au-table">
            <div className="au-row au-h">
              <span className="au-c">{pick(L.cActor)}</span>
              <span className="au-c">{pick(L.cAction)}</span>
              <span className="au-c">{pick(L.cTarget)}</span>
              <span className="au-c">{pick(L.cChan)}</span>
              <span className="au-c">{pick(L.cWhen)}</span>
            </div>
            {ROWS.filter(match).map((r) => (
              <div key={r.action} style={{ display: 'contents' }}>
                <div
                  className={`au-row${r.expandable ? ' au-x' : ''}`}
                  onClick={r.expandable ? () => setOpen(!open) : undefined}
                >
                  <span className="au-c au-actor">{pick(L[r.actor])}</span>
                  <span className="au-c">{pick(L[r.action])}</span>
                  <span className="au-c au-tg">{pick(L[r.target])}</span>
                  <span className="au-c au-ch">{pick(L[r.ch])}</span>
                  <span className="au-c au-w">{pick(L[r.when])}</span>
                </div>
                {r.expandable && open ? (
                  <div className="au-det">
                    <div className="au-det-t">{pick(L.detT)}</div>
                    <div className="au-det-r">
                      <span>{pick(L.detF)}</span>
                      <span className="au-ba">
                        <i>{pick(L.before)}</i>
                        <b>{pick(L.detB)}</b>
                      </span>
                      <span className="au-arr">
                        <svg
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.8"
                          style={{ height: 14, width: 14 }}
                          viewBox="0 0 24 24"
                        >
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                      <span className="au-ba">
                        <i>{pick(L.after)}</i>
                        <b>{pick(L.detA)}</b>
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

AzzarAuditLog.displayName = 'AzzarAuditLog';

export default AzzarAuditLog;
