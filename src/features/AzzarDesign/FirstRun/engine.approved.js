/* eslint-disable no-undef */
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
$$("[data-view]").forEach(function(a){if(!a.closest("#nav,.ds-side__foot"))return;if(a.dataset.view==="home")a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
function openSearch(){var s=$("#srch");if(!s)return;s.hidden=false;$("#sq").value="";fill("");setTimeout(function(){$("#sq").focus()},30)}
function fill(q){var h="";Object.keys(V).forEach(function(k){var title=I18N.t("sec."+k+".t");if(title.toLowerCase().includes(q.toLowerCase()))h+='<button data-go="'+k+'"><svg class="i"><use href="#i-'+V[k].i+'"/></svg>'+title+'</button>'});$("#sr").innerHTML=h||'<p class="ds-hint" style="padding:8px 12px">'+I18N.t("search.none")+'</p>';$$("#sr [data-go]").forEach(function(b){b.onclick=function(){$("#srch").hidden=true;var f=V[b.dataset.go];if(f&&f.f)location.href=f.f}})}
var sb=$("[data-act=search]");if(sb)sb.onclick=openSearch;
var sq=$("#sq");if(sq){sq.oninput=function(){fill(this.value)};sq.onkeydown=function(e){if(e.key==="Enter"){var f=$("#sr [data-go]");if(f)f.click()}}}
var sx=$("#sx");if(sx)sx.onclick=function(){$("#srch").hidden=true};
var sm=$("#srch");if(sm)sm.onclick=function(e){if(e.target===this)this.hidden=true};
var lb=$("#langbtn");if(lb)lb.onclick=function(){I18N.set(I18N.lang()==="ar"?"en":"ar")};
I18N.apply();

var ta=$("#ta");
RADIO("#m-mode [data-mode]",function(b){$("#modeLbl").textContent=I18N.t("home.mode."+b.dataset.mode)});
RADIO("#m-model [data-model]",function(b){$("#modelName").textContent=b.dataset.model});
$$("#strip [data-model]").forEach(function(b){b.onclick=function(){$("#modelName").textContent=b.dataset.model;$$("#m-model [data-model]").forEach(function(x){x.setAttribute("aria-checked",String(x.dataset.model===b.dataset.model))});toast(I18N.t("home.modelset")+b.dataset.model)}});
$$("#levels button").forEach(function(b){b.onclick=function(){$$("#levels button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});$("#levelName").textContent=I18N.t("home.level."+b.dataset.level)}});
$$("[data-attach]").forEach(function(b){b.onclick=function(){closeMenus0();var c=document.createElement("button");c.className="ds-chip";c.innerHTML='<svg class="i"><use href="#i-paperclip"/></svg>'+I18N.t("home.attach."+b.dataset.attach)+' <svg class="i" style="width:12px;height:12px"><use href="#i-x"/></svg>';c.title="Remove";c.onclick=function(){c.remove()};$("#tags").appendChild(c)}});
$$("[data-toggle]").forEach(function(b){b.onclick=function(){var on=b.getAttribute("aria-checked")!=="true";b.setAttribute("aria-checked",String(on));$("#"+b.dataset.toggle).hidden=!on}});
$("#stripx").onclick=function(){$("#strip").hidden=true;var tg=$("[data-toggle=strip]");if(tg)tg.setAttribute("aria-checked","false")};
$$("[data-prompt-key]").forEach(function(b){b.onclick=function(){ta.value=I18N.t(b.dataset.promptKey);ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}});
function send(){var t=ta.value.trim();if(!t){var c=$("#comp");c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake");ta.focus();return}
 ta.value="";$("#tags").innerHTML="";$("#hero").hidden=true;$("#ideas").hidden=true;$("#strip").hidden=true;var th=$("#thread");th.hidden=false;
 var u=document.createElement("div");u.className="ds-bubble ds-bubble--user";u.textContent=t;
 var a=document.createElement("div");a.className="ds-bubble";a.innerHTML='<ul class="ds-steps"></ul><p class="ds-hint" style="color:var(--ds-text);margin:14px 0 0" hidden></p><div style="display:flex;gap:8px;margin-top:14px" hidden><button class="ds-btn--ghost" style="height:36px" data-toast-key="home.copied">'+I18N.t("home.copy")+'</button><button class="ds-btn--ghost" style="height:36px" data-toast-key="home.regening">'+I18N.t("home.regen")+'</button></div>';
 th.appendChild(u);th.appendChild(a);var ul=$("ul",a),S=[I18N.t("home.step1"),I18N.t("home.step2"),I18N.t("home.step3"),I18N.t("home.step4")],k=0;
 S.forEach(function(s){var li=document.createElement("li");li.innerHTML='<span class="dot"></span>'+s;ul.appendChild(li)});
 $$("[data-toast-key]",a).forEach(function(b){b.onclick=function(){toast(I18N.t(b.dataset.toastKey)+" "+I18N.t("toast.demo"))}});
 (function n(){var L=ul.children;if(k>0)L[k-1].className="done";if(k<L.length){L[k].className="on";k++;setTimeout(n,800)}else{var p=$("p",a);p.hidden=false;p.textContent=I18N.t("home.demoReply");p.nextElementSibling.hidden=false}})()}
$("#send").onclick=send;ta.onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}};
var railIll=$("#railIll");if(railIll)railIll.innerHTML="<svg viewBox=\"0 0 160 92\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"40\" y=\"22\" width=\"80\" height=\"58\" rx=\"18\" style=\"fill:var(--ds-ill-cut,#06070a)\" stroke-opacity=\".7\"/><rect x=\"50\" y=\"38\" width=\"60\" height=\"16\" rx=\"8\" stroke-opacity=\".9\"/><circle cx=\"68\" cy=\"46\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"92\" cy=\"46\" r=\"2.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M80 22V10\" stroke-opacity=\".6\"/><circle cx=\"80\" cy=\"8\" r=\"3\" fill=\"currentColor\" fill-opacity=\".8\" stroke=\"none\"/><path d=\"M62 68h36\" stroke-width=\"3\" stroke-opacity=\".3\"/></svg>";
function closeMenus0(){$$(".ds-menu").forEach(function(m){m.hidden=true});$$("[data-menu]").forEach(function(b){b.setAttribute("aria-expanded","false")})}

})();
(function(){var b=document.getElementById("frgo");if(b)b.addEventListener("click",function(){var ta=document.getElementById("ta");if(ta){ta.scrollIntoView({block:"center"});ta.focus()}})})();
