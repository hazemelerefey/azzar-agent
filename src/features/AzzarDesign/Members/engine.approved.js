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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="settings")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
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

var SEALS={"Marketing": "<path d=\"M9.5 22c0-7 5-11 11.5-12\" /> <circle cx=\"22.5\" cy=\"9.5\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />", "Operations": "<path d=\"M9.5 12h6l-3 4h6l-3 4h6\" /> <circle cx=\"25\" cy=\"22\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\" />"}, MBR=[{"en": "Hazem Elerefy", "ar": "حازم العريفي", "unit": ["Company", "الشركة"], "role": ["Owner", "المالك"], "seal": "", "can": ["Everything at company level, including appointing Admins", "كل حاجة على مستوى الشركة، بما فيها تعيين الأدمنز"], "lock": "owner"}, {"en": "Sara", "ar": "سارة", "unit": ["Marketing", "التسويق"], "role": ["Admin, Marketing", "أدمن، التسويق"], "seal": "Marketing", "can": ["Members, tools and spend of Marketing only", "أعضاء وأدوات وإنفاق التسويق بس"], "lock": "lastadmin"}, {"en": "Omar", "ar": "عمر", "unit": ["Marketing", "التسويق"], "role": ["End user", "مستخدم عادي"], "seal": "Marketing", "can": ["His own tasks in Marketing", "مهامه هو في التسويق"], "lock": ""}, {"en": "Lina", "ar": "لينا", "unit": ["Operations", "العمليات"], "role": ["End user", "مستخدم عادي"], "seal": "Operations", "can": ["Her own tasks in Operations", "مهامها هي في العمليات"], "lock": ""}], ROLES=[{"n": ["Owner", "المالك"], "sc": ["Company level, above Admins", "مستوى الشركة، فوق الأدمنز"], "no": ["No one above, within account isolation", "مفيش حد فوقه، في حدود عزل الحساب"], "dashed": false}, {"n": ["Admin, per department", "أدمن، لكل قسم"], "sc": ["One department only", "قسم واحد بس"], "no": ["Exceed an Owner limit, or act in another department", "يتجاوز حد المالك، أو يتحرك في قسم تاني"], "dashed": false}, {"n": ["End user", "المستخدم العادي"], "sc": ["Their own tasks, in their department", "مهامه هو، في قسمه"], "no": ["Grant themselves more roles or permissions", "يمنح نفسه أدوار أو صلاحيات أكتر"], "dashed": false}, {"n": ["Individual user", "الحساب الفردي"], "sc": ["Their own individual account", "حسابه الفردي هو"], "no": ["Act in a company account", "يتحرك في حساب شركة"], "dashed": true}], UNITS=[{"en": "Marketing", "ar": "التسويق", "seal": "Marketing", "admin": ["Sara", "سارة"], "tools": ["Public research, campaign plan, content calendar, post drafting", "بحث عام، خطة حملة، تقويم محتوى، صياغة منشورات"]}, {"en": "Operations", "ar": "العمليات", "seal": "Operations", "admin": ["Not appointed yet", "مش متعيّن لسه"], "tools": ["None enabled yet", "مفيش أدوات مفعّلة لسه"]}];
var invited=[], audit=[{"who": ["Hazem", "حازم"], "what": ["appointed Sara as Admin of Marketing", "عيّن سارة أدمن لقسم التسويق"], "when": ["12 Nov 2026", "١٢ نوفمبر ٢٠٢٦"]}, {"who": ["Sara", "سارة"], "what": ["invited Omar to Marketing", "وجّهت دعوة لعمر ينضم للتسويق"], "when": ["18 Nov 2026", "١٨ نوفمبر ٢٠٢٦"]}, {"who": ["Sara", "سارة"], "what": ["set the allowed tools of the Marketing agent", "حددت الأدوات المسموحة لوكيل التسويق"], "when": ["20 Nov 2026", "٢٠ نوفمبر ٢٠٢٦"]}], confirmIdx=-1, promoted={};
function nd(s){s=String(s);return I18N.ar()?s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}):s}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function fill(t,r){var s=I18N.t(t);for(var k in r)s=s.split("{"+k+"}").join(r[k]);return s}
function seal(d,cls){var inner='<rect class="tile" x=".6" y=".6" width="30.8" height="30.8" rx="9"/><rect class="frame" x="3.6" y="3.6" width="24.8" height="24.8" rx="6.4"/><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+SEALS[d]+'</g>';if(cls==="mm-useal")inner='<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+SEALS[d]+'</g>';return '<span class="'+(cls||"mm-seal")+'"><svg viewBox="0 0 32 32" aria-hidden="true">'+inner+'</svg></span>'}
function renderCounts(){
 $("#mcount").textContent=fill("mb.memberCount",{n:nd(MBR.length)});
 $("#pcount").textContent=invited.length?nd(invited.length)+" "+I18N.t("mb.waiting"):"";
}
function renderMembers(){
 var h="";
 MBR.forEach(function(m,i){
  var role=promoted[i]?["Admin, "+m.unit[0],"أدمن، "+m.unit[1]]:m.role;
  h+='<div class="mm-row"><span class="mm-ava">'+esc(pick([m.en,m.ar]).charAt(0))+'</span><div style="min-width:0">'
   +'<div class="mm-who"><span class="mm-name">'+esc(pick([m.en,m.ar]))+'</span>'
   +'<span class="mm-unit">'+(m.seal?seal(m.seal,"mm-useal"):"")+esc(pick(m.unit))+'</span>'
   +'<span class="ds-badge">'+esc(pick(role))+'</span></div>'
   +'<p class="mm-can"><b>'+I18N.t("mb.scopeT")+':</b> '+esc(pick(m.can))+'</p>'
   +'<div class="mm-act">';
  if(m.lock==="owner")h+='<p class="mm-lock">'+I18N.t("mb.lockOwner")+'</p>';
  else if(m.lock==="lastadmin"&&!promoted[i])h+='<p class="mm-lock">'+I18N.t("mb.lockAdmin")+'</p>';
  else if(!promoted[i])h+='<button class="mm-link" data-chg="'+i+'">'+I18N.t("mb.change")+'</button>';
  if(promoted[i])h+='<span class="ds-badge ds-badge--success">'+I18N.t("mb.confirm")+'</span>';
  h+='</div>';
  if(confirmIdx===i){
   var r={n:pick([m.en,m.ar]),d:pick(m.unit)};
   h+='<div class="mm-confirm"><div class="tk-edge"><div class="tk-edge-in">'
    +'<p class="pg-strong" style="margin:0 0 4px">'+fill("mb.confirmQ",r)+'</p>'
    +'<p class="pg-meta" style="margin:0">'+I18N.t("mb.confirmB")+'</p>'
    +'<div class="tk-btnrow"><button class="ds-btn" id="chgok" style="height:38px;padding:0 18px">'+I18N.t("mb.confirm")+'</button>'
    +'<button class="ds-btn--ghost" id="chgno" style="height:38px;padding:0 18px">'+I18N.t("mb.cancel")+'</button></div></div></div></div>';
  }
  h+='</div></div>';
 });
 $("#members").innerHTML=h;
 $$("[data-chg]").forEach(function(b){b.onclick=function(){confirmIdx=+b.getAttribute("data-chg");renderMembers()}});
 if(confirmIdx>=0){
  $("#chgok").onclick=function(){
   var m=MBR[confirmIdx],r={n:pick([m.en,m.ar]),d:pick(m.unit)};
   promoted[confirmIdx]=true;
   audit.unshift({who:[I18N.t("mb.you"),I18N.t("mb.you")],what:[fill("mb.auditRole",{n:m.en,d:m.unit[0]}),fill("mb.auditRole",{n:m.ar,d:m.unit[1]})],when:[I18N.t("mb.justNow"),I18N.t("mb.justNow")]});
   confirmIdx=-1;toast(fill("mb.applied",r));renderAll();
  };
  $("#chgno").onclick=function(){confirmIdx=-1;renderMembers()};
 }
}
function renderPending(){
 var h="";
 invited.forEach(function(em){
  h+='<div class="mm-pend"><span class="mm-a-ic">@</span><div style="min-width:0"><b dir="ltr">'+esc(em)+'</b><br><span>'+I18N.t("mb.invitedNote")+'</span></div></div>';
 });
 $("#pending").innerHTML=h;
}
function renderAudit(){
 var h="";
 audit.slice(0,6).forEach(function(a){
  h+='<div class="mm-a"><span class="mm-a-ic">'+esc(pick(a.who).charAt(0))+'</span><div style="min-width:0"><div class="mm-a-t">'+esc(pick(a.who))+" "+esc(pick(a.what))+'</div><div class="mm-a-w">'+esc(pick(a.when))+'</div></div></div>';
 });
 $("#audit").innerHTML=h;
}
function renderRoles(){
 var h="";
 ROLES.forEach(function(r,i){
  h+='<article class="mm-role'+(r.dashed?" dashed":"")+'"><div class="mm-role-n">'+nd("0"+(i+1))+'</div>'
   +'<div class="mm-role-t">'+esc(pick(r.n))+'</div>'
   +(r.dashed?'<div class="mm-role-x">'+I18N.t("mb.extT")+'</div>':"")
   +'<p><b>'+I18N.t("mb.scopeT")+':</b> '+esc(pick(r.sc))+'</p>'
   +'<p><b>'+I18N.t("mb.cannotT")+':</b> '+esc(pick(r.no))+'</p></article>';
 });
 $("#roles").innerHTML=h;
}
function renderUnits(){
 var h="";
 UNITS.forEach(function(u){
  h+='<article class="mm-unit-c">'+seal(u.seal,"mm-useal2")+'<div style="min-width:0"><h3 class="mm-unit-n">'+esc(pick([u.en,u.ar]))+'</h3>'
   +'<div class="mm-kv"><i>'+I18N.t("mb.adminL")+'</i><b>'+esc(pick(u.admin))+'</b></div>'
   +'<div class="mm-kv" style="margin-top:8px"><i>'+I18N.t("mb.toolsL")+'</i><b>'+esc(pick(u.tools))+'</b></div></div></article>';
 });
 $("#units").innerHTML=h;
}
function renderAll(){renderCounts();renderMembers();renderPending();renderAudit();renderRoles();renderUnits()}
$("#invgo").onclick=function(){
 var v=$("#inv").value.trim();
 if(!v||!v.includes("@")){$("#inverr").hidden=false;$("#inv").focus();return}
 $("#inverr").hidden=true;invited.push(v);$("#inv").value="";
 audit.unshift({who:[I18N.t("mb.you"),I18N.t("mb.you")],what:[fill("mb.auditInvite",{e:v}),fill("mb.auditInvite",{e:v})],when:[I18N.t("mb.justNow"),I18N.t("mb.justNow")]});
 renderAll();
};
document.addEventListener("lang",renderAll);
renderAll();

})();
