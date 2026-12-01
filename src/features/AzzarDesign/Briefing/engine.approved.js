/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, regexp/prefer-d */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var V={"home": {"i": "home", "f": "home-standalone.html"}, "marketplace": {"i": "store", "f": "marketplace-standalone.html"}, "myagents": {"i": "bot", "f": "my-agents-standalone.html"}, "departments": {"i": "building", "f": "departments-standalone.html"}, "projects": {"i": "folder", "f": "projects-standalone.html"}, "briefing": {"i": "newspaper", "f": "briefing-standalone.html"}, "tasks": {"i": "tasks", "f": "tasks-standalone.html"}, "dashboards": {"i": "grid", "f": "dashboard-standalone.html"}, "resources": {"i": "book", "f": "resources-standalone.html"}, "memory": {"i": "brain", "f": "memory-standalone.html"}};
function toast(t){var e=$("#toast");if(!e)return;e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("show")},1800)}
window.TOAST=toast;
function closeMenus(x){$$(".ds-menu").forEach(function(m){if(m!==x)m.hidden=true});$$("[data-menu]").forEach(function(b){b.setAttribute("aria-expanded","false")})}
$$("[data-menu]").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();var m=$("#"+b.dataset.menu),was=!m.hidden;closeMenus();m.hidden=was;b.setAttribute("aria-expanded",String(!was))})});
document.addEventListener("click",function(e){if(!e.target.closest(".ds-menu"))closeMenus()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMenus();var s=$("#srch");if(s)s.hidden=true;closeNav()}});
$$("[data-toast]").forEach(function(b){b.onclick=function(){closeMenus();toast(b.dataset.toast+" "+I18N.t("toast.demo"))}});
function radio(sel,cb){$$(sel).forEach(function(b){b.addEventListener("click",function(){var g=b.parentNode;$$("[role=menuitemradio]",g).forEach(function(x){x.setAttribute("aria-checked",String(x===b))});cb(b);closeMenus()})})}
window.RADIO=radio;
var shell=$("#shell");
var cb=$("#collapse");if(cb)cb.onclick=function(){shell.classList.toggle("is-collapsed")};
function closeNav(){if(!shell)return;shell.classList.remove("is-mobile-nav-open");var nb=$("#navback");if(nb)nb.hidden=true;var nv=$("#navbtn");if(nv)nv.setAttribute("aria-expanded","false")}
var nb=$("#navbtn");if(nb)nb.onclick=function(){var open=shell.classList.toggle("is-mobile-nav-open");$("#navback").hidden=!open;nb.setAttribute("aria-expanded",String(open))};
var nbd=$("#navback");if(nbd)nbd.onclick=closeNav;
var rb=$("#railbtn");if(rb)rb.onclick=function(){var r=$("#rail");if(!r)return;var on=r.hidden;r.hidden=!on;shell.classList.toggle("has-rail",on);this.setAttribute("aria-pressed",String(on))};
$$("[data-group]").forEach(function(b){b.onclick=function(){var o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(o));$("#"+b.dataset.group).hidden=!o}});
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="briefing")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
function openSearch(){var s=$("#srch");if(!s)return;s.hidden=false;$("#sq").value="";fill("");setTimeout(function(){$("#sq").focus()},30)}
function fill(q){var h="";Object.keys(V).forEach(function(k){var title=I18N.t("sec."+k+".t");if(title.toLowerCase().includes(q.toLowerCase()))h+='<button data-go="'+k+'"><svg class="i"><use href="#i-'+V[k].i+'"/></svg>'+title+'</button>'});$("#sr").innerHTML=h||'<p class="ds-hint" style="padding:8px 12px">'+I18N.t("search.none")+'</p>';$$("#sr [data-go]").forEach(function(b){b.onclick=function(){$("#srch").hidden=true;var f=V[b.dataset.go];if(f&&f.f)location.href=f.f}})}
var sb=$("[data-act=search]");if(sb)sb.onclick=openSearch;
var sq=$("#sq");if(sq){sq.oninput=function(){fill(this.value)};sq.onkeydown=function(e){if(e.key==="Enter"){var f=$("#sr [data-go]");if(f)f.click()}}}
var sx=$("#sx");if(sx)sx.onclick=function(){$("#srch").hidden=true};
var sm=$("#srch");if(sm)sm.onclick=function(e){if(e.target===this)this.hidden=true};
var lb=$("#langbtn");if(lb)lb.onclick=function(){I18N.set(I18N.lang()==="ar"?"en":"ar")};
I18N.apply();

