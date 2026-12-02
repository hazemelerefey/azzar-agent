/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, regexp/prefer-d, no-redeclare */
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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="help")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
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

var QA=[{"q": ["Who do I talk to?", "مع من أتحدث؟"], "a": ["Only AZZAR. Write what you need on Home or in a task, and AZZAR scopes it, routes it to the right department, and comes back with the answer or a delivery.", "AZZAR فقط. اكتب ما تحتاجه في الرئيسية أو في مهمة، وAZZAR يحدد نطاقها ويوجهها للقسم المناسب ويعود إليك بالإجابة أو التسليم."]}, {"q": ["What is a task?", "ما هي المهمة؟"], "a": ["Every request becomes a task with a clear status, from Created to Accepted. You follow it, add details, and approve or reject the delivery from the task page.", "كل طلب يصبح مهمة لها حالة واضحة، من \"أُنشئت\" إلى \"قُبلت\". تتابعها وتضيف تفاصيل وتوافق على التسليم أو ترفضه من صفحة المهمة."]}, {"q": ["When am I asked to approve?", "متى تُطلب موافقتي؟"], "a": ["On anything that spends money, leaves the company, or changes a decision. Approvals appear in your Briefing and inside the task itself.", "على أي شيء يصرف مالًا أو يغادر الشركة أو يغيّر قرارًا. تظهر الموافقات في الموجز وداخل المهمة نفسها."]}, {"q": ["How do spend limits work?", "كيف تعمل حدود الإنفاق؟"], "a": ["Each department has a monthly limit in EGP. AZZAR stops and asks you before anything crosses it. You set the limits on the Spend limits page.", "لكل قسم حد شهري بالجنيه المصري. يتوقف AZZAR ويسألك قبل تجاوزه. تضبط الحدود من صفحة حدود الإنفاق."]}, {"q": ["Where do agents come from?", "من أين يأتي الوكلاء؟"], "a": ["Your roster starts with AZZAR, the department managers and their specialists. You can install more from the Marketplace.", "يبدأ فريقك بAZZAR ومديري الأقسام ومتخصصيهم. وتقدر تثبّت المزيد من المتجر."]}], LIVE=[{"k": ["A decision waiting for you", "قرار ينتظرك"], "v": ["Briefing and the task page", "الموجز وصفحة المهمة"]}, {"k": ["Spend and limits", "الإنفاق والحدود"], "v": ["Spend limits", "حدود الإنفاق"]}, {"k": ["Who is in your team", "من في فريقك"], "v": ["My Agents and Departments", "وكلائي والأقسام"]}, {"k": ["What AZZAR remembers", "ما يتذكره AZZAR"], "v": ["Memory", "الذاكرة"]}];
var sel=0;
function fill(t,r){var s=I18N.t(t);for(var k in r)s=s.split("{"+k+"}").join(r[k]);return s}
function vis(){var q=($("#hq").value||"").trim().toLowerCase();return QA.map(function(x,i){return (!q||pick(x.q).toLowerCase().includes(q)||pick(x.a).toLowerCase().includes(q))?i:-1}).filter(function(i){return i>=0})}
function renderList(){
 var v=vis(),h="";
 if(!v.includes(sel)&&v.length)sel=v[0];
 QA.forEach(function(x,i){if(!v.includes(i))return;
  h+='<button class="hp-q'+(i===sel?" on":"")+'" role="option" aria-selected="'+(i===sel)+'" data-q="'+i+'">'+pick(x.q)+'</button>'});
 $("#qlist").innerHTML=h;
 $$("#qlist .hp-q").forEach(function(b){b.onclick=function(){sel=+b.getAttribute("data-q");renderAll()}});
 $("#hnone").hidden=v.length>0;
 $("#qcount").textContent=v.length===1?I18N.t("hp.count1"):fill("hp.count",{n:String(v.length)});
}
function renderSheet(){
 var v=vis(),el=$("#sheet");
 if(!v.length){el.innerHTML="";return}
 var x=QA[sel];
 el.innerHTML='<span class="hp-tag">'+I18N.t("hp.qtag")+" "+(sel+1)+'</span><h2>'+pick(x.q)+'</h2><p>'+pick(x.a)+'</p>';
}
function renderTiles(){
 var h="";
 LIVE.forEach(function(t){h+='<div class="hp-tile"><i>'+pick(t.k)+'</i><b>'+pick(t.v)+'</b></div>'});
 $("#tiles").innerHTML=h;
}
function renderAll(){renderList();renderSheet();renderTiles()}
$("#hq").addEventListener("input",renderAll);
document.addEventListener("lang",renderAll);
renderAll();

})();
