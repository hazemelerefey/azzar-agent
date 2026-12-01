'use client';

import '../azzar-ds.css';

import { memo } from 'react';
import { useTranslation } from 'react-i18next';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  "h1": ["Usage and billing", "الاستخدام والفواتير"],
  "sub": ["For November 1 to November 30, 2026.", "عن الفترة من ١ إلى ٣٠ نوفمبر ٢٠٢٦."],
  "usageT": ["Usage", "الاستخدام"],
  "u1": ["Agent spend", "إنفاق الوكلاء"],
  "u1v": ["182.40 of 277.00 EGP", "١٨٢٫٤٠ من ٢٧٧٫٠٠ ج.م"],
  "u1p": ["66% of the combined limits", "٦٦٪ من الحدود المجمعة"],
  "u1n": ["Finance went over its 27.00 EGP limit by 2.20 EGP. Over-limit spend is billed at the same per-task rate.", "المالية تعدّت حدها ٢٧٫٠٠ ج.م بمقدار ٢٫٢٠ ج.م. الإنفاق فوق الحد يُحتسب بنفس سعر المهمة."],
  "u2": ["Agents installed", "الوكلاء المثبتون"],
  "u2v": ["8 of 44 roles", "٨ من ٤٤ دورًا"],
  "u2p": ["18% of the roster", "١٨٪ من القايمة"],
  "u3": ["Members", "الأعضاء"],
  "u3v": ["4", "٤"],
  "u3p": ["on the Business plan", "على خطة الأعمال"],
  "invT": ["Invoices", "الفواتير"],
  "inv1": ["November 2026", "نوفمبر ٢٠٢٦"],
  "inv2": ["October 2026", "أكتوبر ٢٠٢٦"],
  "inv3": ["September 2026", "سبتمبر ٢٠٢٦"],
  "inv1v": ["1,575.94", "١٬٥٧٥٫٩٤"],
  "inv2v": ["1,368.00", "١٬٣٦٨٫٠٠"],
  "inv3v": ["1,368.00", "١٬٣٦٨٫٠٠"],
  "paid": ["Paid", "مدفوعة"],
  "pdf": ["PDF", "PDF"],
  "planT": ["Plan", "الخطة"],
  "planN": ["Business", "الأعمال"],
  "planCur": ["current", "الحالية"],
  "planD": ["300.00 EGP per member per month, before tax", "٣٠٠٫٠٠ ج.م لكل عضو شهريًا قبل الضريبة"],
  "planM": ["4 members", "٤ أعضاء"],
  "change": ["Compare plans", "قارن الخطط"],
  "changeM": ["Change members", "غيّر الأعضاء"],
  "billT": ["Next bill, estimate", "الفاتورة القادمة، تقدير"],
  "b1": ["Base fee, 4 members", "الرسوم الأساسية، ٤ أعضاء"],
  "b1v": ["1,200.00", "١٬٢٠٠٫٠٠"],
  "b2": ["Agent spend", "إنفاق الوكلاء"],
  "b2v": ["182.40", "١٨٢٫٤٠"],
  "b3": ["VAT, 14%", "ض.ق.م، ١٤٪"],
  "b3v": ["193.54", "١٩٣٫٥٤"],
  "b4": ["Total, estimate", "الإجمالي، تقدير"],
  "b4v": ["1,575.94", "١٬٥٧٥٫٩٤"],
  "egp": ["EGP", "ج.م"],
  "billN": ["Charged to the card ending 4417 on December 1, 2026. The amount changes if members or usage change during the month.", "تُخصم من البطاقة المنتهية بـ ٤٤١٧ في ١ ديسمبر ٢٠٢٦. يتغير المبلغ إذا تغير الأعضاء أو الاستخدام خلال الشهر."],
} as const;

const AzzarBilling = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>

<div className="st-page ds-grain ds-aurora">

