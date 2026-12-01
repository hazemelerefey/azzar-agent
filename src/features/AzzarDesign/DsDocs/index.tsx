'use client';

import '../azzar-ds.css';

import { memo } from 'react';
import { useTranslation } from 'react-i18next';

import { StChip } from '../St';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['AZZAR design system', 'نظام تصميم أذار'],
  sub: ['The rules and tokens every screen follows. This page is the reference.', 'القواعد والرموز التي تتبعها كل شاشة. هذه الصفحة هي المرجع.'],
  sLogo: ['Logo', 'الشعار'],
  logoB: ['The Pearl mark is the logo. It is also the orchestrator avatar. One mark, one meaning, everywhere.', 'علامة اللؤلؤة هي الشعار، وهي أيضًا صورة المنسّق. علامة واحدة ومعنى واحد في كل مكان.'],
  sColor: ['Color', 'الألوان'],
  cBg: ['Background', 'الخلفية'],
  cSurf: ['Surface', 'السطح'],
  cLine: ['Line', 'الخط'],
  cText: ['Text', 'النص'],
  cMut: ['Muted', 'الخافت'],
  cDan: ['Danger', 'الخطر'],
  cSuc: ['Success', 'النجاح'],
  cWar: ['Warning', 'التحذير'],
  cInf: ['Info', 'المعلومة'],
  cEdge: ['Pearl edge', 'حد اللؤلؤة'],
  cEdgeN: ['The only gradient allowed in the product. Decorative, edges only.', 'التدرج الوحيد المسموح به في المنتج. زخرفي، على الحواف فقط.'],
  sType: ['Type', 'الخط'],
  tH: ['Headline, 650', 'عنوان، ٦٥٠'],
  tB: ['Body, 400', 'نص، ٤٠٠'],
  tM: ['Meta, 400 muted', 'بيانات، ٤٠٠ خافت'],
  sStatus: ['Status', 'الحالة'],
  statusN: ['Every task state is a drawn figure plus words. Never color alone.', 'كل حالة مهمة هي رسمة مرسومة مع كلمات. ليس اللون وحده أبدًا.'],
  sProv: ['AI provenance', 'إثبات الذكاء'],
  provB: ['AI-made content carries this chip: the avatar mark at 16px plus plain words. The old blue pill, sparkle and wand icons are banned.', 'المحتوى المولّد يحمل هذا الشيب: علامة الأفاتار ١٦px مع كلمات بسيطة. الـ pill الأزرق القديم وأيقونات sparkle وwand ممنوعة.'],
  sRules: ['Rules', 'القواعد'],
  r1: ['Dark only in the app. The identity pack keeps light assets for surfaces that need them.', 'داكن فقط في التطبيق. تحتفظ حزمة الهوية بأصول فاتحة للأسطح التي تحتاجها.'],
  r2: ['No gradients except the Pearl edge.', 'لا تدرجات إلا حد اللؤلؤة.'],
  r3: ['No bullet, dot or dash glyphs in rendered output or CSS markers.', 'لا نقاط ولا شرطات في النص المعروض ولا في علامات CSS.'],
  r4: ['No stock icons. Every icon is drawn in the DS stroke style.', 'لا أيقونات جاهزة. كل أيقونة مرسومة بأسلوب خط النظام.'],
  r5: ['English and Arabic, full RTL. Latin AZZAR in the interface, أذار in Arabic prose.', 'إنجليزي وعربي، RTL كامل. AZZAR لاتيني في الواجهة، وأذار في النص العربي.'],
  r6: ['Money in EGP and ج.م. Work items are Tasks, always.', 'المال بالجنيه، ج.م. عناصر العمل هي مهام دائمًا.'],
  r7: ['AI content gets the provenance chip.', 'محتوى الذكاء يأخذ شيب الإثبات.'],
  prov: ['AI-generated', 'مولّد بالذكاء'],
} as const;

const Badge = ({ size }: { size: number }) => (
  <span className="azzar-badge azzar-badge--lg" style={{ height: size, width: size }}>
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

const AzzarDsDocs = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);

  const swatches: Array<[readonly [string, string], string]> = [
    [L.cBg, 'var(--ds-bg)'],
    [L.cSurf, 'var(--ds-surface)'],
    [L.cLine, 'var(--ds-line-strong)'],
    [L.cText, 'var(--ds-text)'],
    [L.cMut, 'var(--ds-muted)'],
    [L.cDan, 'var(--ds-danger)'],
    [L.cSuc, 'var(--ds-success)'],
    [L.cWar, 'var(--ds-warning)'],
    [L.cInf, 'var(--ds-info)'],
    // Final Pearl edge stops (Hazem, msg 42629826): #bfe0ff/#e9cfff/#ffe6c2/#fff
    [L.cEdge, 'linear-gradient(90deg,#bfe0ff,#e9cfff,#ffe6c2,#fff)'],
  ];
  const statuses = ['created', 'progress', 'input', 'approval', 'delivered', 'accepted', 'declined', 'stopped'];
  const rules = [L.r1, L.r2, L.r3, L.r4, L.r5, L.r6, L.r7];

  return (
    <div className="azzar-ds" style={{ height: '100%', overflowY: 'auto', width: '100%' }}>
      <div className="st-page ds-grain ds-aurora">
        <div className="st-wrap">
          <div className="st-brand">
            <Badge size={30} />
            <span className="azzar-wordmark">AZZAR</span>
          </div>
          <h1 className="st-h1">
            <span>{pick(L.h1)}</span>{' '}
          </h1>
          <p className="st-sub">{pick(L.sub)}</p>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sLogo)}</div>
            <div className="ds-logo">
              <Badge size={44} />
              <p>{pick(L.logoB)}</p>
            </div>
          </div>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sColor)}</div>
            <div className="ds-sw">
              {swatches.map(([label, bg]) => (
                <span className="ds-swi" key={label[0]}>
                  <i style={{ background: bg }} />
                  <span>{pick(label)}</span>
                </span>
              ))}
            </div>
            <p className="ds-note">{pick(L.cEdgeN)}</p>
          </div>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sType)}</div>
            <div className="ds-type">
              <span className="ds-th">{pick(L.tH)}</span>
              <span className="ds-tb">{pick(L.tB)}</span>
              <span className="ds-tm">{pick(L.tM)}</span>
            </div>
          </div>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sStatus)}</div>
            <div className="ds-sts">
              {statuses.map((s) => (
                <StChip id={s} key={s} size={15} />
              ))}
            </div>
            <p className="ds-note">{pick(L.statusN)}</p>
          </div>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sProv)}</div>
            <div className="ds-provr">
              <span className="prov">
                <Badge size={16} />
                <span>{pick(L.prov)}</span>
              </span>
            </div>
            <p className="ds-note">{pick(L.provB)}</p>
          </div>

          <div className="ds-sec">
            <div className="ds-ct">{pick(L.sRules)}</div>
            <ol className="ds-rules">
              {rules.map((r) => (
                <li key={r[0]}>{pick(r)}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarDsDocs;
