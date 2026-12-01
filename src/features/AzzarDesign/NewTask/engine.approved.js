/* eslint-disable no-undef, object-shorthand, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, no-empty, regexp/prefer-d, unicorn/prefer-at, unicorn/prefer-array-find */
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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="tasks")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
function openSearch(){var s=$("#srch");if(!s)return;s.hidden=false;$("#sq").value="";fill("");setTimeout(function(){$("#sq").focus()},30)}
function fill(q){var h="";Object.keys(V).forEach(function(k){var title=I18N.t("sec."+k+".t");if(title.toLowerCase().indexOf(q.toLowerCase())>-1)h+='<button data-go="'+k+'"><svg class="i"><use href="#i-'+V[k].i+'"/></svg>'+title+'</button>'});$("#sr").innerHTML=h||'<p class="ds-hint" style="padding:8px 12px">'+I18N.t("search.none")+'</p>';$$("#sr [data-go]").forEach(function(b){b.onclick=function(){$("#srch").hidden=true;var f=V[b.dataset.go];if(f&&f.f)location.href=f.f}})}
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

var SCRIPTS=[{"en": "Campaign plan + post drafts", "ar": "خطة حملة + مسودات منشورات", "routeEn": "Marketing manager, research and content specialists", "routeAr": "مدير التسويق, متخصصو البحث والمحتوى", "critEn": "Plan covers 4 weeks\n3 post drafts per platform\nSources cited", "critAr": "الخطة تغطي ٤ أسابيع\n٣ مسودات لكل منصة\nالمصادر موثقة"}, {"en": "Competitor research", "ar": "بحث منافسين", "routeEn": "Marketing manager, research specialist", "routeAr": "مدير التسويق, متخصص البحث", "critEn": "5 competitors compared\nPrices in EGP\nSources cited", "critAr": "مقارنة ٥ منافسين\nالأسعار بالجنيه\nالمصادر موثقة"}, {"en": "Content calendar", "ar": "تقويم محتوى", "routeEn": "Marketing manager, content specialist", "routeAr": "مدير التسويق, متخصص المحتوى", "critEn": "30 days planned\n2 posts per day\nDrafts labelled AI-generated", "critAr": "٣٠ يومًا مخططة\nمنشوران يوميًا\nالمسودات موسومة كمولّدة بالذكاء الاصطناعي"}];
var OWNERS=[{"en": "Marketing department", "ar": "قسم التسويق"}, {"en": "Ramadan campaign (project)", "ar": "حملة رمضان (مشروع)"}, {"en": "Myself, no department", "ar": "بنفسي، بدون قسم"}];
var FILES=[["logo-v3.pdf", "شعار-البراند.pdf"], ["brand-voice.docx", "نبرة-البراند.docx"], ["product-photos.zip", "صور-المنتجات.zip"]];
var APPR=[["web.research","nt.a0"],["brand.files.read","nt.a1"],["data.spend","nt.a2"]];
var typeIdx=0, langIdx=0, attached=[];
function typeSub(sc){return pick([sc.routeEn,sc.routeAr])}
function renderTypes(){
 $("#types").innerHTML=SCRIPTS.map(function(sc,i){
  return '<button class="nt-type" role="radio" aria-checked="'+(i===typeIdx)+'" data-t="'+i+'">'
   +'<span class="nt-type-t">'+pick([sc.en,sc.ar])+'</span>'
   +'<span class="nt-type-s">'+typeSub(sc)+'</span></button>'}).join("");
 $$("#types [data-t]").forEach(function(b){b.onclick=function(){typeIdx=+b.dataset.t;critDirty=false;renderTypes();renderRoute();renderCrit()}});
}
function renderOwners(){
 $("#owner").innerHTML=OWNERS.map(function(o,i){return '<option value="'+i+'">'+pick([o.en,o.ar])+'</option>'}).join("");
 $("#owner").onchange=renderRoute;
}
function renderRoute(){
 var sc=SCRIPTS[typeIdx], oi=+$("#owner").value||0;
 $("#route").textContent = oi===2 ? I18N.t("nt.routeSelf") : typeSub(sc);
}
var critDirty=false;
function renderCrit(){ if(critDirty)return; $("#crit").value = pick([SCRIPTS[typeIdx].critEn, SCRIPTS[typeIdx].critAr]) }
$("#crit").oninput=function(){critDirty=true};
function renderDue(){ var d=$("#due"); d.value=I18N.t("nt.dueVal"); d.dir=I18N.ar()?"rtl":"ltr" }
function renderLangs(){
 $("#langs").innerHTML=[0,1,2].map(function(i){
  return '<button role="radio" aria-checked="'+(i===langIdx)+'" aria-pressed="'+(i===langIdx)+'" data-l="'+i+'">'+I18N.t("nt.langs."+i)+'</button>'}).join("");
 $$("#langs [data-l]").forEach(function(b){b.onclick=function(){langIdx=+b.dataset.l;renderLangs()}});
}
function renderFiles(){
 $("#files").innerHTML=attached.length?attached.map(function(f,i){
  return '<span class="nt-file"><svg class="i" style="width:12px;height:12px"><use href="#i-paperclip"/></svg>'+pick([f[0],f[1]])+'<button data-rm="'+i+'" aria-label="'+I18N.t("nt.attach")+'">x</button></span>'}).join("")
  :'<span class="nt-hint">'+I18N.t("nt.none")+'</span>';
 $$("#files [data-rm]").forEach(function(b){b.onclick=function(){attached.splice(+b.dataset.rm,1);renderFiles()}});
}
function renderAppr(){
 $("#appr").innerHTML=APPR.map(function(a,i){
  return '<label><input type="checkbox" data-a="'+i+'"><span><b>'+a[0]+'</b><span>'+I18N.t(a[1])+'</span></span></label>'}).join("");
}
$("#brief").oninput=function(){$("#errbrief").hidden=true};
$("#attach").onclick=function(){attached=FILES.slice();renderFiles()};
function renderReceipt(){
 var sc=SCRIPTS[typeIdx], oi=+$("#owner").value||0;
 var ap=$$("#appr input:checked").map(function(x){return I18N.t(APPR[+x.dataset.a][1])});
 var rows=[[I18N.t("nt.recapType"),pick([sc.en,sc.ar])],
  [I18N.t("nt.recapOwner"),pick([OWNERS[oi].en,OWNERS[oi].ar])],
  [I18N.t("nt.recapDue"),$("#due").value||I18N.t("nt.none")],
  [I18N.t("nt.recapLang"),I18N.t("nt.langs."+langIdx)],
  [I18N.t("nt.recapRoute"),$("#route").textContent],
  [I18N.t("nt.recapFiles"),attached.length?attached.map(function(f){return pick([f[0],f[1]])}).join(", "):I18N.t("nt.none")],
  [I18N.t("nt.recapAppr"),ap.length?ap.join(", "):I18N.t("nt.none")],
  [I18N.t("nt.recapPub"),I18N.t("nt.pubNone")]];
 $("#created").innerHTML='<div class="nt-receipt"><div class="nt-receipt-h">'+stFig("created",26)
  +'<h2>'+I18N.t("nt.createdT")+'</h2><span class="nt-k">T-109</span></div>'
  +'<p class="nt-hint" style="margin:0">'+I18N.t("nt.createdB")+'</p>'
  +'<dl class="nt-recap">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join("")+'</dl>'
  +'<div class="nt-receipt-f"><a class="ds-btn" href="task-standalone.html" style="text-decoration:none;height:42px;display:inline-flex;align-items:center;padding:0 20px">'+I18N.t("nt.openTask")+'</a>'
  +'<button class="ds-btn--ghost" id="another" style="height:42px;padding:0 18px">'+I18N.t("nt.another")+'</button></div></div>';
 $("#another").onclick=function(){$("#created").hidden=true;$("#sheet").hidden=false;$("#brief").value="";};
}
$("#launch").onclick=function(){
 if(!$("#brief").value.trim()){$("#errbrief").hidden=false;$("#brief").focus();return}
 $("#errbrief").hidden=true;$("#setup").hidden=true;
 $("#sheet").hidden=true;$("#created").hidden=false;renderReceipt();
 window.scrollTo({top:0,behavior:"smooth"});
};
$("#setupbtn").onclick=function(){
 var s=$("#setup"), show=s.hidden;
 s.hidden=!show; $("#sheet").hidden=show;
 this.querySelector("span").textContent=I18N.t(show?"nt.setupBack":"nt.setupToggle");
 if(show){
  s.innerHTML='<div class="nt-setup"><h2>'+I18N.t("nt.setupT")+'</h2><ul class="nt-steps">'
   +[0,1,2].map(function(i){return '<li><b>0'+(i+1)+'</b><span>'+I18N.t("nt.steps."+i)+'</span></li>'}).join("")
   +'</ul></div>';
 }
};
function renderAll(){
 renderTypes();renderOwners();renderRoute();renderCrit();renderLangs();renderFiles();renderAppr();renderDue();
}
document.addEventListener("lang",function(){
 var t=typeIdx,o=$("#owner").value;
 renderAll();$("#owner").value=o;renderRoute();renderCrit();
 if(!$("#created").hidden)renderReceipt();
});
renderAll();

})();
