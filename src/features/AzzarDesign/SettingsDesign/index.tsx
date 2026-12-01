'use client';

import '../azzar-ds.css';

import { memo, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** Page strings from the approved static page (st.* keys collide with status strings, so kept local). TODO(wire). */
const L = {
  title: ['Settings', 'الإعدادات'],
  langT: ['Interface language', 'لغة الواجهة'],
  langB: [
    'The interface, buttons, menus and system messages is available in Arabic and English, and you choose. The Arabic interface displays right to left. The interface never switches language on its own, and written content is supported in Egyptian Arabic, Modern Standard Arabic and English.',
    'الواجهة، أزرار وقوائم ورسائل النظام، متاحة بالعربي والإنجليزي، وإنت اللي بتختار. الواجهة العربية بتتعرض من اليمين للشمال. الواجهة مبتغيّرش لغتها من نفسها، والمحتوى المكتوب مدعوم بالمصري والفصحى والإنجليزي.',
  ],
  enDir: ['Left to right', 'من اليسار إلى اليمين'],
  arDir: ['Right to left', 'من اليمين إلى اليسار'],
  cur: ['Current choice', 'الاختيار الحالي'],
  save: ['Save language', 'احفظ اللغة'],
  saved: ['Saved.', 'اتحفظت.'],
  chgT: ['What the switch changes', 'ما الذي يتغير عند التبديل'],
  chg1T: ['Direction', 'الاتجاه'],
  chg1B: ['Every page flips to right to left, including the sidebar, tables and forms.', 'كل صفحة تنقلب من اليمين إلى اليسار، بما في ذلك الشريط الجانبي والجداول والنماذج.'],
  chg2T: ['Remembered', 'محفوظ'],
  chg2B: ['The choice is saved for this account on this device and applied before the page paints.', 'يُحفظ الاختيار لهذا الحساب على هذا الجهاز ويُطبق قبل ظهور الصفحة.'],
  chg3T: ['Written content', 'المحتوى المكتوب'],
  chg3B: ['The language of written content is chosen per task, on the New task page.', 'لغة المحتوى المكتوب تُختار لكل مهمة، من صفحة مهمة جديدة.'],
  accountT: ['Account', 'الحساب'],
  accType: ['Account type', 'نوع الحساب'],
  accTypeV: ['Company account', 'حساب شركة'],
  accRole: ['Role', 'الدور'],
  accRoleV: ['Owner', 'المالك'],
  readOnly: ['read only', 'للقراءة بس'],
  ownerName: ['Hazem Elerefy', 'حازم العريفي'],
  accNote: [
    'Individual accounts are separate. Roles are managed on the Members and roles page, not here. Theme lives in the top bar of every page; both themes use the same tokens.',
    'الحسابات الفردية منفصلة. الأدوار بتتدار من صفحة الأعضاء والأدوار، مش من هنا. والثيم موجود في الشريط العلوي لكل صفحة، والثيمين بيستخدموا نفس التوكنز.',
  ],
} as const;

const AzzarSettingsDesign = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [lang, setLang] = useState(ar ? 'ar' : 'en');
  const [saved, setSaved] = useState(false);

  const apply = () => {
    i18n.changeLanguage(lang);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora">
        <div className="st-wrap">
          <div className="st">
            <header className="st-head">
              <div className="st-hrow">
                <h1 className="st-title">{pick(L.title)}</h1>
              </div>
            </header>
            <section className="st-lang">
              <div className="st-sec-h">
                <span className="st-sec-t">{pick(L.langT)}</span>
              </div>
              <p className="st-lead">{pick(L.langB)}</p>
              <div aria-label="Interface language" className="st-opts" role="radiogroup">
                <button
                  aria-checked={lang === 'en'}
                  className="st-opt"
                  onClick={() => setLang('en')}
                  role="radio"
                  type="button"
                >
                  <span className="st-opt-t">English</span>
                  <span className="st-opt-d">{pick(L.enDir)}</span>
                  <span className="st-cur">{pick(L.cur)}</span>
                </button>
                <button
                  aria-checked={lang === 'ar'}
                  className="st-opt"
                  onClick={() => setLang('ar')}
                  role="radio"
                  type="button"
                >
                  <span className="st-opt-t st-ar">العربية</span>
                  <span className="st-opt-d">{pick(L.arDir)}</span>
                  <span className="st-cur">{pick(L.cur)}</span>
                </button>
              </div>
              <div className="st-saverow">
                <button className="ds-btn" onClick={apply} style={{ height: 42, padding: '0 22px' }} type="button">
                  <span>{pick(L.save)}</span>
                </button>
                {saved ? <span className="st-saved">{pick(L.saved)}</span> : null}
              </div>
            </section>
            <section className="st-chg">
              <div className="st-sec-h">
                <span className="st-sec-t">{pick(L.chgT)}</span>
              </div>
              {[
                [L.chg1T, L.chg1B],
                [L.chg2T, L.chg2B],
                [L.chg3T, L.chg3B],
              ].map(([t, b]) => (
                <div className="st-row" key={t[0]}>
                  <b>{pick(t)}</b>
                  <p>{pick(b)}</p>
                </div>
              ))}
            </section>
            <div className="st-duo">
              <section className="st-acc">
                <div className="st-sec-h">
                  <span className="st-sec-t">{pick(L.accountT)}</span>
                </div>
                <div className="st-id">
                  <span className="st-ava">H</span>
                  <b className="st-idn">{pick(L.ownerName)}</b>
                </div>
                <div className="st-facts">
                  <div className="st-fact">
                    <span className="st-fl">{pick(L.accType)}</span>
                    <span className="st-fv">
                      <b>{pick(L.accTypeV)}</b>
                      <i>{pick(L.readOnly)}</i>
                    </span>
                  </div>
                  <div className="st-fact">
                    <span className="st-fl">{pick(L.accRole)}</span>
                    <span className="st-fv">
                      <b>{pick(L.accRoleV)}</b>
                      <i>{pick(L.readOnly)}</i>
                    </span>
                  </div>
                </div>
                <p className="st-note">{pick(L.accNote)}</p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarSettingsDesign;
