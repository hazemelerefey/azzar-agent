'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { dg } from '../format';
import { StFig } from '../St';

/** Page strings from the approved static page (nt.* keys collide with notification keys, so kept local). TODO(wire). */
const L = {
  back: ['Tasks', 'المهام'],
  title: ['New task', 'مهمة جديدة'],
  idT: ['Task id', 'رقم المهمة'],
  typeT: ['Task type', 'نوع المهمة'],
  briefT: ['Brief', 'الملخص'],
  briefPh: [
    'Write what you need. For a campaign: the offer, the audience, the dates.',
    'اكتب اللي محتاجه. لحملة: العرض، الجمهور، والتواريخ.',
  ],
  briefHint: [
    'If something required is missing, AZZAR asks you for it instead of guessing.',
    'لو في حاجة مطلوبة ناقصة، أذار هيسألك عنها بدل ما يخمّن.',
  ],
  errBrief: ['Write the brief first, so the task starts with a scope.', 'اكتب الملخص الأول، عشان المهمة تبدأ بنطاق واضح.'],
  critT: ['Success criteria', 'معايير النجاح'],
  filesT: ['Brand files', 'ملفات البراند'],
  filesHint: ['Read only for this task, inside your own account.', 'تُقرأ لهذه المهمة فقط، داخل حسابك أنت.'],
  attach: ['Attach files', 'أرفق ملفات'],
  apprT: ['Extra approvals', 'موافقات إضافية'],
  apprHint: ['Checked steps pause and ask you first, even inside this task.', 'الخطوات المعلّمة تقف وتستأذنك الأول، حتى داخل المهمة.'],
  routeT: ['AZZAR routes this to:', 'أذار يوجّه المهمة إلى:'],
  routeSelf: ['AZZAR directly, an individual account has no manager', 'أذار مباشرة, الحساب الفردي بدون مدير'],
  ownerT: ['Owner', 'المسؤول'],
  langT: ['Language of the written content', 'لغة المحتوى المكتوب'],
  dueT: ['Deadline', 'الموعد النهائي'],
  dueVal: ['10 Dec 2026', '١٠ ديسمبر ٢٠٢٦'],
  required: ['Required', 'مطلوب'],
  prefilled: ['Prefilled', 'متعبّئة مسبقًا'],
  optional: ['Optional', 'اختياري'],
  none: ['None', 'لا شيء'],
  launch: ['Launch task', 'ابدأ المهمة'],
  notDo: [
    'This task will not publish anything and will not act on connected external systems, even if asked. You publish manually, outside AZZAR.',
    'المهمة دي مش هتنشر أي حاجة ومش هتنفّذ إجراء على الأنظمة الخارجية المتصلة، حتى لو اتطلب منها. النشر بيتم يدويًا، خارج أذار.',
  ],
  setupToggle: ['Show the not-ready state', 'عرض حالة الإعداد الناقص'],
  setupBack: ['Back to the form', 'ارجع للنموذج'],
  setupT: ['Setup first', 'الإعداد الأول'],
  createdT: ['Task created', 'أُنشئت المهمة'],
  createdB: [
    'AZZAR scoped it and handed it to the route below. You will be asked before any step that needs approval.',
    'أذار حدّد نطاقها وسلّمها للمسار اللي تحت. هيتم استئذانك قبل أي خطوة محتاجة موافقة.',
  ],
  openTask: ['Open the task', 'افتح المهمة'],
  another: ['Create another', 'أنشئ مهمة تانية'],
  recapType: ['Type', 'النوع'],
  recapOwner: ['Owner', 'المسؤول'],
  recapDue: ['Deadline', 'الموعد'],
  recapFiles: ['Files', 'الملفات'],
  recapAppr: ['Approvals', 'الموافقات'],
  recapRoute: ['Routes to', 'الوجهة'],
  recapLang: ['Language', 'اللغة'],
  recapPub: ['Publishes', 'النشر'],
  pubNone: ['Nothing', 'لا شيء'],
  a0: ['Web research', 'بحث الويب'],
  a1: ['Read brand files', 'قراءة ملفات البراند'],
  a2: ['Spend data', 'صرف على البيانات'],
  lang0: ['Egyptian Arabic', 'مصري'],
  lang1: ['Modern Standard Arabic', 'فصحى'],
  lang2: ['English', 'إنجليزي'],
  step0: ['Install the Marketing manager', 'ثبّت مدير التسويق'],
  step1: ['Activate the department', 'فعّل القسم'],
  step2: ['Assign a specialist', 'عيّن متخصصًا'],
} as const;

