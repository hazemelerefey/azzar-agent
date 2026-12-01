'use client';

import '../azzar-ds.css';

import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { StChip } from '../St';

/** Page strings from the approved static page (short keys collide across pages, so kept local). TODO(wire). */
const L = {
  h1: ['Loading, error and empty states', 'حالات التحميل والخطأ والفراغ'],
  sub: ['The shared states every AZZAR screen uses, shown on neutral content.', 'الحالات المشتركة التي تستخدمها كل شاشات أذار، معروضة على محتوى محايد.'],
  sLoad: ['Loading', 'التحميل'],
  sErr: ['Errors', 'الأخطاء'],
  sEmpty: ['Empty states', 'الحالات الفارغة'],
  capPage: ['Page loading', 'تحميل الصفحة'],
  pageLoading: ['Loading your workspace...', 'جار تحميل مساحة عملك...'],
  capSkel: ['Task cards, skeleton', 'بطاقات المهام، هيكل'],
  capList: ['List, skeleton', 'قائمة، هيكل'],
  capBtn: ['Button, busy', 'زر مشغول'],
  checking: ['Checking...', 'جار التحقق...'],
  capProg: ['Progress, known duration', 'تقدم بمدة معلومة'],
  uploading: ['Uploading brand kit', 'جار رفع طقم الهوية'],
  pct: ['64%', '٦٤٪'],
  capField: ['Field error', 'خطأ في حقل'],
  apikey: ['OpenAI API key', 'مفتاح OpenAI'],
  keyPh: ['sk-...', 'sk-...'],
  keyErr: ['This key was rejected. Check it and try again.', 'هذا المفتاح مرفوض. راجعه وحاول مرة أخرى.'],
  capBanner: ['Banner, connection lost', 'شريط، انقطاع الاتصال'],
  banner: ['Connection lost. Showing the last saved copy.', 'النت فصل. بنعرض آخر نسخة اتسجلت.'],
  retry: ['Retry', 'أعد المحاولة'],
  capWarn: ['Warning, not blocking', 'تحذير غير مانع'],
  warn: ['Spend is over the monthly limit: Finance used 29.20 EGP of 27.00 EGP.', 'الإنفاق تعدّى الحد الشهري: المالية استخدمت ٢٩٫٢٠ ج.م من ٢٧٫٠٠ ج.م.'],
  capToast: ['Toast, save failed', 'تنبيه، فشل الحفظ'],
  showToast: ['Show toast', 'أظهر التنبيه'],
  toast: ['The draft could not be saved.', 'تعذر حفظ المسودة.'],
  toastRetry: ['Retry', 'أعد المحاولة'],
  capFull: ['Full page error', 'خطأ صفحة كاملة'],
  wentWrong: ['Something went wrong', 'حصل خطأ'],
  wentWrongD: ['We could not load this page. Your work is saved.', 'تعذر تحميل هذه الصفحة. عملك محفوظ.'],
  tryAgain: ['Try again', 'حاول مرة أخرى'],
  getHelp: ['Get help', 'اطلب المساعدة'],
  cap404: ['Page not found', 'صفحة غير موجودة'],
  nf: ['Page not found', 'الصفحة غير موجودة'],
  nfD: ['This page does not exist or was moved.', 'الصفحة دي مش موجودة أو اتنقلت.'],
  goHome: ['Go to Home', 'اذهب إلى الرئيسية'],
  capTaskSt: ['Task status, failed runs', 'حالة مهمة، تشغيلات فاشلة'],
  capEmptyBell: ['Notifications, empty', 'التنبيهات، فارغة'],
  noNotif: ['No notifications yet', 'لا تنبيهات بعد'],
  noNotifD: ['When an agent needs a decision from you, it shows here.', 'عندما يحتاج وكيل قرارًا منك، يظهر هنا.'],
  capEmptySearch: ['Search, no results', 'بحث بلا نتائج'],
  noRes: ['No results for', 'مفيش نتائج عن'],
  noResD: ['Check the spelling or try different words.', 'راجع الإملاء أو جرّب كلمات مختلفة.'],
} as const;

const Spinner = ({ big }: { big?: boolean }) => (
  <svg
    className={`i sp${big ? ' lc-spin-lg' : ''}`}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path d="M12 3a9 9 0 1 1-9 9" />
  </svg>
);

const CircleInfo = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.4v.2" />
  </svg>
);

const WifiOff = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.7"
    viewBox="0 0 24 24"
  >
    <path d="M4 4l16 16" />
    <path d="M8.5 11a7 7 0 0 1 5-1.2M12 7.5c2.2 0 4.3.8 5.9 2.1M3.6 9.6A11 11 0 0 1 7 7.7" />
    <path d="M12 16.6v.2" />
  </svg>
);

const Bell = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.6"
    viewBox="0 0 24 24"
  >
    <path d="M6 9.5a6 6 0 0 1 12 0c0 5 1.8 6.4 1.8 6.4H4.2S6 14.5 6 9.5" />
    <path d="M10 19.5a2.2 2.2 0 0 0 4 0" />
  </svg>
);

