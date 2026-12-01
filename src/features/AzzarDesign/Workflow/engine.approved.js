/* eslint-disable no-undef, object-shorthand, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, no-empty, regexp/prefer-d, unicorn/prefer-at, unicorn/prefer-array-find */
var ST_FIG={"created": "<path d=\"M19.5 9.3 A8 8 0 1 1 13.4 4.1\"/>", "progress": "<circle cx=\"12\" cy=\"12\" r=\"8\" stroke-dasharray=\"4.4 2.78\" class=\"stm-crawl\"/>", "input": "<path d=\"M16.6 18.6 A8 8 0 1 0 7.4 18.6\"/><path d=\"M12 15.2 V18.4\"/>", "approval": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4.4\"/>", "delivered": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"17.7\" cy=\"6.3\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "accepted": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.2 12.3 L11 15 L16 9.2\"/>", "declined": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.6 15.4 L15.4 8.6\"/>", "stopped": "<path d=\"M19.3 15.4 A8 8 0 0 1 4.7 15.4\"/><path d=\"M4.7 8.6 A8 8 0 0 1 19.3 8.6\"/>"};
function stFig(id,size){size=size||15;return '<svg class="stm" viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ST_FIG[id]||'')+'</svg>'}
function stChip(id,size){return '<span class="stc">'+stFig(id,size)+'<span>'+I18N.t("st."+id)+'</span></span>'}

function pick(p){return I18N.ar()?p[1]:p[0]}
function egp(v){var s=v.toFixed(2);if(I18N.ar()){s=s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}).replace(/\./g,"٫")}return s+' '+(I18N.ar()?'ج.م':'EGP')}
(function(){
var W=3520,H=1500,NODES=[{"id": "brief", "t": "brief", "c": 0, "x": 0, "y": 380, "w": 320, "name": ["Task brief", "ملخص المهمة"], "tag": ["Start", "البداية"], "desc": ["The request exactly as the owner wrote it, plus the limits that apply to it.", "الطلب زي ما صاحب الشركة كتبه، مع الحدود اللي بتنطبق عليه."], "ins": [], "outs": [["o_brief", ["Brief text", "نص الملخص"], "text"]], "rows": [[["Owner", "صاحب الطلب"], ["Hazem Elerefy", "حازم العريفي"]], [["Department", "القسم"], ["Marketing", "التسويق"]], [["Deadline", "الموعد"], ["12 Dec 2026", "١٢ ديسمبر ٢٠٢٦"]], [["Languages", "اللغات"], ["Egyptian Arabic, English", "عربية مصرية، إنجليزية"]], [["Quoted cost", "التكلفة المقدرة"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": ["Plan the Ramadan campaign and draft the posts for the week.", "خطّط حملة رمضان واكتب مسودات منشورات الأسبوع."], "time": ["0.4s", "٠٫٤ث"]}, {"id": "route", "t": "route", "c": 1, "x": 0, "y": 330, "w": 320, "name": ["Route", "التوجيه"], "tag": ["Agent", "وكيل"], "desc": ["Picks the agent and splits the brief into a research question and a file lookup.", "بيختار الوكيل وبيقسّم الملخص لسؤال بحث ورجوع للملفات."], "ins": [["in_brief", ["Brief", "الملخص"], "text"]], "outs": [["o_res", ["Question for research", "سؤال البحث"], "text"], ["o_files", ["Question for files", "سؤال الملفات"], "text"]], "rows": [[["Agent", "الوكيل"], ["Campaigns Specialist", "متخصص الحملات"]], [["Plan", "الخطة"], ["5 steps", "٥ خطوات"]], [["Approval", "الموافقة"], ["Required", "مطلوبة"]]], "res": ["Two lookups run in parallel. Costs are checked against the limit at the cost station.", "بحثين بيشتغلوا مع بعض. التكلفة بتتقارن بالحد في محطة التكلفة."], "time": ["1.1s", "١٫١ث"]}, {"id": "research", "t": "research", "c": 2, "x": 0, "y": 20, "w": 320, "name": ["Web research", "البحث على الويب"], "tag": ["Sources", "مصادر"], "desc": ["Reads public pages and returns facts with the page each one came from.", "بيقرا صفحات عامة وبيرجّع حقايق مع الصفحة اللي جت منها."], "ins": [["in_q", ["Question", "السؤال"], "text"]], "outs": [["o_f1", ["Facts for Arabic", "حقايق للعربي"], "data"], ["o_f2", ["Facts for English", "حقايق للإنجليزي"], "data"]], "rows": [[["Pages read", "صفحات اتقرت"], ["14", "١٤"]], [["Kept", "اللي اتحفظ"], ["9 facts", "٩ حقايق"]], [["Search estimate", "تقدير البحث"], ["20.00 EGP", "٢٠٫٠٠ ج.م"]]], "res": ["Ramadan evening posts get the most saves. Each fact keeps its page link.", "منشورات المسا في رمضان أكتر حاجة بتتحفظ. كل حقيقة محتفظة برابط صفحتها."], "time": ["6.2s", "٦٫٢ث"]}, {"id": "files", "t": "files", "c": 2, "x": 0, "y": 470, "w": 320, "name": ["Your files", "ملفاتك"], "tag": ["Private", "خاص"], "desc": ["Looks inside the files you shared and returns short passages. Nothing leaves your workspace.", "بيدوّر جوه الملفات اللي شاركتها وبيرجّع مقاطع قصيرة. مفيش حاجة بتطلع برا مساحتك."], "ins": [["in_q", ["Question", "السؤال"], "text"]], "outs": [["o_s1", ["Passages for Arabic", "مقاطع للعربي"], "file"], ["o_s2", ["Passages for English", "مقاطع للإنجليزي"], "file"]], "rows": [[["Files opened", "ملفات اتفتحت"], ["3", "٣"]], [["Passages", "مقاطع"], ["7", "٧"]], [["Last year offers", "عروض السنة اللي فاتت"], ["Found", "لقيناها"]]], "res": ["Brand voice guide and the 2026 price sheet.", "دليل نبرة العلامة وقايمة أسعار ٢٠٢٦."], "time": ["2.4s", "٢٫٤ث"]}, {"id": "draftAR", "t": "draft", "c": 3, "x": 0, "y": 20, "w": 320, "name": ["Draft in Arabic", "مسودة بالعربي"], "tag": ["Writing", "كتابة"], "desc": ["Writes the Egyptian Arabic post copy from the facts and passages it receives.", "بيكتب نص المنشورات بالعربي المصري من الحقايق والمقاطع."], "ins": [["in_f", ["Facts", "حقايق"], "data"], ["in_s", ["Passages", "مقاطع"], "file"], ["in_ret", ["Reviewer note", "ملاحظة المراجع"], "stop"]], "outs": [["o_d", ["Draft", "المسودة"], "draft"], ["o_cost", ["Cost report", "تقرير التكلفة"], "cost"]], "rows": [[["Posts", "منشورات"], ["7", "٧"]], [["Tone", "النبرة"], ["Warm, short", "دافية، قصيرة"]], [["Words", "كلمات"], ["412", "٤١٢"]], [["Cost estimate", "تكلفة تقديرية"], ["50.00 EGP", "٥٠٫٠٠ ج.م"]]], "res": ["\"Iftar at your table, before the call to prayer.\"", "\"الفطار على سفرتكم، قبل الأذان.\""], "time": ["9.8s", "٩٫٨ث"]}, {"id": "draftEN", "t": "draft", "c": 3, "x": 0, "y": 500, "w": 320, "name": ["Draft in English", "مسودة بالإنجليزي"], "tag": ["Writing", "كتابة"], "desc": ["Writes the English post copy from the same facts, not a translation of the Arabic.", "بيكتب نص المنشورات بالإنجليزي من نفس الحقايق، مش ترجمة للعربي."], "ins": [["in_f", ["Facts", "حقايق"], "data"], ["in_s", ["Passages", "مقاطع"], "file"], ["in_ret", ["Reviewer note", "ملاحظة المراجع"], "stop"]], "outs": [["o_d", ["Draft", "المسودة"], "draft"], ["o_cost", ["Cost report", "تقرير التكلفة"], "cost"]], "rows": [[["Posts", "منشورات"], ["7", "٧"]], [["Tone", "النبرة"], ["Warm, short", "دافية، قصيرة"]], [["Words", "كلمات"], ["388", "٣٨٨"]], [["Cost estimate", "تكلفة تقديرية"], ["50.00 EGP", "٥٠٫٠٠ ج.م"]]], "res": ["\"Iftar at your table, before the call to prayer.\"", "\"Iftar at your table, before the call to prayer.\""], "time": ["9.1s", "٩٫١ث"]}, {"id": "cost", "t": "cost", "c": 4, "x": 0, "y": 470, "w": 320, "name": ["Cost check", "فحص التكلفة"], "tag": ["Limit", "الحد"], "desc": ["Adds up every step and compares the total with the limit. Stops the flow if the limit would be passed.", "بيجمع تكلفة كل خطوة ويقارن الإجمالي بالحد. بيوقف التدفق لو الحد هيتعدّى."], "ins": [["in_ar", ["Arabic cost", "تكلفة العربي"], "cost"], ["in_en", ["English cost", "تكلفة الإنجليزي"], "cost"]], "outs": [["o_apr", ["Total to approval", "الإجمالي للموافقة"], "cost"]], "rows": [[["Spent so far", "اللي اتصرف لحد دلوقتي"], ["0.00 EGP", "٠٫٠٠ ج.م"]], [["Quoted cost", "التكلفة المقدرة"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]], [["Left", "المتبقي"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": ["Nothing spent yet. Work starts after the quote is approved.", "لسه مفيش صرف. الشغل يبدأ بعد الموافقة على المبلغ."], "time": ["0.2s", "٠٫٢ث"]}, {"id": "review", "t": "review", "c": 4, "x": 0, "y": 20, "w": 320, "name": ["Quality review", "مراجعة الجودة"], "tag": ["Agent", "وكيل"], "desc": ["Checks both drafts against the brief, the facts and the brand voice before a person sees them.", "بيقارن المسودتين بالملخص والحقايق ونبرة العلامة قبل ما أي حد يشوفهم."], "ins": [["in_ar", ["Arabic draft", "المسودة العربية"], "draft"], ["in_en", ["English draft", "المسودة الإنجليزية"], "draft"]], "outs": [["o_ar", ["Checked Arabic", "العربي بعد الفحص"], "draft"], ["o_en", ["Checked English", "الإنجليزي بعد الفحص"], "draft"]], "rows": [[["Checks passed", "فحوصات عدّت"], ["11 of 12", "١١ من ١٢"]], [["Flag", "ملاحظة"], ["1 price to confirm", "سعر محتاج تأكيد"]], [["Facts cited", "حقايق بمصدر"], ["9 of 9", "٩ من ٩"]]], "res": ["One price in post 4 matches last year. Marked for the owner.", "سعر في المنشور ٤ زي السنة اللي فاتت. اتعلّم لصاحب الطلب."], "time": ["4.6s", "٤٫٦ث"]}, {"id": "approval", "t": "approval", "c": 5, "x": 0, "y": 140, "w": 320, "name": ["Your approval", "موافقتك"], "tag": ["Person", "شخص"], "desc": ["A person decides. Nothing moves on, and nothing is published, until you approve. A rejection needs a reason.", "شخص بيقرّر. مفيش حاجة بتكمّل ولا بتتنشر قبل موافقتك. الرفض لازم له سبب."], "ins": [["in_ar", ["Arabic draft", "المسودة العربية"], "draft"], ["in_en", ["English draft", "المسودة الإنجليزية"], "draft"], ["in_cost", ["Total", "الإجمالي"], "cost"]], "outs": [["o_ar", ["Approved Arabic", "العربي المعتمد"], "ok"], ["o_en", ["Approved English", "الإنجليزي المعتمد"], "ok"], ["o_rej", ["Reason to change", "سبب التعديل"], "stop", "r"]], "rows": [[["Waiting for", "منتظر"], ["Hazem Elerefy", "حازم العريفي"]], [["Quote shown", "المبلغ المعروض"], ["120.00 EGP", "١٢٠٫٠٠ ج.م"]]], "res": null, "time": ["", ""]}, {"id": "output", "t": "output", "c": 6, "x": 0, "y": 140, "w": 320, "name": ["Ready for you", "جاهز ليك"], "tag": ["Output", "الناتج"], "desc": ["Two approved drafts, saved in your workspace. AZZAR does not publish them anywhere.", "مسودتين معتمدتين، متحفظين في مساحتك. AZZAR مش بتنشرهم في أي مكان."], "ins": [["in_ar", ["Approved Arabic", "العربي المعتمد"], "ok"], ["in_en", ["Approved English", "الإنجليزي المعتمد"], "ok"]], "outs": [], "rows": [[["Drafts", "مسودات"], ["2", "٢"]], [["Saved to", "اتحفظ في"], ["Task files", "ملفات المهمة"]], [["Published", "منشور"], ["Nothing", "لا شيء"]]], "res": ["You copy the posts out yourself.", "انت اللي بتنسخ المنشورات بنفسك."], "time": ["0.3s", "٠٫٣ث"]}, {"id": "ret", "t": "ret", "c": 3, "x": 0, "y": 910, "w": 320, "name": ["Back to drafting", "رجوع للكتابة"], "tag": ["Loop", "حلقة"], "desc": ["If you reject, your reason goes to both writers and they redraft. Costs still count against the limit.", "لو رفضت، سببك بيروح للكاتبين وبيعيدوا الكتابة. التكلفة لسه بتتحسب على الحد."], "ins": [["in_rej", ["Your reason", "سببك"], "stop", "r"]], "outs": [["o_ar", ["Note for Arabic", "ملاحظة للعربي"], "stop", "l"], ["o_en", ["Note for English", "ملاحظة للإنجليزي"], "stop", "l"]], "rows": [[["Used when", "بيشتغل لما"], ["You reject", "ترفض"]], [["Redraft cost", "تكلفة الإعادة"], ["Counts to limit", "بتتحسب على الحد"]]], "res": null, "time": ["1.0s", "١٫٠ث"]}],PIPES=[{"from": ["brief", "o_brief"], "to": ["route", "in_brief"], "gap": 0}, {"from": ["route", "o_res"], "to": ["research", "in_q"], "gap": 1}, {"from": ["route", "o_files"], "to": ["files", "in_q"], "gap": 1}, {"from": ["research", "o_f1"], "to": ["draftAR", "in_f"], "gap": 2}, {"from": ["research", "o_f2"], "to": ["draftEN", "in_f"], "gap": 2}, {"from": ["files", "o_s1"], "to": ["draftAR", "in_s"], "gap": 2}, {"from": ["files", "o_s2"], "to": ["draftEN", "in_s"], "gap": 2}, {"from": ["draftAR", "o_d"], "to": ["review", "in_ar"], "gap": 3}, {"from": ["draftEN", "o_d"], "to": ["review", "in_en"], "gap": 3}, {"from": ["draftAR", "o_cost"], "to": ["cost", "in_ar"], "gap": 3}, {"from": ["draftEN", "o_cost"], "to": ["cost", "in_en"], "gap": 3}, {"from": ["review", "o_ar"], "to": ["approval", "in_ar"], "gap": 4}, {"from": ["review", "o_en"], "to": ["approval", "in_en"], "gap": 4}, {"from": ["cost", "o_apr"], "to": ["approval", "in_cost"], "gap": 4}, {"from": ["approval", "o_ar"], "to": ["output", "in_ar"], "gap": 5, "cond": "ap"}, {"from": ["approval", "o_en"], "to": ["output", "in_en"], "gap": 5, "cond": "ap"}, {"from": ["approval", "o_rej"], "to": ["ret", "in_rej"], "gap": 5, "cond": "rj"}, {"from": ["ret", "o_ar"], "to": ["draftAR", "in_ret"], "gap": 2, "cond": "rj"}, {"from": ["ret", "o_en"], "to": ["draftEN", "in_ret"], "gap": 2, "cond": "rj"}],LEG=["text", "data", "file", "draft", "cost", "ok", "stop"];
function sw(k){return '<svg class="sw" data-k="'+k+'" width="36" height="10" viewBox="0 0 36 10"><path d="M0 5H36"/></svg>'}
var RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var G={research:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',brief:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h6"/>',route:'<path d="M4 12h6M10 12l8-6M10 12l8 6M18 6v0M18 18v0"/><path d="M15 4h4v4M15 16h4v4"/>',folder:'<path d="M3 7h7l2 2h9v10H3z"/><path d="M7 13h10"/>',files:'<path d="M5 8h14v12H5z"/><path d="M8 5h8M10 2.5h4"/>',draft:'<path d="M7 3h10v14H7z"/><path d="M10 7h4M10 10h4M4 20h14"/>',cost:'<path d="M4 5h16l-6 7v7l-4-2v-5z"/>',review:'<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M8 12l3 3 5-6"/>',approval:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-5"/>',output:'<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M9 6v12"/>',ret:'<path d="M9 7L4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 5 5"/>'};
var mir=false,view={x:24,y:24,s:1},sel=null,st={},byId={},rejOpen=false,rejTxt="",timers=[],prevKey="";
var stage=$("#stage"),world=$("#world"),psvg=$("#pipes");
NODES.forEach(function(n){byId[n.id]=n;n.px=n.x;n.py=n.y;n.pm={};n.ps={};
 n.ins.forEach(function(p){n.ps[p[0]]=p[3]||"l"});n.outs.forEach(function(p){n.ps[p[0]]=p[3]||"r"});n.h=360});
var ORD=['brief','route','research','files','draftAR','draftEN','cost','review','approval','output','ret'];
function dg(n){n=String(n);return mir?n.replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]}):n}
var hov=null,lod=0;
function resetSnap(){NODES.forEach(function(n){st[n.id]="done"});st.approval="hold";st.output="wait";st.ret="wait";rejOpen=false}
resetSnap();
function sLabel(s){return I18N.t("wf.s."+s)}
function sFig(s){return stFig(s=="done"?"accepted":s=="run"?"progress":s=="hold"?"approval":s=="stop"?"stopped":"created",16)}
function port(n,p,io,sd){var flip=(io=="in"&&sd=="r")||(io=="out"&&sd=="l");
 return '<span class="pt '+sd+(flip?' fl':'')+'" data-p="'+p[0]+'" data-c="'+p[2]+'"><svg viewBox="0 0 12 14"><path d="M1 1.5L10 7L1 12.5Z"/></svg></span><span class="pl">'+pick(p[1])+'</span>'}
var outV=0;
function art(h){var P="#f3f1ea",B="#15171c";return '<svg class="art" viewBox="0 0 400 '+h+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="'+h+'" fill="'+B+'"/><circle cx="108" cy="'+(h*.4)+'" r="46" fill="'+P+'"/><circle cx="128" cy="'+(h*.4-9)+'" r="40" fill="'+B+'"/><path d="M200 38l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM316 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM352 82l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="'+P+'"/><circle cx="262" cy="20" r="5" fill="none" stroke="'+P+'" stroke-width="3"/><path d="M250 36h24M252 36c-10 14-10 32 0 46h20c10-14 10-32 0-46M262 36v46M254 82h16" fill="none" stroke="'+P+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect y="'+(h-50)+'" width="400" height="50" fill="#0b0c0f"/><ellipse cx="250" cy="'+(h-36)+'" rx="86" ry="15" fill="#d8d4c8"/><ellipse cx="250" cy="'+(h-40)+'" rx="62" ry="9" fill="#b9b5a8"/><ellipse cx="226" cy="'+(h-43)+'" rx="9" ry="5" fill="#5a5f69"/><ellipse cx="250" cy="'+(h-45)+'" rx="9" ry="5" fill="#5a5f69"/><ellipse cx="274" cy="'+(h-43)+'" rx="9" ry="5" fill="#5a5f69"/><path d="M60 '+(h-22)+'h70" stroke="'+P+'" stroke-width="3" stroke-linecap="round"/></svg>'}
function T(a,b){return pick([a,b])}
function pvHTML(){
 var AR="الفطار على سفرتكم، قبل الأذان. احجزوا طاولتكم من النهاردة.",EN="Iftar at your table, before the call to prayer. Book your table today.";
 if(outV==0)return '<div class="pvw fb" dir="'+(mir?"rtl":"ltr")+'"><div class="fbh"><span class="fba">'+T("N","س")+'</span><div><b>'+T("Nile Table","سفرة النيل")+'</b><span class="s">'+T("Just now, Public","دلوقتي، عام")+'</span></div></div><div class="fbc"><p dir="rtl">'+AR+'</p><p dir="ltr">'+EN+'</p></div>'+art(210)+'<div class="fbs"><span>'+T("No reactions yet","لسه مفيش تفاعل")+'</span><span>'+T("No comments","مفيش تعليقات")+'</span></div><div class="fbb"><span>'+T("Like","أعجبني")+'</span><span>'+T("Comment","تعليق")+'</span><span>'+T("Share","مشاركة")+'</span></div></div>';
 if(outV==1)return '<div class="pvw ig" dir="'+(mir?"rtl":"ltr")+'"><div class="igh"><span class="iga">N</span><b>niletable</b></div>'+art(250)+'<div class="iga2"><span>'+T("Like","أعجبني")+'</span><span>'+T("Comment","تعليق")+'</span><span>'+T("Send","إرسال")+'</span></div><div class="igc"><p dir="ltr"><b>niletable</b> '+EN+'</p><p dir="rtl">'+AR+'</p></div></div>';
 if(outV==2)return '<div class="pvw" dir="'+(mir?"rtl":"ltr")+'"><div class="eml"><span class="m">'+T("From: Nile Table, hello@niletable.example","من: سفرة النيل، hello@niletable.example")+'</span><span class="m">'+T("Subject:","الموضوع:")+'</span><h4>'+T("Iftar at your table","الفطار على سفرتكم")+'</h4><p dir="ltr">'+EN+'</p><p dir="rtl">'+AR+'</p><span class="bt">'+T("Book a table","احجز طاولتك")+'</span><span class="ft2">'+T("Sent by Nile Table. Unsubscribe","اتبعت من سفرة النيل. إلغاء الاشتراك")+'</span></div></div>';
 var bars=[40,62,48,80,66,92,74].map(function(v,i){return '<rect x="'+(8+i*54)+'" y="'+(100-v)+'" width="36" height="'+v+'" fill="#1c1e21"/>'}).join("");
 return '<div class="pvw" dir="'+(mir?"rtl":"ltr")+'"><div class="rep"><h4>'+T("Ramadan campaign plan","خطة حملة رمضان")+'</h4><div class="kp"><div><b>'+dg(7)+'</b><span>'+T("posts","منشورات")+'</span></div><div><b>'+dg(2)+'</b><span>'+T("languages","لغات")+'</span></div><div><b>'+(mir?"٠٫٠٠ ج.م":"0.00 EGP")+'</b><span>'+T("spent of 120.00 EGP quoted","اتصرف من مبلغ مقدر "+"١٢٠٫٠٠ ج.م")+'</span></div></div><svg class="bars" viewBox="0 0 400 104" aria-hidden="true">'+bars+'<path d="M0 101H400" stroke="#ced0d4" stroke-width="2"/></svg><p class="nt">'+T("Seven posts across the week, one per day, each in Arabic and English.","سبع منشورات على الأسبوع، واحد كل يوم، كل واحد بالعربي والإنجليزي.")+'</p></div></div>';
}
function nodeHTML(n){
 
 var s=st[n.id],L=[],R=[],i;
 n.ins.forEach(function(p){(n.ps[p[0]]=="l"?L:R).push(port(n,p,"in",n.ps[p[0]]))});
 n.outs.forEach(function(p){(n.ps[p[0]]=="l"?L:R).push(port(n,p,"out",n.ps[p[0]]))});
 var pr=Math.max(L.length,R.length),ph="";
 for(i=0;i<pr;i++)ph+='<div class="pr"><div class="pi">'+(L[i]||"")+'</div><div class="po">'+(R[i]||"")+'</div></div>';
 var rows=n.rows.map(function(r){return '<div class="rw"><span class="lb">'+pick(r[0])+'</span><span class="vl">'+pick(r[1])+'</span></div>'}).join("");
 var ex="";
 if(n.id=="approval"){
  if(s=="hold"){ex='<p class="ask">'+I18N.t("wf.ask")+'</p>'+(rejOpen?'<textarea class="ds-textarea wf-ta" id="rej" rows="2" placeholder="'+I18N.t("wf.reasonPh")+'">'+rejTxt+'</textarea><p class="wf-err" id="rerr" hidden>'+I18N.t("wf.reasonErr")+'</p><div class="btns"><button class="ds-btn" id="rejgo" style="height:36px;padding:0 14px">'+I18N.t("wf.rejConfirm")+'</button><button class="ds-btn--ghost" id="rejcancel" style="height:36px;padding:0 12px">'+I18N.t("wf.cancel")+'</button></div>':'<div class="btns"><button class="ds-btn" id="appr" style="height:36px;padding:0 18px">'+I18N.t("wf.approve")+'</button><button class="ds-btn--ghost" id="rej0" style="height:36px;padding:0 16px">'+I18N.t("wf.reject")+'</button></div>')}
  else ex='<p class="ask">'+I18N.t(s=="done"?"wf.apprDone":"wf.rejDone")+'</p>';
 }
 var res=n.res?'<div class="res">'+pick(n.res)+'</div>':"";
 var now=(s=="hold"||s=="run")?'<span class="now">'+I18N.t(s=="hold"?"wf.nowHold":"wf.nowRun")+'</span>':"";
 return '<div class="wf-in"><div class="wf-head"><span class="sn">'+dg(ORD.indexOf(n.id)+1)+'</span><svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+G[n.g||n.t]+'</svg><span class="nm">'+pick(n.name)+'</span>'+(now||'<span class="tg">'+pick(n.tag)+'</span>')+'</div><div class="ports">'+ph+'</div><div class="rws">'+rows+'</div>'+res+ex+'<div class="ft"><span class="sc">'+sFig(s)+'<span>'+sLabel(s)+'</span></span><span class="tm">'+(s=="done"?pick(n.time):"")+'</span></div></div>';
}
function shape(t,w,h){var r=10;
 var m="M"+r+" 0H"+(w-r)+"Q"+w+" 0 "+w+" "+r+"V"+(h-r)+"Q"+w+" "+h+" "+(w-r)+" "+h+"H"+r+"Q0 "+h+" 0 "+(h-r)+"V"+r+"Q0 0 "+r+" 0Z";
 return '<path class="m" d="'+m+'"/>';
}

function renderNodes(){
 if(window.__ro)window.__ro.disconnect();
 $$(".wf-node").forEach(function(e){e.remove()});
 NODES.forEach(function(n){
  var e=document.createElement("div");e.className="wf-node t-"+n.t+(sel==n.id?" is-sel is-open":"");e.tabIndex=0;e.setAttribute('role','group');e.setAttribute('aria-label',pick(n.name)+', '+pick(n.desc));e.dataset.id=n.id;e.dataset.s=st[n.id];e.dir=mir?"rtl":"ltr";
  e.style.cssText="left:"+n.px+"px;top:"+n.py+"px;width:"+n.w+"px";
  e.innerHTML='<svg class="wf-shape" style="transform:scaleX('+(mir?-1:1)+')"></svg>'+nodeHTML(n);
  world.appendChild(e);n.el=e;if(window.ResizeObserver){if(!window.__ro)window.__ro=new ResizeObserver(function(){if(window.__rq)return;window.__rq=requestAnimationFrame(function(){window.__rq=0;layout()})});window.__ro.observe(e)}
 });
 if(!arranged)arrange();
 layout();bindNodeUI();
}
var arranged=false,GAPS=[150,170,260,200,190,200];
function arrange(){
 var cols={},VG=64,x=40,COLX=[],i;
 NODES.forEach(function(n){n.h=n.el.offsetHeight;if(n.id!="ret"){(cols[n.c]=cols[n.c]||[]).push(n)}});
 for(i=0;i<7;i++){COLX[i]=x;x+=320+(GAPS[i]||0)}
 W=COLX[6]+320+40;
 var bandH=0,cn=Object.keys(cols);
 cn.forEach(function(k){var h=0;cols[k].forEach(function(n){h+=n.h});h+=VG*(cols[k].length-1);cols[k].hh=h;bandH=Math.max(bandH,h)});
 var top=40;
 cn.forEach(function(k){var y=top+(bandH-cols[k].hh)/2;cols[k].sort(function(a,b){return a.y-b.y}).forEach(function(n){n.py=Math.round(y);y+=n.h+VG})});
 var ret=byId.ret;ret.py=Math.round(top+bandH+90);H=ret.py+ret.h+50;
 NODES.forEach(function(n){n.px=COLX[n.c];if(mir)n.px=W-n.px-n.w;n.el.style.left=n.px+"px";n.el.style.top=n.py+"px"});
 world.style.width=W+"px";world.style.height=H+"px";psvg.setAttribute("width",W);psvg.setAttribute("height",H);psvg.setAttribute("viewBox","0 0 "+W+" "+H);
 var mm=$("#mm");if(mm)mm.setAttribute("viewBox","0 0 "+W+" "+H);
 arranged=true;
}
function layout(){
 var sc=view.s;
 NODES.forEach(function(n){
  var e=n.el;n.h=e.offsetHeight;
  var sv=e.querySelector(".wf-shape");sv.setAttribute("width",n.w);sv.setAttribute("height",n.h);sv.setAttribute("viewBox","0 0 "+n.w+" "+n.h);sv.innerHTML=shape(n.t,n.w,n.h);
  var nr=e.getBoundingClientRect();sc=(nr.width/(e.offsetWidth||n.w))||sc;
  $$(".pt",e).forEach(function(p){var r=p.getBoundingClientRect();n.pm[p.dataset.p]=(r.top+r.height/2-nr.top)/sc});
 });
 PIPES.forEach(function(p){p.fn=byId[p.from[0]];p.tn=byId[p.to[0]]});
  draw();minimap();try{kick()}catch(x){}
}
function anchor(n,pid){var start=n.ps[pid]=="l",left=start!=mir;return{x:left?n.px:n.px+n.w,y:n.py+(n.pm[pid]||30),out:left?-1:1}}

function segX(p1,p2,p3,p4){function o(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
 var d1=o(p3,p4,p1),d2=o(p3,p4,p2),d3=o(p1,p2,p3),d4=o(p1,p2,p4);return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0))}
function polyX(A,B){var n=0,i,j;for(i=0;i<A.length-1;i++)for(j=0;j<B.length-1;j++)if(segX(A[i],A[i+1],B[j],B[j+1]))n++;return n}
function perms(a){if(a.length<2)return [a];var o=[];a.forEach(function(x,i){perms(a.filter(function(_,j){return j!=i})).forEach(function(r){o.push([x].concat(r))})});return o}
function ext(cn){var lo=1e9,hi=-1e9;NODES.forEach(function(n){if(n.c==cn){lo=Math.min(lo,n.px);hi=Math.max(hi,n.px+n.w)}});return{lo:lo,hi:hi}}
var RR=46;
function rpath(P){
 var d="M"+P[0].x.toFixed(1)+" "+P[0].y.toFixed(1),i;
 for(i=1;i<P.length-1;i++){
  var a=P[i-1],b=P[i],c=P[i+1],l1=Math.hypot(b.x-a.x,b.y-a.y),l2=Math.hypot(c.x-b.x,c.y-b.y);
  if(l1<.5||l2<.5)continue;
  var ux=(b.x-a.x)/l1,uy=(b.y-a.y)/l1,vx=(c.x-b.x)/l2,vy=(c.y-b.y)/l2;
  if(Math.abs(ux*vy-uy*vx)<.01)continue;
  var r=Math.min(RR,i==1?l1-1:l1/2,i==P.length-2?l2-1:l2/2);
  var sx=b.x-ux*r,sy=b.y-uy*r,ex=b.x+vx*r,ey=b.y+vy*r,k=.6;
  d+="L"+sx.toFixed(1)+" "+sy.toFixed(1)+"C"+(sx+ux*r*k).toFixed(1)+" "+(sy+uy*r*k).toFixed(1)+" "+(ex-vx*r*k).toFixed(1)+" "+(ey-vy*r*k).toFixed(1)+" "+ex.toFixed(1)+" "+ey.toFixed(1);
 }
 var L=P[P.length-1];return d+"L"+L.x.toFixed(1)+" "+L.y.toFixed(1);
}
function route(){
 var zs={};
 PIPES.forEach(function(p){p.fn=byId[p.from[0]];p.tn=byId[p.to[0]];p.a=anchor(p.fn,p.from[1]);p.b=anchor(p.tn,p.to[1]);(zs[p.gap]=zs[p.gap]||[]).push(p)});
 Object.keys(zs).forEach(function(g){
  var ps=zs[g].slice().sort(function(a,b){return (a.a.y+a.b.y)-(b.a.y+b.b.y)}),e1=ext(+g),e2=ext(+g+1),lo,hi;
  if(e1.lo<e2.lo){lo=e1.hi;hi=e2.lo}else{lo=e2.hi;hi=e1.lo}
  if(hi-lo<60){var mid=(hi+lo)/2;lo=mid-30;hi=mid+30}
  var k=ps.length,m=Math.min(46,(hi-lo)/2),xs=[],i;
  for(i=0;i<k;i++)xs.push(k==1?(lo+hi)/2:lo+m+(hi-lo-2*m)*i/(k-1));
  var best=null,bc=1e9;
  perms(ps.map(function(_,i){return i})).forEach(function(pm){
   var pl=ps.map(function(p,i){var x=xs[pm[i]];return [p.a,{x:x,y:p.a.y},{x:x,y:p.b.y},p.b]}),c=0,a,b;
   for(a=0;a<pl.length;a++)for(b=a+1;b<pl.length;b++)c+=polyX(pl[a],pl[b]);
   if(c<bc){bc=c;best=pm}
  });
  ps.forEach(function(p,i){var x=xs[best[i]];p.pl=[p.a,{x:x,y:p.a.y},{x:x,y:p.b.y},p.b];p.d=rpath(p.pl)});
 });
}
function pstate(p){
 var a=st[p.from[0]],b=st[p.to[0]];
 if(p.cond=="ap"&&st.approval!="done")return "idle";
 if(p.cond=="rj"&&st.approval!="stop")return "idle";
 if(p.cond=="rj")return b=="run"?"live":b=="done"?"done":"idle";
 if(a=="done"&&b=="done")return "done";
 if(a=="done"&&(b=="run"||b=="hold"))return "live";
 return "idle";
}
var T0=Date.now();
function buildPipes(){
 psvg.innerHTML=PIPES.map(function(p,i){var k=byId[p.from[0]].outs.filter(function(o){return o[0]==p.from[1]})[0][2];p.k=k;
  return '<g class="pp" id="pp'+i+'" data-k="'+k+'"><path class="cs"/><path class="tb"/><path class="co"/><path class="fw"/><path class="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z"/><path class="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z"/><path class="pk" d="M-9 -5.5L9 -5.5L9 5.5L-9 5.5Z"/></g>'}).join("");
}
function draw(){
 var t=(Date.now()-T0)/1000;
 PIPES.forEach(function(p,i){
  var g=document.getElementById("pp"+i);if(!g||!p.d)return;
  var d=p.d,ps=g.querySelectorAll("path"),s=pstate(p);
  for(var j=0;j<4;j++)ps[j].setAttribute("d",d);
  if(s!=g.dataset.s)g.dataset.s=s;
  var hl=g.classList.contains("hl");
  var lb=g.querySelector(".lb");
  if(hl){var L2=ps[2].getTotalLength(),mp=ps[2].getPointAtLength(L2*.5);if(!lb){lb=document.createElementNS("http://www.w3.org/2000/svg","g");lb.setAttribute("class","lb");lb.innerHTML='<rect/><text/>';g.appendChild(lb)}var tx=lb.querySelector("text"),lab=I18N.t("wf.c."+p.k);if(tx.textContent!=lab){tx.textContent=lab;var wd=lab.length*7.6+22;var rc=lb.querySelector("rect");rc.setAttribute("x",-wd/2);rc.setAttribute("width",wd);rc.setAttribute("y",-12);rc.setAttribute("height",24);rc.setAttribute("rx",4)}lb.setAttribute("transform","translate("+mp.x.toFixed(1)+" "+(mp.y-22).toFixed(1)+")");lb.style.display="block"}else if(lb)lb.style.display="none";
  if((s=="live"||hl)&&!RM){
   var len=ps[2].getTotalLength();
   for(var q=0;q<3;q++){var u=((t*.22+q/3+i*.13)%1),pt=ps[2].getPointAtLength(u*len),p2=ps[2].getPointAtLength(Math.min(len,u*len+3)),ang=Math.atan2(p2.y-pt.y,p2.x-pt.x)*180/Math.PI;
    ps[4+q].setAttribute("transform","translate("+pt.x.toFixed(1)+" "+pt.y.toFixed(1)+") rotate("+ang.toFixed(1)+")");ps[4+q].style.display="block"}
  }else{for(var z=4;z<7;z++)ps[z].style.display="none"}
 });
}
var raf=0,calm=0;
function anyLive(){return !RM&&(PIPES.some(function(p){return pstate(p)=="live"})||!!(sel||hov))}
function tick(){raf=0;draw();if(anyLive())calm=0;else calm++;if(calm<25)raf=requestAnimationFrame(tick)}
function kick(){calm=0;route();draw();if(RM)return;if(!raf)raf=requestAnimationFrame(tick)}
function pulse(){}
function applyView(){
 world.style.transform="translate("+view.x+"px,"+view.y+"px) scale("+view.s+")";
 var pt=$("#gpat");if(pt)pt.setAttribute("patternTransform","translate("+view.x+" "+view.y+") scale("+view.s+")");
 minimap();$("#zv").textContent=Math.round(view.s*100)+"%";var nl=0;if(nl!=lod){lod=nl;world.dataset.lod=nl;}
}
function setView(x,y,s,anim){if(anim&&!RM){world.classList.add("anim");setTimeout(function(){world.classList.remove("anim")},420)}view.x=x;view.y=y;view.s=s;applyView()}
function zoomAt(cx,cy,f){var r=stage.getBoundingClientRect(),ns=Math.max(.2,Math.min(1.6,view.s*f)),k=ns/view.s,px=cx-r.left,py=cy-r.top;view.x=px-(px-view.x)*k;view.y=py-(py-view.y)*k;view.s=ns;applyView()}
function fit(){var r=stage.getBoundingClientRect(),s=Math.min(r.width/(W+60),r.height/(H+60));setView((r.width-W*s)/2,(r.height-H*s)/2,s,true)}
function home(anim){var r=stage.getBoundingClientRect(),s=1,cy=300,x=mir?r.width-W*s-24:24;setView(x,r.height/2-cy*s,s,anim)}
function focus(id){if(sel==id){flyTo(Object.keys(rel()));return}sel=null;select(id)}
function minimap(){
 var mm=$("#mm");if(!mm)return;var r=stage.getBoundingClientRect(),h=NODES.map(function(n){return '<rect x="'+n.px+'" y="'+n.py+'" width="'+n.w+'" height="'+(n.h||200)+'"'+(n.id==sel?' class="on"':"")+'/>'}).join("");
 h+='<rect class="vp" x="'+(-view.x/view.s)+'" y="'+(-view.y/view.s)+'" width="'+(r.width/view.s)+'" height="'+(r.height/view.s)+'"/>';mm.innerHTML=h;
}
function rel(){var s={};if(sel){s[sel]=1;PIPES.forEach(function(p){if(p.from[0]==sel)s[p.to[0]]=1;if(p.to[0]==sel)s[p.from[0]]=1})}return s}
function applyFocus(){
 var f=sel||hov,r={};
 if(f){r[f]=1;PIPES.forEach(function(p){if(p.from[0]==f)r[p.to[0]]=1;if(p.to[0]==f)r[p.from[0]]=1})}
 world.classList.toggle("focus",!!sel);world.classList.toggle("peek",!sel&&!!hov);
 NODES.forEach(function(n){if(n.el)n.el.classList.toggle("rel",!!r[n.id])});
 PIPES.forEach(function(p,i){var g=document.getElementById("pp"+i);if(g)g.classList.toggle("hl",!!f&&(p.from[0]==f||p.to[0]==f))});
 kick();
}
function flyTo(ids){
 var r=stage.getBoundingClientRect(),x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 ids.forEach(function(id){var n=byId[id];x0=Math.min(x0,n.px);y0=Math.min(y0,n.py);x1=Math.max(x1,n.px+n.w);y1=Math.max(y1,n.py+(n.h||240))});
 var s=Math.min(1,r.width/(x1-x0+140),r.height/(y1-y0+100));
 if(s<.8){var n=byId[sel],cx=n.px+n.w/2,cy=n.py+(n.h||240)/2;s=Math.min(.9,r.height/((n.h||240)+120));s=Math.max(.8,s);setView(r.width/2-cx*s,r.height/2-cy*s,s,true);return}
 setView(r.width/2-(x0+x1)/2*s,r.height/2-(y0+y1)/2*s,s,true);
}
function select(id,noFly){
 if(id&&sel==id){sel=null}else sel=id;
 $$(".wf-node").forEach(function(e){e.classList.toggle("is-sel",e.dataset.id==sel);e.classList.toggle("is-open",e.dataset.id==sel)});
 $$(".wf-chip").forEach(function(c){c.setAttribute("aria-pressed",String(c.dataset.id==sel))});
 layout();applyFocus();minimap();
 if(sel&&!noFly)setTimeout(function(){flyTo(Object.keys(rel()))},30);
}
function inspector(){}
function rail(){
 $("#rail").innerHTML=ORD.map(function(id,i){var n=byId[id];return '<button class="wf-chip" data-id="'+id+'" aria-pressed="'+(sel==id)+'" title="'+pick(n.name)+'"><b>'+dg(i+1)+'</b>'+sFig(st[id])+'<span>'+pick(n.name)+'</span></button>'}).join("");
 $$(".wf-chip").forEach(function(c){c.onclick=function(){if(sel==c.dataset.id)select(c.dataset.id);else focus(c.dataset.id)}});
}
function step(d){var i=sel?ORD.indexOf(sel):(d>0?-1:ORD.length);i=Math.max(0,Math.min(ORD.length-1,i+d));if(ORD[i]!=sel){sel=null;select(ORD[i])}}
function setState(){$("#state").textContent=I18N.t(st.output=="done"?"wf.stOut":st.approval=="stop"?"wf.stRej":st.approval=="hold"?"wf.stHold":"wf.stRun")}
function refresh(){var key=NODES.map(function(n){return st[n.id]}).join();renderNodes();rail();inspector();setState();if(key!=prevKey){prevKey=key;pulse()}applyFocus();kick()}
function clearT(){timers.forEach(clearTimeout);timers=[]}
function later(f,ms){timers.push(setTimeout(f,ms))}
function replay(){
 clearT();NODES.forEach(function(n){st[n.id]="wait"});rejOpen=false;
 var stages=[["brief"],["route"],["research","files"],["draftAR","draftEN"],["review","cost"],["approval"]],i=0;
 refresh();
 (function next(){
  if(i>=stages.length)return;var cur=stages[i];cur.forEach(function(id){st[id]="run"});refresh();
  later(function(){cur.forEach(function(id){st[id]=id=="approval"?"hold":"done"});refresh();i++;later(next,250)},1500);
 })();
}
function bindNodeUI(){
 $$(".pvt button").forEach(function(b){b.onclick=function(){outV=+b.dataset.v;refresh()}});
 var a=$("#appr");if(a)a.onclick=function(){st.approval="done";st.output="run";refresh();later(function(){st.output="done";refresh();toast(I18N.t("wf.toastOk"))},1600)};
 var r0=$("#rej0");if(r0)r0.onclick=function(){rejOpen=true;refresh()};
 var rc=$("#rejcancel");if(rc)rc.onclick=function(){rejOpen=false;rejTxt="";refresh()};
 var ta=$("#rej");if(ta){ta.oninput=function(){rejTxt=ta.value;$("#rerr").hidden=true}}
 var rg=$("#rejgo");if(rg)rg.onclick=function(){if(!rejTxt.trim()){$("#rerr").hidden=false;return}st.approval="stop";st.ret="run";refresh();later(function(){st.ret="done";refresh()},1500)};
}
var drag=null,pan=null;
stage.addEventListener("pointerdown",function(e){
 if(e.target.closest("button,input,textarea,.wf-ui"))return;
 var nd=e.target.closest(".wf-node");
 if(nd&&e.target.closest(".wf-head")){var n=byId[nd.dataset.id];drag={n:n,sx:e.clientX,sy:e.clientY,px:n.px,py:n.py,moved:false};nd.classList.add("is-drag")}
 else if(!nd){pan={sx:e.clientX,sy:e.clientY,vx:view.x,vy:view.y};stage.classList.add("is-pan")}
 else return;
 try{stage.setPointerCapture(e.pointerId)}catch(x){}
});
stage.addEventListener("pointermove",function(e){
 if(drag){var dx=(e.clientX-drag.sx)/view.s,dy=(e.clientY-drag.sy)/view.s;if(Math.abs(dx)+Math.abs(dy)>3)drag.moved=true;
  drag.n.px=Math.round(drag.px+dx);drag.n.py=Math.round(drag.py+dy);drag.n.el.style.left=drag.n.px+"px";drag.n.el.style.top=drag.n.py+"px";kick();minimap()}
 else if(pan){view.x=pan.vx+e.clientX-pan.sx;view.y=pan.vy+e.clientY-pan.sy;applyView()}
});
function endDrag(){if(drag){drag.n.el.classList.remove("is-drag");if(!drag.moved)select(drag.n.id);drag=null}pan=null;stage.classList.remove("is-pan")}
stage.addEventListener("pointerup",endDrag);stage.addEventListener("pointercancel",endDrag);
stage.addEventListener("click",function(e){if(e.target.closest("button,input,textarea,.wf-ui,.wf-head"))return;var nd=e.target.closest(".wf-node");if(nd)select(nd.dataset.id)});
stage.addEventListener("wheel",function(e){e.preventDefault();if(e.ctrlKey||e.metaKey)zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.01));else{view.x-=e.deltaX||e.deltaY;view.y-=e.deltaX?e.deltaY:0;applyView()}},{passive:false});
$("#zin").onclick=function(){var r=stage.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1.2)};
$("#zout").onclick=function(){var r=stage.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1/1.2)};
$("#zfit").onclick=fit;$("#zhome").onclick=function(){home(true)};$("#replay").onclick=replay;
$("#reset").onclick=function(){clearT();resetSnap();refresh()};
document.addEventListener("keydown",function(e){
 if(e.target.closest&&e.target.closest("textarea,input"))return;
 var k=e.key;
 if(k=="Escape"&&sel){select(sel,true);fit()}
 else if(k=="ArrowRight"||k=="ArrowDown"||k=="n"){e.preventDefault();step(mir&&k=="ArrowRight"?-1:1)}
 else if(k=="ArrowLeft"||k=="ArrowUp"||k=="p"){e.preventDefault();step(mir&&k=="ArrowLeft"?1:-1)}
 else if(k=="f"){fit()}
 else if(k=="Enter"&&e.target.classList&&e.target.classList.contains("wf-node")){select(e.target.dataset.id)}
});
$("#pv").onclick=function(){step(-1)};$("#nx").onclick=function(){step(1)};
world.addEventListener("mouseover",function(e){var nd=e.target.closest(".wf-node");var id=nd?nd.dataset.id:null;if(id!=hov){hov=id;if(!sel)applyFocus()}});
world.addEventListener("mouseleave",function(){if(hov){hov=null;if(!sel)applyFocus()}});
var ptrs={},pd0=0,ps0=1;
stage.addEventListener("pointerdown",function(e){ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(ptrs);if(k.length==2){var a=ptrs[k[0]],b=ptrs[k[1]];pd0=Math.hypot(a.x-b.x,a.y-b.y);ps0=view.s;drag=null;pan=null}},true);
stage.addEventListener("pointermove",function(e){if(!ptrs[e.pointerId])return;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(ptrs);if(k.length==2&&pd0){var a=ptrs[k[0]],b=ptrs[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y);zoomAt((a.x+b.x)/2,(a.y+b.y)/2,Math.max(.2,Math.min(1.6,ps0*d/pd0))/view.s)}},true);
function ptrUp(e){delete ptrs[e.pointerId];pd0=0}
stage.addEventListener("pointerup",ptrUp,true);stage.addEventListener("pointercancel",ptrUp,true);
function legend(){$("#leg").innerHTML=LEG.map(function(c){return '<span class="lg">'+sw(c)+'<span>'+I18N.t("wf.c."+c)+'</span></span>'}).join("")}
document.addEventListener("lang",function(){
 var m=I18N.ar();
 if(m!=mir){mir=m;arranged=false;PIPES.forEach(function(p){p.pts=null});sel=null;hov=null;fit()}
 renderNodes();rail();legend();setState();applyFocus();kick();
});
buildPipes();mir=I18N.ar();
renderNodes();rail();legend();fit();setState();
if(RM){kick()}else{kick()}
window.addEventListener("resize",function(){minimap()});
})();