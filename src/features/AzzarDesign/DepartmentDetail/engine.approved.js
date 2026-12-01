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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="departments")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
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

var SEALS={"mgr": "<path d=\"M9.5 22c0-7 5-11 11.5-12\" /> <circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "camp": "<path d=\"M9.5 22c0-7 5-11 11.5-12\"/><path d=\"M24.8 12.2l1.6 1.6M26.2 9.5h2.2M24.8 6.8l1.6-1.6\"/><circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "lead": "<path d=\"M9.5 22c0-7 5-11 11.5-12\"/><circle cx=\"12\" cy=\"20\" r=\"1.5\"/><circle cx=\"16.5\" cy=\"15.5\" r=\"1.5\"/><circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "res": "<circle cx=\"14.5\" cy=\"14\" r=\"4.5\" /> <path d=\"M18 17.5l3.5 3.5\" /> <circle cx=\"23.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "brand": "<path d=\"M10 21c1.5-5 4-8 7-9M14 21c1.5-4 3.5-6.5 6-7.5\" /> <circle cx=\"22.5\" cy=\"10\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />"}, AG=[{"k": "mgr", "en": "Marketing Manager", "ar": "مدير التسويق", "st": "progress", "spend": 14.2, "mgr": true, "nowEn": "Splitting the Ramadan brief across three specialists.", "nowAr": "بيقسّم ملخص رمضان على ثلاث متخصصين."}, {"k": "camp", "en": "Campaigns Specialist", "ar": "متخصص الحملات", "st": "progress", "spend": 36.9, "nowEn": "Drafting 7 posts for the week.", "nowAr": "بيكتب ٧ منشورات للأسبوع."}, {"k": "lead", "en": "Leads Specialist", "ar": "متخصص العملاء المحتملين", "st": "created", "spend": 6.4, "nowEn": "Queued: lead list for the Ramadan offer.", "nowAr": "في الانتظار: قايمة عملاء لعرض رمضان."}, {"k": "res", "en": "Research Specialist", "ar": "متخصص البحث", "st": "delivered", "spend": 19.8, "nowEn": "Delivered 9 facts, each with its page.", "nowAr": "سلّم ٩ حقايق، كل واحدة بصفحتها."}, {"k": "brand", "en": "Brand Specialist", "ar": "متخصص العلامة التجارية", "st": "input", "spend": 6.8, "nowEn": "Waiting for your brand voice guide.", "nowAr": "منتظر دليل نبرة علامتك."}], TK=[{"id": "t1", "en": "Ramadan campaign plan and post drafts", "ar": "خطة حملة رمضان ومسودات المنشورات", "st": "approval", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 120, "scope": ["Campaign plan, calendar and post drafts for a Cairo workshop", "خطة حملة وتقويم ومسودات منشورات لورشة في القاهرة"], "wait": 26}, {"id": "t2", "en": "Competitor research: Cairo delivery apps", "ar": "بحث المنافسين: تطبيقات التوصيل في القاهرة", "st": "delivered", "dept": ["Marketing", "التسويق"], "agent": ["Research Specialist", "متخصص البحث"], "cost": 85, "scope": ["Cited public research on delivery apps in Cairo", "بحث عام موثّق عن تطبيقات التوصيل في القاهرة"]}, {"id": "t3", "en": "Weekly content calendar, April", "ar": "تقويم المحتوى الأسبوعي، أبريل", "st": "input", "dept": ["Marketing", "التسويق"], "agent": ["Campaigns Specialist", "متخصص الحملات"], "cost": 105, "scope": ["Content calendar; the week to prioritise is missing", "تقويم محتوى؛ أسبوع الأولوية غير محدد"]}], FILES=[["Brand logo", "شعار العلامة", "PDF"], ["Brand voice", "نبرة العلامة", "DOCX"], ["Product images", "صور المنتجات", "ZIP"]], TOOLS=[["Public research", "بحث عام"], ["Campaign plan", "خطة حملة"], ["Content calendar", "تقويم محتوى"], ["Post drafting", "كتابة منشورات"]];
function nd(n){n=String(n);return I18N.ar()?n.replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}):n}
function m2(n){return nd(n.toFixed(2))}
function CUR(){return I18N.ar()?"ج.م":"EGP"}
function seal(k,c,mgr){return '<span class="dd-seal '+(c||"")+'"><svg viewBox="0 0 32 32" aria-hidden="true"><rect class="tile" x=".6" y=".6" width="30.8" height="30.8" rx="9"/>'+(mgr?'<rect class="frame" x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4"/>':"")+'<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SEALS[k]+'</g></svg></span>'}
function render(){
 $("#hseal").innerHTML=seal("mgr","",true);
 $("#dname").textContent=pick(["Marketing","التسويق"]);$("#owner").textContent=pick(["Sara","سارة"]);
 $("#dst").innerHTML=stChip("progress",17);
 $("#mgr").innerHTML=seal("mgr","lg",true)+'<div><div class="dd-cap">'+I18N.t("dd.mgr")+'</div><div class="dd-nm">'+pick(["Marketing Manager","مدير التسويق"])+'</div></div>'+stChip("progress",16)+'<p class="dd-p">'+I18N.t("dd.reports")+'</p><div><div class="dd-cap">'+I18N.t("dd.tools")+'</div><div class="dd-tl">'+TOOLS.map(function(t){return '<span>'+pick(t)+'</span>'}).join("")+'</div></div>';
 var cost=84.1,limit=120;
 $("#spend").innerHTML='<div class="dd-cap" style="margin:0">'+I18N.t("dd.spend")+'</div><div class="dd-big"><b>'+m2(cost)+' '+CUR()+'</b><span>'+I18N.t("dd.of")+' '+nd(limit)+' '+CUR()+', '+m2(limit-cost)+' '+CUR()+' '+I18N.t("dd.left")+'</span></div><div class="dd-track"><div class="dd-fill" style="width:'+(cost/limit*100)+'%"></div><div class="dd-tick"></div></div>'
  +'<div><div class="dd-cap">'+I18N.t("dd.by")+'</div><div class="dd-seg">'+AG.map(function(a){return '<i style="flex:'+a.spend+'"></i>'}).join("")+'</div></div>'
  +'<div class="dd-leg">'+AG.map(function(a){return '<div class="dd-lg">'+seal(a.k,"sm",a.mgr)+'<b>'+m2(a.spend)+'</b><span>'+pick([a.en,a.ar])+'</span></div>'}).join("")+'</div>';
 $("#specs").innerHTML=AG.slice(1).map(function(a){return '<article class="dd-sp" data-open="1"><div class="dd-sp-top">'+seal(a.k)+stChip(a.st,15)+'</div><div class="dd-nm">'+pick([a.en,a.ar])+'</div><div><div class="dd-cap">'+I18N.t("dd.now")+'</div><p>'+pick([a.nowEn,a.nowAr])+'</p></div></article>'}).join("");
 $("#tasks").innerHTML=TK.map(function(t){return '<article class="dd-tk" data-open="1"><div>'+stChip(t.st,16)+'<h3>'+pick([t.en,t.ar])+'</h3><small>'+pick(t.agent)+'</small></div><div><div class="dd-cap" style="margin-bottom:2px">'+I18N.t("dd.taskCost")+'</div><div class="c">'+m2(t.cost)+' '+CUR()+'</div></div></article>'}).join("");
 $("#files").innerHTML=FILES.map(function(f){return '<div class="dd-fl" data-open="1"><b>'+f[2]+'</b><span>'+pick([f[0],f[1]])+'</span></div>'}).join("");
 $$("[data-open]").forEach(function(e){e.onclick=function(){toast(I18N.t("dd.open"))}});
}
document.addEventListener("lang",render);render();

})();