const SCRIPTS = [
  {
    ar: 'خطة حملة + مسودات منشورات',
    critAr: 'الخطة تغطي ٤ أسابيع\n٣ مسودات لكل منصة\nالمصادر موثقة',
    critEn: 'Plan covers 4 weeks\n3 post drafts per platform\nSources cited',
    en: 'Campaign plan + post drafts',
    routeAr: 'مدير التسويق, متخصصو البحث والمحتوى',
    routeEn: 'Marketing manager, research and content specialists',
  },
  {
    ar: 'بحث منافسين',
    critAr: 'مقارنة ٥ منافسين\nالأسعار بالجنيه\nالمصادر موثقة',
    critEn: '5 competitors compared\nPrices in EGP\nSources cited',
    en: 'Competitor research',
    routeAr: 'مدير التسويق, متخصص البحث',
    routeEn: 'Marketing manager, research specialist',
  },
  {
    ar: 'تقويم محتوى',
    critAr: '٣٠ يومًا مخططة\nمنشوران يوميًا\nالمسودات موسومة كمولّدة بالذكاء الاصطناعي',
    critEn: '30 days planned\n2 posts per day\nDrafts labelled AI-generated',
    en: 'Content calendar',
    routeAr: 'مدير التسويق, متخصص المحتوى',
    routeEn: 'Marketing manager, content specialist',
  },
] as const;

const OWNERS = [
  { ar: 'قسم التسويق', en: 'Marketing department' },
  { ar: 'حملة رمضان (مشروع)', en: 'Ramadan campaign (project)' },
  { ar: 'بنفسي، بدون قسم', en: 'Myself, no department' },
] as const;

const FILES: readonly (readonly [string, string])[] = [
  ['logo-v3.pdf', 'شعار-البراند.pdf'],
  ['brand-voice.docx', 'نبرة-البراند.docx'],
  ['product-photos.zip', 'صور-المنتجات.zip'],
];

const APPR: readonly (readonly [string, 'a0' | 'a1' | 'a2'])[] = [
  ['web.research', 'a0'],
  ['brand.files.read', 'a1'],
  ['data.spend', 'a2'],
];

const LANGS: readonly ('lang0' | 'lang1' | 'lang2')[] = ['lang0', 'lang1', 'lang2'];

