'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Fixture help content, exactly the approved static page. TODO(wire). */
const QA = [
 {
  "q": [
   "Who do I talk to?",
   "مع من أتحدث؟"
  ],
  "a": [
   "Only AZZAR. Write what you need on Home or in a task, and AZZAR scopes it, routes it to the right department, and comes back with the answer or a delivery.",
   "AZZAR فقط. اكتب ما تحتاجه في الرئيسية أو في مهمة، وAZZAR يحدد نطاقها ويوجهها للقسم المناسب ويعود إليك بالإجابة أو التسليم."
  ]
 },
 {
  "q": [
   "What is a task?",
   "ما هي المهمة؟"
  ],
  "a": [
   "Every request becomes a task with a clear status, from Created to Accepted. You follow it, add details, and approve or reject the delivery from the task page.",
   "كل طلب يصبح مهمة لها حالة واضحة، من \"أُنشئت\" إلى \"قُبلت\". تتابعها وتضيف تفاصيل وتوافق على التسليم أو ترفضه من صفحة المهمة."
  ]
 },
 {
  "q": [
   "When am I asked to approve?",
   "متى تُطلب موافقتي؟"
  ],
  "a": [
   "On anything that spends money, leaves the company, or changes a decision. Approvals appear in your Briefing and inside the task itself.",
   "على أي شيء يصرف مالًا أو يغادر الشركة أو يغيّر قرارًا. تظهر الموافقات في الموجز وداخل المهمة نفسها."
  ]
 },
 {
  "q": [
   "How do spend limits work?",
   "كيف تعمل حدود الإنفاق؟"
  ],
  "a": [
   "Each department has a monthly limit in EGP. AZZAR stops and asks you before anything crosses it. You set the limits on the Spend limits page.",
   "لكل قسم حد شهري بالجنيه المصري. يتوقف AZZAR ويسألك قبل تجاوزه. تضبط الحدود من صفحة حدود الإنفاق."
  ]
 },
 {
  "q": [
   "Where do agents come from?",
   "من أين يأتي الوكلاء؟"
  ],
  "a": [
   "Your roster starts with AZZAR, the department managers and their specialists. You can install more from the Marketplace.",
   "يبدأ فريقك بAZZAR ومديري الأقسام ومتخصصيهم. وتقدر تثبّت المزيد من المتجر."
  ]
 }
] as const;

const LIVE = [
 {
  "k": [
   "A decision waiting for you",
   "قرار ينتظرك"
  ],
  "v": [
   "Briefing and the task page",
   "الموجز وصفحة المهمة"
  ]
 },
 {
  "k": [
   "Spend and limits",
   "الإنفاق والحدود"
  ],
  "v": [
   "Spend limits",
   "حدود الإنفاق"
  ]
 },
 {
  "k": [
   "Who is in your team",
   "من في فريقك"
  ],
  "v": [
   "My Agents and Departments",
   "وكلائي والأقسام"
  ]
 },
 {
  "k": [
   "What AZZAR remembers",
   "ما يتذكره AZZAR"
  ],
  "v": [
   "Memory",
   "الذاكرة"
  ]
 }
] as const;

const AzzarHelp = memo(() => {
  const { t, i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);

  const needle = q.trim().toLowerCase();
  const vis = QA.map((x, i) => ({ i, x })).filter(
    ({ x }) => !needle || pick(x.q).toLowerCase().includes(needle) || pick(x.a).toLowerCase().includes(needle),
  );
  const selSafe = vis.some((v) => v.i === sel) ? sel : (vis[0]?.i ?? 0);
  const current = QA[selSafe];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="ds-center ds-center--wide" style={{ margin: '0 auto', maxWidth: 1240, padding: '32px 24px 48px' }}>
        <div className="hp">
          <header className="hp-head">
            <div className="hp-hrow">
              <h1 className="hp-title">{t('hp.title')}</h1>
            </div>
            <p className="hp-sub">{t('hp.sub')}</p>
          </header>
          <div className="hp-search">
            <input
              className="ds-input"
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('hp.search')}
              type="search"
              value={q}
            />
          </div>
          <div className="hp-reader">
            <section className="hp-index">
              <div className="hp-index-h">
                <span className="hp-sec-t">{t('hp.indexT')}</span>
                <span className="hp-count">
                  {vis.length === 1 ? t('hp.count1') : t('hp.count').split('{n}').join(String(vis.length))}
                </span>
              </div>
              <div aria-label="Questions" className="hp-qlist" role="listbox">
                {vis.map(({ i, x }) => (
                  <button
                    aria-selected={i === selSafe}
                    className={`hp-q${i === selSafe ? ' on' : ''}`}
                    key={i}
                    onClick={() => setSel(i)}
                    role="option"
                    type="button"
                  >
                    {pick(x.q)}
                  </button>
                ))}
              </div>
              {vis.length === 0 ? <p className="hp-none">{t('hp.none')}</p> : null}
            </section>
            <section aria-live="polite" className="hp-sheet">
              {vis.length > 0 ? (
                <>
                  <span className="hp-tag">
                    {t('hp.qtag')} {selSafe + 1}
                  </span>
                  <h2>{pick(current.q)}</h2>
                  <p>{pick(current.a)}</p>
                </>
              ) : null}
            </section>
          </div>
          <section className="hp-esc">
            <span className="hp-esc-t">{t('hp.escT')}</span>
            <p>{t('hp.escB')}</p>
          </section>
          <section className="hp-live">
            <div className="hp-sec-h">
              <span className="hp-sec-t">{t('hp.sideT')}</span>
            </div>
            <div className="hp-tiles">
              {LIVE.map((x, i) => (
                <div className="hp-tile" key={i}>
                  <i>{pick(x.k)}</i>
                  <b>{pick(x.v)}</b>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
});

AzzarHelp.displayName = 'AzzarHelp';

export default AzzarHelp;