var ST_FIG={"created": "<path d=\"M19.5 9.3 A8 8 0 1 1 13.4 4.1\"/>", "progress": "<circle cx=\"12\" cy=\"12\" r=\"8\" stroke-dasharray=\"4.4 2.78\" class=\"stm-crawl\"/>", "input": "<path d=\"M16.6 18.6 A8 8 0 1 0 7.4 18.6\"/><path d=\"M12 15.2 V18.4\"/>", "approval": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4.4\"/>", "delivered": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"17.7\" cy=\"6.3\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "accepted": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.2 12.3 L11 15 L16 9.2\"/>", "declined": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.6 15.4 L15.4 8.6\"/>", "stopped": "<path d=\"M19.3 15.4 A8 8 0 0 1 4.7 15.4\"/><path d=\"M4.7 8.6 A8 8 0 0 1 19.3 8.6\"/>"};
function stFig(id,size){size=size||15;return '<svg class="stm" viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ST_FIG[id]||'')+'</svg>'}
function stChip(id,size){return '<span class="stc">'+stFig(id,size)+'<span>'+I18N.t("st."+id)+'</span></span>'}

function pick(p){return I18N.ar()?p[1]:p[0]}
function egp(v){var s=v.toFixed(2);if(I18N.ar()){s=s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}).replace(/\./g,"٫")}return s+' '+(I18N.ar()?'ج.م':'EGP')}