const AzzarNewTask = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);

  const [view, setView] = useState<'created' | 'form' | 'setup'>('form');
  const [typeIdx, setTypeIdx] = useState(0);
  const [brief, setBrief] = useState('');
  const [err, setErr] = useState(false);
  const [crit, setCrit] = useState(SCRIPTS[0].critEn);
  const [critDirty, setCritDirty] = useState(false);
  const [attached, setAttached] = useState<(readonly [string, string])[]>([]);
  const [checked, setChecked] = useState<number[]>([]);
  const [ownerIdx, setOwnerIdx] = useState(0);
  const [langIdx, setLangIdx] = useState(0);

  const sc = SCRIPTS[typeIdx];
  const shownCrit = critDirty ? crit : ar ? sc.critAr : sc.critEn;
  const route = ownerIdx === 2 ? pick(L.routeSelf) : ar ? sc.routeAr : sc.routeEn;

  const chooseType = (i: number) => {
    setTypeIdx(i);
    setCritDirty(false);
  };

  const launch = () => {
    if (!brief.trim()) {
      setErr(true);
      return;
    }
    setErr(false);
    setView('created');
    window.scrollTo({ behavior: 'smooth', top: 0 });
  };

  const recap: [readonly [string, string], string][] = [
    [L.recapType, ar ? sc.ar : sc.en],
    [L.recapOwner, ar ? OWNERS[ownerIdx].ar : OWNERS[ownerIdx].en],
    [L.recapDue, pick(L.dueVal)],
    [L.recapLang, pick(L[LANGS[langIdx]])],
    [L.recapRoute, route],
    [L.recapFiles, attached.length ? attached.map((f) => pick(f)).join(', ') : pick(L.none)],
    [L.recapAppr, checked.length ? checked.map((i) => pick(L[APPR[i][1]])).join(', ') : pick(L.none)],
    [L.recapPub, pick(L.pubNone)],
  ];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="nt-wrap ds-grain" style={{ paddingTop: 32 }}>
        <Link className="nt-back" to="/tasks">
          <svg
            className="i"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            style={{ height: 13, width: 13 }}
            viewBox="0 0 24 24"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          <span>{pick(L.back)}</span>
        </Link>
        <header className="nt-head">
          <div className="nt-head-l">
            <h1 className="nt-title">{pick(L.title)}</h1>
          </div>
          <div className="nt-id">
            <span className="nt-k">{pick(L.idT)}</span>
            <b>T-109</b>
          </div>
        </header>

        {view === 'setup' ? (
          <div className="nt-setup">
            <h2>{pick(L.setupT)}</h2>
            <ul className="nt-steps">
              {[L.step0, L.step1, L.step2].map((s, i) => (
                <li key={s[0]}>
                  <b>{dg(`0${i + 1}`, ar)}</b>
                  <span>{pick(s)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {view === 'created' ? (
          <div className="nt-receipt">
            <div className="nt-receipt-h">
              <StFig id="created" size={26} />
              <h2>{pick(L.createdT)}</h2>
              <span className="nt-k">T-109</span>
            </div>
            <p className="nt-hint" style={{ margin: 0 }}>
              {pick(L.createdB)}
            </p>
            <dl className="nt-recap">
              {recap.map(([k, v]) => (
                <div key={k[0]}>
                  <dt>{pick(k)}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="nt-receipt-f">
              <Link
                className="ds-btn"
                style={{ alignItems: 'center', display: 'inline-flex', height: 42, padding: '0 20px', textDecoration: 'none' }}
                to="/task"
              >
                <span>{pick(L.openTask)}</span>
              </Link>
              <button
                className="ds-btn--ghost"
                onClick={() => {
                  setBrief('');
                  setView('form');
                }}
                style={{ height: 42, padding: '0 18px' }}
                type="button"
              >
                <span>{pick(L.another)}</span>
              </button>
            </div>
          </div>
        ) : null}

        {view === 'form' ? (
          <div>
            <section className="nt-sec nt-sec--type">
              <span className="nt-n">{dg('01', ar)}</span>
              <div className="nt-sec-b">
                <div className="nt-sec-h">
                  <h2>{pick(L.typeT)}</h2>
                </div>
                <div className="nt-types" role="radiogroup">
                  {SCRIPTS.map((t, i) => (
                    <button
                      aria-checked={i === typeIdx}
                      className="nt-type"
                      key={t.en}
                      onClick={() => chooseType(i)}
                      role="radio"
                      type="button"
                    >
                      <span className="nt-type-t">{ar ? t.ar : t.en}</span>
                      <span className="nt-type-s">{ar ? t.routeAr : t.routeEn}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <div className="nt-body">
              <div className="nt-col">
                <section className="nt-sec">
                  <span className="nt-n">{dg('02', ar)}</span>
                  <div className="nt-sec-b">
                    <div className="nt-sec-h">
                      <h2>{pick(L.briefT)}</h2>
                      <span className="nt-req">{pick(L.required)}</span>
                    </div>
                    <textarea
                      aria-label={pick(L.briefT)}
                      className="ds-textarea nt-ta"
                      onChange={(e) => {
                        setBrief(e.target.value);
                        setErr(false);
                      }}
                      placeholder={pick(L.briefPh)}
                      rows={6}
                      value={brief}
                    />
                    <p className="nt-hint">{pick(L.briefHint)}</p>
                    {err ? <p className="nt-err">{pick(L.errBrief)}</p> : null}
                  </div>
                </section>

                <section className="nt-sec">
                  <span className="nt-n">{dg('03', ar)}</span>
                  <div className="nt-sec-b">
                    <div className="nt-sec-h">
                      <h2>{pick(L.critT)}</h2>
                      <span className="nt-req nt-req--soft">{pick(L.prefilled)}</span>
                    </div>
                    <textarea
                      aria-label={pick(L.critT)}
                      className="ds-textarea nt-ta nt-ta--crit"
                      onChange={(e) => {
                        setCrit(e.target.value);
                        setCritDirty(true);
                      }}
                      rows={4}
                      value={shownCrit}
                    />
                  </div>
                </section>
              </div>

              <div className="nt-col">
                <section className="nt-sec">
                  <span className="nt-n">{dg('04', ar)}</span>
                  <div className="nt-sec-b">
                    <div className="nt-sec-h">
                      <h2>{pick(L.filesT)}</h2>
                      <span className="nt-req nt-req--soft">{pick(L.optional)}</span>
                    </div>
                    <p className="nt-hint">{pick(L.filesHint)}</p>
                    <div className="nt-files">
                      {attached.length ? (
                        attached.map((f, i) => (
                          <span className="nt-file" key={f[0]}>
                            <svg
                              className="i"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              style={{ height: 12, width: 12 }}
                              viewBox="0 0 24 24"
                            >
                              <path d="M21 12.5l-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.7 3.7 0 0 1 5.2 5.2l-8.5 8.5a1.85 1.85 0 0 1-2.6-2.6l7.8-7.8" />
                            </svg>
                            {pick(f)}
                            <button
                              aria-label={pick(L.attach)}
                              onClick={() => setAttached((a) => a.filter((_, j) => j !== i))}
                              type="button"
                            >
                              x
                            </button>
                          </span>
                        ))
                      ) : (
                        <span className="nt-hint">{pick(L.none)}</span>
                      )}
                    </div>
                    <button
                      className="ds-btn--ghost nt-attach"
                      onClick={() => setAttached([...FILES])}
                      style={{ fontSize: 12.5, height: 32 }}
                      type="button"
                    >
                      <span>{pick(L.attach)}</span>
                    </button>
                  </div>
                </section>

                <section className="nt-sec">
                  <span className="nt-n">{dg('05', ar)}</span>
                  <div className="nt-sec-b">
                    <div className="nt-sec-h">
                      <h2>{pick(L.apprT)}</h2>
                    </div>
                    <p className="nt-hint">{pick(L.apprHint)}</p>
                    <div className="nt-appr">
                      {APPR.map(([scope, key], i) => (
                        <label key={scope}>
                          <input
                            checked={checked.includes(i)}
                            onChange={(e) =>
                              setChecked((c) => (e.target.checked ? [...c, i] : c.filter((j) => j !== i)))
                            }
                            type="checkbox"
                          />
                          <span>
                            <b>{scope}</b>
                            <span>{pick(L[key])}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <section className="nt-route">
              <div className="nt-route-h">
                <span className="nt-n">{dg('06', ar)}</span>
                <h2>{pick(L.routeT)}</h2>
                <span className="nt-route-v">{route}</span>
              </div>
              <div className="nt-route-g">
                <label className="nt-field">
                  <span className="nt-k">{pick(L.ownerT)}</span>
                  <select className="ds-select" onChange={(e) => setOwnerIdx(+e.target.value)} value={ownerIdx}>
                    {OWNERS.map((o, i) => (
                      <option key={o.en} value={i}>
                        {ar ? o.ar : o.en}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="nt-field">
                  <span className="nt-k">{pick(L.langT)}</span>
                  <div className="ds-seg nt-seg" role="radiogroup">
                    {LANGS.map((k, i) => (
                      <button
                        aria-checked={i === langIdx}
                        aria-pressed={i === langIdx}
                        key={k}
                        onClick={() => setLangIdx(i)}
                        role="radio"
                        type="button"
                      >
                        {pick(L[k])}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="nt-field">
                  <span className="nt-k">{pick(L.dueT)}</span>
                  <input
                    aria-label={pick(L.dueT)}
                    className="ds-input nt-date"
                    dir={ar ? 'rtl' : 'ltr'}
                    readOnly
                    type="text"
                    value={pick(L.dueVal)}
                  />
                </label>
              </div>
            </section>

            <div className="nt-act">
              <div className="nt-act-note">
                <svg
                  className="i"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  style={{ color: 'var(--ds-text-2)', flex: 'none', height: 15, width: 15 }}
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5" />
                  <path d="M12 8h.01" />
                </svg>
                <p>{pick(L.notDo)}</p>
              </div>
              <div className="nt-act-btns">
                <button
                  className="ds-btn--ghost nt-preview"
                  onClick={() => setView('setup')}
                  style={{ fontSize: 12.5, height: 40 }}
                  type="button"
                >
                  <span>{pick(L.setupToggle)}</span>
                </button>
                <button
                  className="ds-btn"
                  onClick={launch}
                  style={{ fontSize: 14, height: 44, padding: '0 26px' }}
                  type="button"
                >
                  <span>{pick(L.launch)}</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {view !== 'form' ? (
          <div className="nt-act">
            <span style={{ flex: 1 }} />
            <button
              className="ds-btn--ghost nt-preview"
              onClick={() => setView('form')}
              style={{ fontSize: 12.5, height: 40 }}
              type="button"
            >
              <span>{pick(L.setupBack)}</span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
});

AzzarNewTask.displayName = 'AzzarNewTask';

export default AzzarNewTask;
