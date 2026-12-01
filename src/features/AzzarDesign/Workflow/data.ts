/** Data from the approved static workflow page (azzar-08). TODO(wire). */
export type WfPair = readonly [string, string];
export interface WfNode { c: number; desc: WfPair; id: string; ins: [string, WfPair, string, string?][]; name: WfPair; outs: [string, WfPair, string, string?][]; res: WfPair | null; rows: [WfPair, WfPair][]; t: string; tag: WfPair; time: WfPair; w: number; y: number; }
export interface WfPipe { cond?: string; from: [string, string]; gap: number; to: [string, string]; }
export const NODES = [{"id": "brief", "t": "brief", "c": 0, "x": 0, "y": 380, "w": 320, "name": ["Task brief", "ملخص المهمة"], "tag": ["Start", "البداية"], "desc": ["The request exactly as the owner wrote it, plus the limits that apply to it.", "الطلب زي ما صاحب الشركة كتبه، مع الحدود اللي بتنطبق عليه."], "ins": [], "outs": [["o_brief", ["Brief text", "نص الملخص"], "text"]], "rows": [[["Owner", "صاحب الطلب"], ["Hazem Elerefy", "حازم العريفي"]], [["Department", "القسم"], ["Marketing", "التسويق"]], [["Deadline", "الموعد"], ["12 Dec 2026", "١٢ ديسمبر ٢٠٢٦"]], [["Languages", "اللغات"], ["Egyptian Arabic, English", "عربية مصرية، إنجليزية"]], [["Quoted cost", "التكلفة المقدرة"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": ["Plan the Ramadan campaign and draft the posts for the week.", "خطّط حملة رمضان واكتب مسودات منشورات الأسبوع."], "time": ["0.4s", "٠٫٤ث"]}, {"id": "route", "t": "route", "c": 1, "x": 0, "y": 330, "w": 320, "name": ["Route", "التوجيه"], "tag": ["Agent", "وكيل"], "desc": ["Picks the agent and splits the brief into a research question and a file lookup.", "بيختار الوكيل وبيقسّم الملخص لسؤال بحث ورجوع للملفات."], "ins": [["in_brief", ["Brief", "الملخص"], "text"]], "outs": [["o_res", ["Question for research", "سؤال البحث"], "text"], ["o_files", ["Question for files", "سؤال الملفات"], "text"]], "rows": [[["Agent", "الوكيل"], ["Campaigns Specialist", "متخصص الحملات"]], [["Plan", "الخطة"], ["5 steps", "٥ خطوات"]], [["Approval", "الموافقة"], ["Required", "مطلوبة"]]], "res": ["Two lookups run in parallel. Costs are checked against the limit at the cost station.", "بحثين بيشتغلوا مع بعض. التكلفة بتتقارن بالحد في محطة التكلفة."], "time": ["1.1s", "١٫١ث"]}, {"id": "research", "t": "research", "c": 2, "x": 0, "y": 20, "w": 320, "name": ["Web research", "البحث على الويب"], "tag": ["Sources", "مصادر"], "desc": ["Reads public pages and returns facts with the page each one came from.", "بيقرا صفحات عامة وبيرجّع حقايق مع الصفحة اللي جت منها."], "ins": [["in_q", ["Question", "السؤال"], "text"]], "outs": [["o_f1", ["Facts for Arabic", "حقايق للعربي"], "data"], ["o_f2", ["Facts for English", "حقايق للإنجليزي"], "data"]], "rows": [[["Pages read", "صفحات اتقرت"], ["14", "١٤"]], [["Kept", "اللي اتحفظ"], ["9 facts", "٩ حقايق"]], [["Search estimate", "تقدير البحث"], ["20.00 EGP", "٢٠٫٠٠ ج.م"]]], "res": ["Ramadan evening posts get the most saves. Each fact keeps its page link.", "منشورات المسا في رمضان أكتر حاجة بتتحفظ. كل حقيقة محتفظة برابط صفحتها."], "time": ["6.2s", "٦٫٢ث"]}, {"id": "files", "t": "files", "c": 2, "x": 0, "y": 470, "w": 320, "name": ["Your files", "ملفاتك"], "tag": ["Private", "خاص"], "desc": ["Looks inside the files you shared and returns short passages. Nothing leaves your workspace.", "بيدوّر جوه الملفات اللي شاركتها وبيرجّع مقاطع قصيرة. مفيش حاجة بتطلع برا مساحتك."], "ins": [["in_q", ["Question", "السؤال"], "text"]], "outs": [["o_s1", ["Passages for Arabic", "مقاطع للعربي"], "file"], ["o_s2", ["Passages for English", "مقاطع للإنجليزي"], "file"]], "rows": [[["Files opened", "ملفات اتفتحت"], ["3", "٣"]], [["Passages", "مقاطع"], ["7", "٧"]], [["Last year offers", "عروض السنة اللي فاتت"], ["Found", "لقيناها"]]], "res": ["Brand voice guide and the 2026 price sheet.", "دليل نبرة العلامة وقايمة أسعار ٢٠٢٦."], "time": ["2.4s", "٢٫٤ث"]}, {"id": "draftAR", "t": "draft", "c": 3, "x": 0, "y": 20, "w": 320, "name": ["Draft in Arabic", "مسودة بالعربي"], "tag": ["Writing", "كتابة"], "desc": ["Writes the Egyptian Arabic post copy from the facts and passages it receives.", "بيكتب نص المنشورات بالعربي المصري من الحقايق والمقاطع."], "ins": [["in_f", ["Facts", "حقايق"], "data"], ["in_s", ["Passages", "مقاطع"], "file"], ["in_ret", ["Reviewer note", "ملاحظة المراجع"], "stop"]], "outs": [["o_d", ["Draft", "المسودة"], "draft"], ["o_cost", ["Cost report", "تقرير التكلفة"], "cost"]], "rows": [[["Posts", "منشورات"], ["7", "٧"]], [["Tone", "النبرة"], ["Warm, short", "دافية، قصيرة"]], [["Words", "كلمات"], ["412", "٤١٢"]], [["Cost estimate", "تكلفة تقديرية"], ["50.00 EGP", "٥٠٫٠٠ ج.م"]]], "res": ["\"Iftar at your table, before the call to prayer.\"", "\"الفطار على سفرتكم، قبل الأذان.\""], "time": ["9.8s", "٩٫٨ث"]}, {"id": "draftEN", "t": "draft", "c": 3, "x": 0, "y": 500, "w": 320, "name": ["Draft in English", "مسودة بالإنجليزي"], "tag": ["Writing", "كتابة"], "desc": ["Writes the English post copy from the same facts, not a translation of the Arabic.", "بيكتب نص المنشورات بالإنجليزي من نفس الحقايق، مش ترجمة للعربي."], "ins": [["in_f", ["Facts", "حقايق"], "data"], ["in_s", ["Passages", "مقاطع"], "file"], ["in_ret", ["Reviewer note", "ملاحظة المراجع"], "stop"]], "outs": [["o_d", ["Draft", "المسودة"], "draft"], ["o_cost", ["Cost report", "تقرير التكلفة"], "cost"]], "rows": [[["Posts", "منشورات"], ["7", "٧"]], [["Tone", "النبرة"], ["Warm, short", "دافية، قصيرة"]], [["Words", "كلمات"], ["388", "٣٨٨"]], [["Cost estimate", "تكلفة تقديرية"], ["50.00 EGP", "٥٠٫٠٠ ج.م"]]], "res": ["\"Iftar at your table, before the call to prayer.\"", "\"Iftar at your table, before the call to prayer.\""], "time": ["9.1s", "٩٫١ث"]}, {"id": "cost", "t": "cost", "c": 4, "x": 0, "y": 470, "w": 320, "name": ["Cost check", "فحص التكلفة"], "tag": ["Limit", "الحد"], "desc": ["Adds up every step and compares the total with the limit. Stops the flow if the limit would be passed.", "بيجمع تكلفة كل خطوة ويقارن الإجمالي بالحد. بيوقف التدفق لو الحد هيتعدّى."], "ins": [["in_ar", ["Arabic cost", "تكلفة العربي"], "cost"], ["in_en", ["English cost", "تكلفة الإنجليزي"], "cost"]], "outs": [["o_apr", ["Total to approval", "الإجمالي للموافقة"], "cost"]], "rows": [[["Spent so far", "اللي اتصرف لحد دلوقتي"], ["0.00 EGP", "٠٫٠٠ ج.م"]], [["Quoted cost", "التكلفة المقدرة"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]], [["Left", "المتبقي"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": ["Nothing spent yet. Work starts after the quote is approved.", "لسه مفيش صرف. الشغل يبدأ بعد الموافقة على المبلغ."], "time": ["0.2s", "٠٫٢ث"]}, {"id": "review", "t": "review", "c": 4, "x": 0, "y": 20, "w": 320, "name": ["Quality review", "مراجعة الجودة"], "tag": ["Agent", "وكيل"], "desc": ["Checks both drafts against the brief, the facts and the brand voice before a person sees them.", "بيقارن المسودتين بالملخص والحقايق ونبرة العلامة قبل ما أي حد يشوفهم."], "ins": [["in_ar", ["Arabic draft", "المسودة العربية"], "draft"], ["in_en", ["English draft", "المسودة الإنجليزية"], "draft"]], "outs": [["o_ar", ["Checked Arabic", "العربي بعد الفحص"], "draft"], ["o_en", ["Checked English", "الإنجليزي بعد الفحص"], "draft"]], "rows": [[["Checks passed", "فحوصات عدّت"], ["11 of 12", "١١ من ١٢"]], [["Flag", "ملاحظة"], ["1 price to confirm", "سعر محتاج تأكيد"]], [["Facts cited", "حقايق بمصدر"], ["9 of 9", "٩ من ٩"]]], "res": ["One price in post 4 matches last year. Marked for the owner.", "سعر في المنشور ٤ زي السنة اللي فاتت. اتعلّم لصاحب الطلب."], "time": ["4.6s", "٤٫٦ث"]}, {"id": "approval", "t": "approval", "c": 5, "x": 0, "y": 140, "w": 320, "name": ["Your approval", "موافقتك"], "tag": ["Person", "شخص"], "desc": ["A person decides. Nothing moves on, and nothing is published, until you approve. A rejection needs a reason.", "شخص بيقرّر. مفيش حاجة بتكمّل ولا بتتنشر قبل موافقتك. الرفض لازم له سبب."], "ins": [["in_ar", ["Arabic draft", "المسودة العربية"], "draft"], ["in_en", ["English draft", "المسودة الإنجليزية"], "draft"], ["in_cost", ["Total", "الإجمالي"], "cost"]], "outs": [["o_ar", ["Approved Arabic", "العربي المعتمد"], "ok"], ["o_en", ["Approved English", "الإنجليزي المعتمد"], "ok"], ["o_rej", ["Reason to change", "سبب التعديل"], "stop", "r"]], "rows": [[["Waiting for", "منتظر"], ["Hazem Elerefy", "حازم العريفي"]], [["Quote shown", "المبلغ المعروض"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": null, "time": ["", ""]}, {"id": "output", "t": "output", "c": 6, "x": 0, "y": 140, "w": 320, "name": ["Ready for you", "جاهز ليك"], "tag": ["Output", "الناتج"], "desc": ["Two approved drafts, saved in your workspace. AZZAR does not publish them anywhere.", "مسودتين معتمدتين، متحفظين في مساحتك. AZZAR مش بتنشرهم في أي مكان."], "ins": [["in_ar", ["Approved Arabic", "العربي المعتمد"], "ok"], ["in_en", ["Approved English", "الإنجليزي المعتمد"], "ok"]], "outs": [], "rows": [[["Drafts", "مسودات"], ["2", "٢"]], [["Saved to", "اتحفظ في"], ["Task files", "ملفات المهمة"]], [["Published", "منشور"], ["Nothing", "لا شيء"]]], "res": ["You copy the posts out yourself.", "انت اللي بتنسخ المنشورات بنفسك."], "time": ["0.3s", "٠٫٣ث"]}, {"id": "ret", "t": "ret", "c": 3, "x": 0, "y": 910, "w": 320, "name": ["Back to drafting", "رجوع للكتابة"], "tag": ["Loop", "حلقة"], "desc": ["If you reject, your reason goes to both writers and they redraft. Costs still count against the limit.", "لو رفضت، سببك بيروح للكاتبين وبيعيدوا الكتابة. التكلفة لسه بتتحسب على الحد."], "ins": [["in_rej", ["Your reason", "سببك"], "stop", "r"]], "outs": [["o_ar", ["Note for Arabic", "ملاحظة للعربي"], "stop", "l"], ["o_en", ["Note for English", "ملاحظة للإنجليزي"], "stop", "l"]], "rows": [[["Used when", "بيشتغل لما"], ["You reject", "ترفض"]], [["Redraft cost", "تكلفة الإعادة"], ["Counts to limit", "بتتحسب على الحد"]]], "res": null, "time": ["1.0s", "١٫٠ث"]}] as unknown as WfNode[];
export const PIPES = [{"from": ["brief", "o_brief"], "to": ["route", "in_brief"], "gap": 0}, {"from": ["route", "o_res"], "to": ["research", "in_q"], "gap": 1}, {"from": ["route", "o_files"], "to": ["files", "in_q"], "gap": 1}, {"from": ["research", "o_f1"], "to": ["draftAR", "in_f"], "gap": 2}, {"from": ["research", "o_f2"], "to": ["draftEN", "in_f"], "gap": 2}, {"from": ["files", "o_s1"], "to": ["draftAR", "in_s"], "gap": 2}, {"from": ["files", "o_s2"], "to": ["draftEN", "in_s"], "gap": 2}, {"from": ["draftAR", "o_d"], "to": ["review", "in_ar"], "gap": 3}, {"from": ["draftEN", "o_d"], "to": ["review", "in_en"], "gap": 3}, {"from": ["draftAR", "o_cost"], "to": ["cost", "in_ar"], "gap": 3}, {"from": ["draftEN", "o_cost"], "to": ["cost", "in_en"], "gap": 3}, {"from": ["review", "o_ar"], "to": ["approval", "in_ar"], "gap": 4}, {"from": ["review", "o_en"], "to": ["approval", "in_en"], "gap": 4}, {"from": ["cost", "o_apr"], "to": ["approval", "in_cost"], "gap": 4}, {"from": ["approval", "o_ar"], "to": ["output", "in_ar"], "gap": 5, "cond": "ap"}, {"from": ["approval", "o_en"], "to": ["output", "in_en"], "gap": 5, "cond": "ap"}, {"from": ["approval", "o_rej"], "to": ["ret", "in_rej"], "gap": 5, "cond": "rj"}, {"from": ["ret", "o_ar"], "to": ["draftAR", "in_ret"], "gap": 2, "cond": "rj"}, {"from": ["ret", "o_en"], "to": ["draftEN", "in_ret"], "gap": 2, "cond": "rj"}] as unknown as WfPipe[];
export const LEG = ["text", "data", "file", "draft", "cost", "ok", "stop"] as const;
export const L = {
 "wf.back": [
  "Task",
  "المهمة"
 ],
 "wf.title": [
  "Task workflow",
  "مسار المهمة"
 ],
 "wf.name": [
  "Ramadan campaign plan and post drafts",
  "خطة حملة رمضان ومسودات المنشورات"
 ],
 "wf.s.done": [
  "Done",
  "تمّت"
 ],
 "wf.s.run": [
  "Running",
  "شغّالة"
 ],
 "wf.s.hold": [
  "Waiting for you",
  "منتظرة موافقتك"
 ],
 "wf.s.stop": [
  "Stopped",
  "واقفة"
 ],
 "wf.s.wait": [
  "Not started",
  "لسه"
 ],
 "wf.c.text": [
  "Text",
  "نص"
 ],
 "wf.c.data": [
  "Facts",
  "حقايق"
 ],
 "wf.c.file": [
  "Passages",
  "مقاطع"
 ],
 "wf.c.draft": [
  "Drafts",
  "مسودات"
 ],
 "wf.c.cost": [
  "Cost",
  "تكلفة"
 ],
 "wf.c.ok": [
  "Approved",
  "معتمد"
 ],
 "wf.c.stop": [
  "Change request",
  "طلب تعديل"
 ],
 "wf.ask": [
  "Review both drafts. Approve to release them to your workspace, or reject with a reason.",
  "راجع المسودتين. وافق عشان يتحفظوا في مساحتك، أو ارفض وكتب السبب."
 ],
 "wf.reasonPh": [
  "What should change?",
  "إيه اللي يتغيّر؟"
 ],
 "wf.reasonErr": [
  "A reason is required to reject.",
  "لازم تكتب سبب الرفض."
 ],
 "wf.rejConfirm": [
  "Send reason",
  "ابعت السبب"
 ],
 "wf.cancel": [
  "Cancel",
  "إلغاء"
 ],
 "wf.approve": [
  "Approve",
  "وافق"
 ],
 "wf.reject": [
  "Reject",
  "ارفض"
 ],
 "wf.apprDone": [
  "Approved by you. Drafts released to your workspace. Nothing was published.",
  "وافقت. المسودات اتحفظت في مساحتك. مفيش حاجة اتنشرت."
 ],
 "wf.rejDone": [
  "Rejected with your reason. Both writers are redrafting.",
  "رفضت وكتبت السبب. الكاتبين بيعيدوا الكتابة."
 ],
 "wf.waited": [
  "now",
  "دلوقتي"
 ],
 "wf.close": [
  "Close",
  "إغلاق"
 ],
 "wf.inputs": [
  "Inputs",
  "المدخلات"
 ],
 "wf.outputs": [
  "Outputs",
  "المخرجات"
 ],
 "wf.none": [
  "None",
  "مفيش"
 ],
 "wf.state": [
  "State",
  "الحالة"
 ],
 "wf.stRun": [
  "Running",
  "شغّال"
 ],
 "wf.stHold": [
  "Waiting for your approval",
  "منتظر موافقتك"
 ],
 "wf.stRej": [
  "Rejected, redrafting",
  "مرفوض، بيعيد الكتابة"
 ],
 "wf.stOut": [
  "Done, ready for you",
  "تمّ، جاهز ليك"
 ],
 "wf.toastOk": [
  "Approved. Nothing was published.",
  "تمت الموافقة. مفيش حاجة اتنشرت."
 ],
 "wf.replay": [
  "Replay",
  "أعد التشغيل"
 ],
 "wf.reset": [
  "Reset",
  "رجّع"
 ],
 "wf.fit": [
  "Fit",
  "يناسب"
 ],
 "wf.zin": [
  "Zoom in",
  "تكبير"
 ],
 "wf.zout": [
  "Zoom out",
  "تصغير"
 ],
 "wf.nowHold": [
  "Your turn",
  "دورك"
 ],
 "wf.nowRun": [
  "Running",
  "شغّالة"
 ],
 "wf.home": [
  "Start",
  "البداية"
 ],
 "wf.hint": [
  "Click a station to open it. Arrow keys walk the path. Esc closes.",
  "اضغط على محطة تفتحها. الأسهم تمشي على المسار. Esc بتقفل."
 ],
 "wf.stations": [
  "Stations",
  "المحطات"
 ],
 "wf.legend": [
  "Pipes",
  "المواسير"
 ],
 "wf.nv": [
  "Map",
  "الخريطة"
 ],
 "wf.v.fb": [
  "Facebook post",
  "منشور فيسبوك"
 ],
 "wf.v.ig": [
  "Instagram post",
  "منشور إنستجرام"
 ],
 "wf.v.mail": [
  "Email",
  "إيميل"
 ],
 "wf.v.rep": [
  "Report",
  "تقرير"
 ],
 "wf.pvnote": [
  "The finished result. A person publishes it. AZZAR never does.",
  "الناتج النهائي. شخص هو اللي بينشره. AZZAR مش بتنشر."
 ],
 "wf.prev": [
  "Previous",
  "السابق"
 ],
 "wf.next": [
  "Next",
  "التالي"
 ],
 "wf.path": [
  "Stations",
  "محطات"
 ]
} as const;
export type WfKey = keyof typeof L;