var SEALS={"Marketing": "<path d=\"M9.5 22c0-7 5-11 11.5-12\" /> <circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Sales": "<path d=\"M9.5 22l6-6 3.5 2.5 6.5-8.5\" /> <circle cx=\"25.5\" cy=\"10\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Finance": "<circle cx=\"15.5\" cy=\"16\" r=\"6.5\" /> <path d=\"M15.5 12.5v7M13 14h5M13 18h5\" /> <circle cx=\"24\" cy=\"9\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Support": "<path d=\"M10 11h12v7.5h-7l-4.5 3.2v-3.2H10z\" /> <circle cx=\"22\" cy=\"9\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />"}, TASKS=[{"id": "t1", "en": "Ramadan campaign plan and post drafts", "ar": "خطة حملة رمضان ومسودات المنشورات", "st": "approval", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 120, "scope": ["Campaign plan, calendar and post drafts for a Cairo workshop", "خطة حملة وتقويم ومسودات منشورات لورشة في القاهرة"], "wait": 26}, {"id": "t2", "en": "Competitor research: Cairo delivery apps", "ar": "بحث المنافسين: تطبيقات التوصيل في القاهرة", "st": "delivered", "dept": ["Marketing", "التسويق"], "agent": ["Research Specialist", "متخصص البحث"], "cost": 85, "scope": ["Cited public research on delivery apps in Cairo", "بحث عام موثّق عن تطبيقات التوصيل في القاهرة"]}, {"id": "t3", "en": "Weekly content calendar, April", "ar": "تقويم المحتوى الأسبوعي، أبريل", "st": "input", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 105, "scope": ["Content calendar; the week to prioritise is missing", "تقويم محتوى؛ أسبوع الأولوية غير محدد"]}, {"id": "t4", "en": "Invoice reconciliation, October", "ar": "مطابقة فواتير أكتوبر", "st": "progress", "dept": ["Finance", "المالية"], "agent": ["Finance Manager", "مدير المالية"], "cost": 60, "scope": ["Matching payouts to invoices", "مطابقة المدفوعات مع الفواتير"]}, {"id": "t5", "en": "September sales report", "ar": "تقرير مبيعات سبتمبر", "st": "accepted", "dept": ["Sales", "المبيعات"], "agent": ["Sales Manager", "مدير المبيعات"], "cost": 45, "scope": ["Monthly sales summary for the owner", "ملخص المبيعات الشهري للمالك"]}, {"id": "t6", "en": "Weekend support backlog replies", "ar": "ردود تراكم دعم نهاية الأسبوع", "st": "created", "dept": ["Support", "الدعم"], "agent": ["Support Manager", "مدير الدعم"], "cost": 0, "scope": ["Draft replies for the weekend ticket backlog", "صياغة ردود لتذاكر نهاية الأسبوع المتراكمة"]}, {"id": "t7", "en": "Q4 sales pipeline review", "ar": "مراجعة خط مبيعات الربع الرابع", "st": "progress", "dept": ["Sales", "المبيعات"], "agent": ["Sales Manager", "مدير المبيعات"], "cost": 30, "scope": ["Review open deals and next steps for Q4", "مراجعة الصفقات المفتوحة والخطوات التالية للربع الرابع"]}, {"id": "t8", "en": "FAQ update for the new pricing", "ar": "تحديث الأسئلة الشائعة للأسعار الجديدة", "st": "delivered", "dept": ["Support", "الدعم"], "agent": ["Support Manager", "مدير الدعم"], "cost": 25, "scope": ["Update help articles with the new pricing tiers", "تحديث مقالات المساعدة بفئات الأسعار الجديدة"]}], TIMES={"t2": "02:14", "t5": "04:40", "t8": "05:31"};
function nd(n){n=String(n);return I18N.ar()?n.replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}):n}
function m2(n){return nd(Number(n).toFixed(2))}
function CUR(){return I18N.ar()?"ج.م":"EGP"}
function seal(d,c){return '<span class="bf-seal '+(c||"")+'"><svg viewBox="0 0 32 32" aria-hidden="true"><rect class="tile" x=".6" y=".6" width="30.8" height="30.8" rx="9"/><rect class="frame" x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4"/><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SEALS[d]+'</g></svg></span>'}
function render(){
 $("#spend").textContent=m2(182.4)+' '+CUR();
 var dec=TASKS.filter(function(t){return t.st==="approval"||t.st==="input"});
 $("#dec").innerHTML=dec.map(function(t,i){
  var ap=t.st==="approval";
  return '<article class="bf-card"><div class="bf-top">'+seal(t.dept[0])+stChip(t.st,17)+'</div>'+(ap?'<span class="bf-lg">'+I18N.t("br.longest")+'</span>':'')+'<div><h3 class="bf-t">'+pick([t.en,t.ar])+'</h3><div class="bf-who" style="margin-top:6px">'+pick(t.dept)+', '+pick(t.agent)+'</div></div><p class="bf-why">'+I18N.t(ap?"br.why1":"br.why2")+'</p>'
  +'<div class="bf-meta"><div class="bf-m"><i>'+I18N.t("br.budget")+'</i><b>'+m2(t.cost)+' '+CUR()+'</b></div><div class="bf-m"><i>'+I18N.t("br.wait")+'</i><b>'+I18N.t(ap?"br.w1":"br.w2")+'</b></div></div>'
  +'<div class="bf-btns">'+(ap?'<button class="bf-b" data-t="1">'+I18N.t("br.approve")+'</button><button class="bf-b o" data-t="1">'+I18N.t("br.reject")+'</button>':'<button class="bf-b" data-t="1">'+I18N.t("br.answer")+'</button>')+'</div></article>';
 }).join("");
 var done=TASKS.filter(function(t){return TIMES[t.id]}).sort(function(a,b){return TIMES[a.id]<TIMES[b.id]?-1:1});
 $("#done").innerHTML=done.map(function(t){return '<article class="bf-tile" data-t="1"><div class="bf-time">'+nd(TIMES[t.id])+'</div><div><h3>'+pick([t.en,t.ar])+'</h3><div class="bf-who" style="margin:6px 0 10px">'+pick(t.dept)+', '+m2(t.cost)+' '+CUR()+'</div>'+stChip(t.st,15)+'</div></article>'}).join("");
 var run=TASKS.filter(function(t){return t.st==="progress"});
 $("#runwrap").style.display=run.length?"":"none";$("#run").innerHTML=run.length?run.map(function(t){return '<article class="bf-rt" data-t="1"><div class="bf-rrow">'+seal(t.dept[0],"sm")+stChip("progress",16)+'</div><h3>'+pick([t.en,t.ar])+'</h3><div class="bf-who">'+pick(t.agent)+'</div></article>'}).join(""):'<p class="bf-why">'+I18N.t("br.none")+'</p>';
 $$("[data-t]").forEach(function(e){e.onclick=function(){toast(I18N.t("br.toast"))}});
}
document.addEventListener("lang",render);render();

})();
