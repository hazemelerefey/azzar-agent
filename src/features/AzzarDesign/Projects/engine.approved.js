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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="projects")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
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

var SEALS={"Marketing": "<path d=\"M9.5 22c0-7 5-11 11.5-12\" /> <circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Sales": "<path d=\"M9.5 22l6-6 3.5 2.5 6.5-8.5\" /> <circle cx=\"25.5\" cy=\"10\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Finance": "<circle cx=\"15.5\" cy=\"16\" r=\"6.5\" /> <path d=\"M15.5 12.5v7M13 14h5M13 18h5\" /> <circle cx=\"24\" cy=\"9\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />"}, PROJ=[{"id": "ram", "en": "Ramadan campaign", "ar": "حملة رمضان", "depts": ["Marketing"], "deadline": ["31 January 2027", "٣١ يناير ٢٠٢٧"], "st": "approval", "tasks": ["t1", "t3", "t2"]}, {"id": "q4", "en": "Q4 close", "ar": "إقفال الربع الرابع", "depts": ["Finance", "Sales"], "deadline": ["31 December 2026", "٣١ ديسمبر ٢٠٢٦"], "st": "progress", "tasks": ["t4", "t7"]}], T={"t1": {"id": "t1", "en": "Ramadan campaign plan and post drafts", "ar": "خطة حملة رمضان ومسودات المنشورات", "st": "approval", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 120, "scope": ["Campaign plan, calendar and post drafts for a Cairo workshop", "خطة حملة وتقويم ومسودات منشورات لورشة في القاهرة"], "wait": 26}, "t2": {"id": "t2", "en": "Competitor research: Cairo delivery apps", "ar": "بحث المنافسين: تطبيقات التوصيل في القاهرة", "st": "delivered", "dept": ["Marketing", "التسويق"], "agent": ["Research Specialist", "متخصص البحث"], "cost": 85, "scope": ["Cited public research on delivery apps in Cairo", "بحث عام موثّق عن تطبيقات التوصيل في القاهرة"]}, "t3": {"id": "t3", "en": "Weekly content calendar, April", "ar": "تقويم المحتوى الأسبوعي، أبريل", "st": "input", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 105, "scope": ["Content calendar; the week to prioritise is missing", "تقويم محتوى؛ أسبوع الأولوية غير محدد"]}, "t4": {"id": "t4", "en": "Invoice reconciliation, October", "ar": "مطابقة فواتير أكتوبر", "st": "progress", "dept": ["Finance", "المالية"], "agent": ["Finance Manager", "مدير المالية"], "cost": 60, "scope": ["Matching payouts to invoices", "مطابقة المدفوعات مع الفواتير"]}, "t5": {"id": "t5", "en": "September sales report", "ar": "تقرير مبيعات سبتمبر", "st": "accepted", "dept": ["Sales", "المبيعات"], "agent": ["Sales Manager", "مدير المبيعات"], "cost": 45, "scope": ["Monthly sales summary for the owner", "ملخص المبيعات الشهري للمالك"]}, "t6": {"id": "t6", "en": "Weekend support backlog replies", "ar": "ردود تراكم دعم نهاية الأسبوع", "st": "created", "dept": ["Support", "الدعم"], "agent": ["Support Manager", "مدير الدعم"], "cost": 0, "scope": ["Draft replies for the weekend ticket backlog", "صياغة ردود لتذاكر نهاية الأسبوع المتراكمة"]}, "t7": {"id": "t7", "en": "Q4 sales pipeline review", "ar": "مراجعة خط مبيعات الربع الرابع", "st": "progress", "dept": ["Sales", "المبيعات"], "agent": ["Sales Manager", "مدير المبيعات"], "cost": 30, "scope": ["Review open deals and next steps for Q4", "مراجعة الصفقات المفتوحة والخطوات التالية للربع الرابع"]}, "t8": {"id": "t8", "en": "FAQ update for the new pricing", "ar": "تحديث الأسئلة الشائعة للأسعار الجديدة", "st": "delivered", "dept": ["Support", "الدعم"], "agent": ["Support Manager", "مدير الدعم"], "cost": 25, "scope": ["Update help articles with the new pricing tiers", "تحديث مقالات المساعدة بفئات الأسعار الجديدة"]}}, OUT=["t5", "t6", "t8"];
function nd(n){n=String(n);return I18N.ar()?n.replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}):n}
function m2(n){return nd(Number(n).toFixed(2))}
function CUR(){return I18N.ar()?"ج.م":"EGP"}
function seal(d,c){return '<span class="pj-seal '+(c||"")+'"><svg viewBox="0 0 32 32" aria-hidden="true"><rect class="tile" x=".6" y=".6" width="30.8" height="30.8" rx="9"/><rect class="frame" x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4"/><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SEALS[d]+'</g></svg></span>'}
var DN={Marketing:["Marketing","التسويق"],Finance:["Finance","المالية"],Sales:["Sales","المبيعات"]};
function isDone(s){return s==="delivered"||s==="accepted"}
function render(){
 var all=[];PROJ.forEach(function(p){p.tasks.forEach(function(id){all.push(T[id])})});
 var bud=0;all.forEach(function(t){bud+=t.cost});
 $("#trio").innerHTML='<div class="pj-n"><b>'+nd(PROJ.length)+'</b><span>'+I18N.t("pj.projects")+'</span></div><div class="pj-n"><b>'+nd(all.length)+'</b><span>'+I18N.t("pj.tasksIn")+'</span></div><div class="pj-n"><b>'+m2(bud)+' '+CUR()+'</b><span>'+I18N.t("pj.budgets")+'</span></div>';
 var h="";
 PROJ.forEach(function(p,i){
  var ts=p.tasks.map(function(id){return T[id]});
  var b=0,dn=0,run=0,need=0;ts.forEach(function(t){b+=t.cost;if(isDone(t.st))dn++;if(t.st==="progress")run++;if(t.st==="approval"||t.st==="input")need++});
  h+='<article class="pj-sheet'+(i==0?' wide':'')+'"><div class="pj-top"><div class="pj-seals">'+p.depts.map(function(d){return seal(d)}).join("")+'</div>'+stChip(p.st,16)+'</div>'
  +'<h2 class="pj-name">'+pick([p.en,p.ar])+'</h2>'
  +'<div class="pj-meta"><div class="pj-m"><i>'+I18N.t("pj.dept")+'</i><b>'+p.depts.map(function(d){return pick(DN[d])}).join(I18N.ar()?"، ":", ")+'</b></div><div class="pj-m"><i>'+I18N.t("pj.deadline")+'</i><b>'+pick(p.deadline)+'</b></div><div class="pj-m"><i>'+I18N.t("pj.budget")+'</i><b>'+m2(b)+' '+CUR()+'</b></div></div>'
  +'<div class="pj-nums"><div class="pj-nm"><b>'+nd(ts.length)+'</b><span>'+I18N.t("pj.scope")+'</span></div><div class="pj-nm"><b>'+nd(run)+'</b><span>'+I18N.t("pj.running")+'</span></div><div class="pj-nm"><b>'+nd(need)+'</b><span>'+I18N.t("pj.need")+'</span></div><div class="pj-nm"><b>'+nd(dn)+'</b><span>'+I18N.t("pj.done")+'</span></div></div>'
  +'<div class="pj-cells">'+ts.map(function(t){return '<span class="'+(isDone(t.st)?"on":"")+'"></span>'}).join("")+'</div>'
  +'<div class="pj-tasks">'+ts.map(function(t){return '<div class="pj-tk" data-o="1"><div>'+stChip(t.st,15)+'<h4>'+pick([t.en,t.ar])+'</h4><small>'+pick(t.agent)+'</small></div><div class="c">'+m2(t.cost)+' '+CUR()+'</div></div>'}).join("")+'</div></article><!--S-->';
 });
 var out=OUT.map(function(id){return T[id]});
 var o='<article class="pj-out"><h2>'+I18N.t("pj.out")+'</h2><p>'+I18N.t("pj.outB")+'</p><div class="pj-orow">'+out.map(function(t){return '<div class="pj-ot" data-o="1">'+stChip(t.st,14)+'<span>'+pick([t.en,t.ar])+'</span></div>'}).join("")+'</div></article>';
 var parts=h.split("<!--S-->");
 $("#grid").innerHTML=parts[0]+parts[1]+o+'<p class="pj-how">'+I18N.t("pj.how")+'</p>';
 $$("[data-o]").forEach(function(e){e.onclick=function(){toast(I18N.t("pj.open"))}});
 $("#newp").onclick=function(){toast(I18N.t("pj.newT"))};
}
document.addEventListener("lang",render);render();

})();