const SearchIcon = () => (
  <svg
    className="i"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.6"
    viewBox="0 0 24 24"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5L21 21" />
  </svg>
);

const AzzarStates = memo(() => {
  const { i18n } = useTranslation('design');
  const ar = i18n.language.startsWith('ar');
  const pick = (pair: readonly [string, string]) => (ar ? pair[1] : pair[0]);
  const [toast, setToast] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPct(64), 300);
    return () => clearTimeout(t);
  }, []);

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

          <h2 className="st-sec">{pick(L.sLoad)}</h2>
          <div className="st-grid">
            <div className="st-card">
              <div className="st-cap">{pick(L.capPage)}</div>
              <div className="lc-page">
                <Spinner big />
                <span>{pick(L.pageLoading)}</span>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capBtn)}</div>
              <button
                disabled
                className="ds-btn"
                style={{ alignItems: 'center', display: 'inline-flex', gap: 8, height: 40, padding: '0 18px', width: 'auto' }}
                type="button"
              >
                <Spinner />
                <span>{pick(L.checking)}</span>
              </button>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capSkel)}</div>
              <div className="lc-skelrow">
                <span className="lc-tile" />
                <span className="lc-bars">
                  <i style={{ width: '62%' }} />
                  <i style={{ width: '38%' }} />
                </span>
              </div>
              <div className="lc-skelrow">
                <span className="lc-tile" />
                <span className="lc-bars">
                  <i style={{ width: '55%' }} />
                  <i style={{ width: '30%' }} />
                </span>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capList)}</div>
              <div className="lc-lines">
                <i style={{ width: '88%' }} />
                <i style={{ width: '72%' }} />
                <i style={{ width: '80%' }} />
              </div>
            </div>
            <div className="st-card wide">
              <div className="st-cap">{pick(L.capProg)}</div>
              <div className="lc-prog">
                <span className="lc-prog-l">{pick(L.uploading)}</span>
                <span className="lc-track">
                  <i style={{ width: `${pct}%` }} />
                </span>
                <span className="lc-pct">{pct === 0 ? '0%' : pick(L.pct)}</span>
              </div>
            </div>
          </div>

          <h2 className="st-sec">{pick(L.sErr)}</h2>
          <div className="st-grid">
            <div className="st-card">
              <div className="st-cap">{pick(L.capField)}</div>
              <label className="ds-label" htmlFor="k">
                {pick(L.apikey)}
              </label>
              <input readOnly className="ds-input lc-bad" id="k" placeholder={pick(L.keyPh)} value="sk-9f2c-invalid" />
              <p className="lc-err">
                <CircleInfo />
                <span>{pick(L.keyErr)}</span>
              </p>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capBanner)}</div>
              <div className="lc-banner">
                <WifiOff />
                <span>{pick(L.banner)}</span>
                <button className="ds-btn ds-btn--quiet lc-mini" type="button">
                  {pick(L.retry)}
                </button>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capWarn)}</div>
              <div className="lc-warn">
                <CircleInfo />
                <span>{pick(L.warn)}</span>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capToast)}</div>
              <button className="ds-btn ds-btn--quiet" type="button" onClick={() => setToast((v) => !v)}>
                {pick(L.showToast)}
              </button>
              <div className={`lc-toast${toast ? ' on' : ''}`} role="status">
                <span>{pick(L.toast)}</span>
                <button className="lc-toast-r" type="button">
                  {pick(L.toastRetry)}
                </button>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capFull)}</div>
              <div className="lc-full">
                <CircleInfo />
                <b>{pick(L.wentWrong)}</b>
                <span>{pick(L.wentWrongD)}</span>
                <span className="lc-full-a">
                  <button className="ds-btn ds-btn--quiet lc-mini" type="button">
                    {pick(L.tryAgain)}
                  </button>
                  <button className="lc-link" type="button">
                    {pick(L.getHelp)}
                  </button>
                </span>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.cap404)}</div>
              <div className="lc-full">
                <CircleInfo />
                <b>{pick(L.nf)}</b>
                <span>{pick(L.nfD)}</span>
                <span className="lc-full-a">
                  <Link className="ds-btn ds-btn--quiet lc-mini" to="/home">
                    {pick(L.goHome)}
                  </Link>
                </span>
              </div>
            </div>
            <div className="st-card wide">
              <div className="st-cap">{pick(L.capTaskSt)}</div>
              <div className="lc-chips">
                <StChip id="stopped" size={15} />
                <StChip id="declined" size={15} />
              </div>
            </div>
          </div>

          <h2 className="st-sec">{pick(L.sEmpty)}</h2>
          <div className="st-grid">
            <div className="st-card">
              <div className="st-cap">{pick(L.capEmptyBell)}</div>
              <div className="lc-full">
                <Bell />
                <b>{pick(L.noNotif)}</b>
                <span>{pick(L.noNotifD)}</span>
              </div>
            </div>
            <div className="st-card">
              <div className="st-cap">{pick(L.capEmptySearch)}</div>
              <div className="lc-full">
                <SearchIcon />
                <b>
                  {pick(L.noRes)} &quot;q4 plan&quot;
                </b>
                <span>{pick(L.noResD)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default AzzarStates;