<div className="st-wrap">
<div className="st-brand"><span className="azzar-badge azzar-badge--lg"><svg viewBox="0 0 256 256" role="img" aria-label="AZZAR"><circle className="azz-av-bg" cx="128" cy="128" r="112"/><path className="azz-av-st" d="M80 176 C110 198 168 202 196 168 C220 138 210 96 176 78 C146 62 108 74 94 106 C84 130 90 156 106 168" fill="none" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round"/><circle className="azz-av-dot" cx="52" cy="172" r="17"/></svg></span><span className="azzar-wordmark">AZZAR</span></div>
<h1 className="st-h1"><span>{pick(L.h1)}</span> </h1>
<p className="st-sub">{pick(L.sub)}</p>
<div className="bl-grid">
 <div className="bl-col">
  <div className="bl-card"><div className="bl-ct" data-i18n="usageT">Usage</div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul">{pick(L.u1)}</span></div>
    <div className="bl-ur"><span className="bl-uv">{pick(L.u1v)}</span><span className="bl-up">{pick(L.u1p)}</span></div>
    <span className="bl-track"><i style={{ width: '66%' }} /></span>
    <p className="bl-un">{pick(L.u1n)}</p></div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul">{pick(L.u2)}</span></div>
    <div className="bl-ur"><span className="bl-uv">{pick(L.u2v)}</span><span className="bl-up">{pick(L.u2p)}</span></div>
    <span className="bl-track"><i style={{ width: '18%' }} /></span></div>
   <div className="bl-u"><div className="bl-ur"><span className="bl-ul">{pick(L.u3)}</span></div>
    <div className="bl-ur"><span className="bl-uv">{pick(L.u3v)}</span><span className="bl-up">{pick(L.u3p)}</span></div></div>
  </div>
  <div className="bl-card"><div className="bl-ct" data-i18n="invT">Invoices</div>
   <div className="bl-inv"><span>{pick(L.inv1)}</span><span className="bl-iv"><span>{pick(L.inv1v)}</span> <i>{pick(L.egp)}</i></span><span className="bl-paid">{pick(L.paid)}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ height: 14, width: 14 }}><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg><span>{pick(L.pdf)}</span></button></div>
   <div className="bl-inv"><span>{pick(L.inv2)}</span><span className="bl-iv"><span>{pick(L.inv2v)}</span> <i>{pick(L.egp)}</i></span><span className="bl-paid">{pick(L.paid)}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ height: 14, width: 14 }}><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg><span>{pick(L.pdf)}</span></button></div>
   <div className="bl-inv"><span>{pick(L.inv3)}</span><span className="bl-iv"><span>{pick(L.inv3v)}</span> <i>{pick(L.egp)}</i></span><span className="bl-paid">{pick(L.paid)}</span><button className="bl-pdf"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ height: 14, width: 14 }}><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/></svg><span>{pick(L.pdf)}</span></button></div>
  </div>
 </div>
 <div className="bl-col">
  <div className="bl-card"><div className="bl-ct" data-i18n="planT">Plan</div>
   <div className="bl-plan"><b>{pick(L.planN)}</b><span className="ds-badge">{pick(L.planCur)}</span></div>
   <p className="bl-pd">{pick(L.planD)}</p>
   <p className="bl-pm">{pick(L.planM)}</p>
   <div className="bl-pa"><button className="bl-link">{pick(L.change)}</button><button className="bl-link">{pick(L.changeM)}</button></div>
  </div>
  <div className="bl-card"><div className="bl-ct" data-i18n="billT">Next bill, estimate</div>
   <div className="bl-row"><span>{pick(L.b1)}</span><b><span>{pick(L.b1v)}</span> <i>{pick(L.egp)}</i></b></div>
   <div className="bl-row"><span>{pick(L.b2)}</span><b><span>{pick(L.b2v)}</span> <i>{pick(L.egp)}</i></b></div>
   <div className="bl-row"><span>{pick(L.b3)}</span><b><span>{pick(L.b3v)}</span> <i>{pick(L.egp)}</i></b></div>
   <div className="bl-row tot"><span>{pick(L.b4)}</span><b><span>{pick(L.b4v)}</span> <i>{pick(L.egp)}</i></b></div>
   <p className="bl-bn"><svg className="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" style={{ height: 15, width: 15 }}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18"/></svg><span>{pick(L.billN)}</span></p>
  </div>
 </div>
</div>
</div>
</div>

    </div>
  );
});

AzzarBilling.displayName = 'AzzarBilling';

export default AzzarBilling;
