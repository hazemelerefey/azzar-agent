/**
 * Fixture data for the AzzarDesign screens, ported from the approved static
 * set (the canonical dataset: Nov spend 182.40 of 277.00; 8 tasks; 4 units).
 * TODO(wire): approved static-first (Hazem, 2026-12-01). Replace with the
 * dashboard / task / quota stores when the backend concepts exist.
 */

export interface DesignUnit {
  agents: number;
  ar: string;
  cost: number;
  en: string;
  id: string;
  limit: number;
  status: string;
  tasks: number;
}

export const UNITS: DesignUnit[] = [
  { agents: 5, ar: 'التسويق', cost: 84.1, en: 'Marketing', id: 'mkt', limit: 120, status: 'progress', tasks: 7 },
  { agents: 5, ar: 'المبيعات', cost: 40.2, en: 'Sales', id: 'sales', limit: 80, status: 'delivered', tasks: 5 },
  { agents: 5, ar: 'المالية', cost: 29.2, en: 'Finance', id: 'fin', limit: 27, status: 'approval', tasks: 4 },
  { agents: 4, ar: 'الدعم', cost: 28.9, en: 'Support', id: 'sup', limit: 50, status: 'delivered', tasks: 6 },
];

export interface DesignTask {
  agent: [string, string];
  ar: string;
  cost: number;
  dept: [string, string];
  en: string;
  id: string;
  scope: [string, string];
  st: string;
  wait?: number;
}

export const TASKS: DesignTask[] = [
  { agent: ['Campaigns Specialist', 'متخصص الحملات'], ar: 'خطة حملة رمضان ومسودات المنشورات', cost: 120, dept: ['Marketing', 'التسويق'], en: 'Ramadan campaign plan and post drafts', id: 't1', scope: ['Campaign plan, calendar and post drafts for a Cairo workshop', 'خطة حملة وتقويم ومسودات منشورات لورشة في القاهرة'], st: 'approval', wait: 26 },
  { agent: ['Research Specialist', 'متخصص البحث'], ar: 'بحث المنافسين: تطبيقات التوصيل في القاهرة', cost: 85, dept: ['Marketing', 'التسويق'], en: 'Competitor research: Cairo delivery apps', id: 't2', scope: ['Cited public research on delivery apps in Cairo', 'بحث عام موثّق عن تطبيقات التوصيل في القاهرة'], st: 'delivered' },
  { agent: ['Campaigns Specialist', 'متخصص الحملات'], ar: 'تقويم المحتوى الأسبوعي، أبريل', cost: 105, dept: ['Marketing', 'التسويق'], en: 'Weekly content calendar, April', id: 't3', scope: ['Content calendar; the week to prioritise is missing', 'تقويم محتوى؛ أسبوع الأولوية غير محدد'], st: 'input' },
  { agent: ['Finance Manager', 'مدير المالية'], ar: 'مطابقة فواتير أكتوبر', cost: 60, dept: ['Finance', 'المالية'], en: 'Invoice reconciliation, October', id: 't4', scope: ['Matching payouts to invoices', 'مطابقة المدفوعات مع الفواتير'], st: 'progress' },
  { agent: ['Sales Manager', 'مدير المبيعات'], ar: 'تقرير مبيعات سبتمبر', cost: 45, dept: ['Sales', 'المبيعات'], en: 'September sales report', id: 't5', scope: ['Monthly sales summary for the owner', 'ملخص المبيعات الشهري للمالك'], st: 'accepted' },
  { agent: ['Support Manager', 'مدير الدعم'], ar: 'ردود تراكم دعم نهاية الأسبوع', cost: 0, dept: ['Support', 'الدعم'], en: 'Weekend support backlog replies', id: 't6', scope: ['Draft replies for the weekend ticket backlog', 'صياغة ردود لتذاكر نهاية الأسبوع المتراكمة'], st: 'created' },
  { agent: ['Sales Manager', 'مدير المبيعات'], ar: 'مراجعة خط مبيعات الربع الرابع', cost: 30, dept: ['Sales', 'المبيعات'], en: 'Q4 sales pipeline review', id: 't7', scope: ['Review open deals and next steps for Q4', 'مراجعة الصفقات المفتوحة والخطوات التالية للربع الرابع'], st: 'progress' },
  { agent: ['Support Manager', 'مدير الدعم'], ar: 'تحديث الأسئلة الشائعة للأسعار الجديدة', cost: 25, dept: ['Support', 'الدعم'], en: 'FAQ update for the new pricing', id: 't8', scope: ['Update help articles with the new pricing tiers', 'تحديث مقالات المساعدة بفئات الأسعار الجديدة'], st: 'delivered' },
];

export const TOTAL_STEPS = 6;
export const STEP_OF: Record<string, number> = { t4: 2, t6: 0, t7: 2 };
