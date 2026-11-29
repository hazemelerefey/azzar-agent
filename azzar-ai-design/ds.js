/* Obsidian Pearl v1.6 - behaviour only (no visual effects). Zero dependencies. Public API: window.DS
   DS.setTheme("dark"|"light"|"auto") · DS.getTheme() · DS.toast(text) · DS.openModal(id) · DS.closeModal() · DS.openDrawer(id) · DS.closeDrawer() · DS.busy(button,bool) · DS.accordion(el) · DS.copyToClipboard(text,btn) · DS.resizablePanels(workspace) · DS.addAttachment(tray,file) · DS.setUploadProgress(att,pct) · DS.toolStatus(card,status) · DS.announce(text) · DS.init(root)
   Markup hooks: [data-theme-toggle], data-menu, data-toast, data-collapse, data-modal, data-drawer, data-close, [role=tablist], [role=radiogroup], .ds-seg, [role=switch],
   .ds-chip[aria-pressed], .ds-slider, .ds-alert__close, .ds-combobox. Every widget is keyboard operable. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var DS=window.DS={};
/* theme: preference "dark" | "light" | "auto" kept in localStorage("ds-theme"); written to <html data-theme>. Put the no-flash snippet from README in <head>. */
var KEY="ds-theme";
function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
DS.getTheme=function(){return document.documentElement.getAttribute("data-theme")||"dark"};
DS.resolvedTheme=function(){var t=DS.getTheme();return t==="auto"?(window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):t};
DS.setTheme=function(t,persist){if(t!=="dark"&&t!=="light"&&t!=="auto")return;document.documentElement.setAttribute("data-theme",t);if(persist!==false){try{localStorage.setItem(KEY,t)}catch(e){}}
 $$("[data-theme-toggle]").forEach(function(b){var l=DS.resolvedTheme()==="light";b.setAttribute("aria-pressed",String(l));b.setAttribute("aria-label",l?"Switch to dark theme":"Switch to light theme")});
 document.dispatchEvent(new CustomEvent("ds:theme",{detail:{theme:t,resolved:DS.resolvedTheme()}}))};
function bindTheme(root){$$("[data-theme-toggle]",root).forEach(function(b){if(!once(b,"theme"))return;b.addEventListener("click",function(){DS.setTheme(DS.resolvedTheme()==="light"?"dark":"light")});var l=DS.resolvedTheme()==="light";b.setAttribute("aria-pressed",String(l));b.setAttribute("aria-label",l?"Switch to dark theme":"Switch to light theme")})}
if(window.matchMedia){var mq=matchMedia("(prefers-color-scheme: light)");var onmq=function(){if(DS.getTheme()==="auto")DS.setTheme("auto",false)};mq.addEventListener?mq.addEventListener("change",onmq):mq.addListener&&mq.addListener(onmq)}
if(!document.documentElement.hasAttribute("data-theme")){var st=stored();if(st==="dark"||st==="light"||st==="auto")document.documentElement.setAttribute("data-theme",st)}

function once(el,key){if(el["_ds"+key])return false;el["_ds"+key]=1;return true}
function visible(list){return list.filter(function(e){return !e.hidden&&e.offsetParent!==null})}

/* toast */
DS.toast=function(t){var e=$(".ds-toast");if(!e){e=document.createElement("div");e.className="ds-toast";e.setAttribute("role","status");e.setAttribute("aria-live","polite");document.body.appendChild(e)}e.textContent=t;e.classList.add("show");clearTimeout(DS.toast.t);DS.toast.t=setTimeout(function(){e.classList.remove("show")},2400)};

/* busy state for buttons */
DS.busy=function(b,on){if(on){if(!$(".ds-btn__spin",b)){var s=document.createElement("span");s.className="ds-spinner ds-btn__spin";s.setAttribute("aria-hidden","true");b.appendChild(s)}b.setAttribute("aria-busy","true")}else b.removeAttribute("aria-busy")};

/* modal + drawer: focus trap, Escape, backdrop click, focus return */
var layer=null,ret=null;
function openLayer(el,sel){if(!el)return;DS.closeAllMenus();ret=document.activeElement;layer=el;el.hidden=false;document.body.style.overflow="hidden";
 var box=$(sel,el)||el;if(!box.hasAttribute("role")){box.setAttribute("role","dialog");box.setAttribute("aria-modal","true")}
 var f=visible($$(FOCUSABLE,el));(f[0]||box).focus&&(f[0]||box).focus()}
function closeLayer(){if(!layer)return;layer.hidden=true;layer=null;document.body.style.overflow="";if(ret&&ret.focus)ret.focus();ret=null}
DS.openModal=function(id){openLayer(document.getElementById(id),".ds-modal__box")};DS.closeModal=closeLayer;
DS.openDrawer=function(id){openLayer(document.getElementById(id),".ds-drawer__panel")};DS.closeDrawer=closeLayer;
document.addEventListener("keydown",function(e){if(!layer)return;if(e.key==="Escape"){e.preventDefault();closeLayer();return}
 if(e.key==="Tab"){var f=visible($$(FOCUSABLE,layer));if(!f.length){e.preventDefault();return}var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
document.addEventListener("click",function(e){var o=e.target.closest("[data-modal]");if(o){e.preventDefault();DS.openModal(o.dataset.modal);return}
 o=e.target.closest("[data-drawer]");if(o){e.preventDefault();DS.openDrawer(o.dataset.drawer);return}
 if(layer&&(e.target.closest("[data-close]")||e.target===layer))closeLayer()});

/* menus: aria-expanded, arrow keys, Home/End, type-ahead first letter, Escape returns focus, outside click closes */
DS.closeAllMenus=function(focusBack){$$(".ds-menu,.ds-popover").forEach(function(m){if(!m.hidden){m.hidden=true;var t=$('[data-menu="'+m.id+'"]');if(t){t.setAttribute("aria-expanded","false");if(focusBack)t.focus()}}})};
function items(m){return $$('[role^=menuitem],.ds-menu__item',m).filter(function(i){return i.getAttribute("aria-disabled")!=="true"&&!i.disabled})}
function bindMenus(root){$$("[data-menu]",root).forEach(function(b){if(!once(b,"menu"))return;var m=document.getElementById(b.dataset.menu);if(!m)return;b.setAttribute("aria-haspopup",m.classList.contains("ds-popover")?"dialog":"menu");b.setAttribute("aria-expanded",String(!m.hidden));
 function open(first){var was=!m.hidden;DS.closeAllMenus();if(was)return;m.hidden=false;b.setAttribute("aria-expanded","true");var it=items(m);if(it.length){it.forEach(function(i){i.tabIndex=-1});var ck=it.filter(function(i){return i.getAttribute("aria-checked")==="true"})[0];(first===-1?it[it.length-1]:(ck||it[0])).focus()}else{var f=visible($$(FOCUSABLE,m))[0];f&&f.focus()}}
 b.addEventListener("click",function(e){e.stopPropagation();open(0)});
 b.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();open(0)}else if(e.key==="ArrowUp"){e.preventDefault();open(-1)}});
 m.addEventListener("keydown",function(e){var it=items(m),i=it.indexOf(document.activeElement);
  if(e.key==="ArrowDown"){e.preventDefault();it[(i+1)%it.length].focus()}
  else if(e.key==="ArrowUp"){e.preventDefault();it[(i-1+it.length)%it.length].focus()}
  else if(e.key==="Home"){e.preventDefault();it[0].focus()}else if(e.key==="End"){e.preventDefault();it[it.length-1].focus()}
  else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();DS.closeAllMenus(true)}
  else if(e.key==="Tab"){DS.closeAllMenus()}
  else if(e.key.length===1&&/\S/.test(e.key)){var k=e.key.toLowerCase(),n=it.filter(function(x){return x.textContent.trim().toLowerCase().indexOf(k)===0});if(n.length){e.preventDefault();n[(n.indexOf(document.activeElement)+1)%n.length].focus()}}});
 m.addEventListener("click",function(e){if(e.target.closest(".ds-menu__item"))DS.closeAllMenus(true)})})}
document.addEventListener("click",function(e){if(!e.target.closest(".ds-menu,.ds-popover"))DS.closeAllMenus()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!layer)DS.closeAllMenus(true)});

/* roving-tabindex groups: segmented, radiogroup, tabs. Arrow keys move and select (RTL aware) */
function roving(group,sel,select){var list=function(){return $$(sel,group).filter(function(x){return !x.disabled&&x.getAttribute("aria-disabled")!=="true"})};
 function sync(){var l=list(),on=l.filter(function(x){return select.is(x)})[0]||l[0];l.forEach(function(x){x.tabIndex=x===on?0:-1})}
 sync();
 group.addEventListener("click",function(e){var t=e.target.closest(sel);if(!t||!group.contains(t)||t.getAttribute("aria-disabled")==="true")return;select.set(t,list());sync()});
 group.addEventListener("keydown",function(e){var l=list(),i=l.indexOf(document.activeElement);if(i<0)return;var rtl=getComputedStyle(group).direction==="rtl",n=null;
  if(e.key==="ArrowRight"||e.key==="ArrowDown")n=l[(i+(rtl&&e.key==="ArrowRight"?-1:1)+l.length)%l.length];
  else if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=l[(i+(rtl&&e.key==="ArrowLeft"?1:-1)+l.length)%l.length];
  else if(e.key==="Home")n=l[0];else if(e.key==="End")n=l[l.length-1];
  if(n){e.preventDefault();n.focus();select.set(n,l);sync()}})}
function bindGroups(root){
 $$(".ds-seg",root).forEach(function(g){if(!once(g,"seg"))return;g.setAttribute("role","group");roving(g,"button",{is:function(x){return x.getAttribute("aria-pressed")==="true"},set:function(t,l){l.forEach(function(x){x.setAttribute("aria-pressed",String(x===t))})}})});
 $$("[role=radiogroup]",root).forEach(function(g){if(!once(g,"rg"))return;roving(g,"[role=radio]",{is:function(x){return x.getAttribute("aria-checked")==="true"},set:function(t,l){l.forEach(function(x){x.setAttribute("aria-checked",String(x===t))})}})});
 $$("[role=tablist]",root).forEach(function(g){if(!once(g,"tl"))return;roving(g,"[role=tab]",{is:function(x){return x.getAttribute("aria-selected")==="true"},set:function(t,l){l.forEach(function(x){var on=x===t;x.setAttribute("aria-selected",String(on));var p=document.getElementById(x.getAttribute("aria-controls"));if(p)p.hidden=!on})}})})}

/* switches, chips, slider, collapse, alerts */
function bindSimple(root){
 $$("[role=switch]",root).forEach(function(s){if(!once(s,"sw"))return;s.addEventListener("click",function(){s.setAttribute("aria-checked",String(s.getAttribute("aria-checked")!=="true"))})});
 $$(".ds-chip[aria-pressed]",root).forEach(function(c){if(!once(c,"chip"))return;c.addEventListener("click",function(){c.setAttribute("aria-pressed",String(c.getAttribute("aria-pressed")!=="true"))})});
 $$(".ds-slider",root).forEach(function(r){if(!once(r,"sl"))return;function u(){var p=(r.value-r.min)/(r.max-r.min)*100;r.style.setProperty("--p",p+"%");var o=r.dataset.out&&$(r.dataset.out);if(o)o.textContent=r.value}r.addEventListener("input",u);u()});
 $$("[data-collapse]",root).forEach(function(b){if(!once(b,"col"))return;b.addEventListener("click",function(){var sh=$(".ds-shell"),c=sh.classList.toggle("is-collapsed");b.setAttribute("aria-expanded",String(!c))})});
 $$("[data-toast]",root).forEach(function(b){if(!once(b,"toast"))return;b.addEventListener("click",function(e){e.preventDefault();DS.toast(b.dataset.toast)})});
 $$(".ds-alert__close",root).forEach(function(b){if(!once(b,"al"))return;b.addEventListener("click",function(){var a=b.closest(".ds-alert");a.hidden=true})});
 $$(".ds-tag button",root).forEach(function(b){if(!once(b,"tag"))return;b.addEventListener("click",function(){b.closest(".ds-tag").remove()})})}

/* combobox: <div class="ds-combobox"><input role="combobox" aria-controls="id" aria-expanded="false" aria-autocomplete="list"><ul class="ds-listbox" id="id" role="listbox" hidden><li role="option">..</li></ul></div> */
function bindCombos(root){$$(".ds-combobox",root).forEach(function(c){if(!once(c,"cb"))return;var inp=$("[role=combobox]",c),lb=$("[role=listbox]",c),opts=$$("[role=option]",lb),act=-1;if(!inp||!lb)return;
 opts.forEach(function(o,i){if(!o.id)o.id=lb.id+"-o"+i});
 var empty=document.createElement("li");empty.className="ds-listbox__empty";empty.textContent=c.dataset.empty||"No results";empty.hidden=true;empty.setAttribute("role","presentation");lb.appendChild(empty);
 function vis(){return opts.filter(function(o){return !o.hidden})}
 function show(v){lb.hidden=!v;inp.setAttribute("aria-expanded",String(v));if(!v){act=-1;inp.removeAttribute("aria-activedescendant");opts.forEach(function(o){o.removeAttribute("data-active")})}}
 function hl(i){var v=vis();opts.forEach(function(o){o.removeAttribute("data-active")});if(!v.length){act=-1;return}act=(i+v.length)%v.length;v[act].setAttribute("data-active","true");inp.setAttribute("aria-activedescendant",v[act].id);v[act].scrollIntoView({block:"nearest"})}
 function filter(){var q=inp.value.trim().toLowerCase();opts.forEach(function(o){o.hidden=q&&o.textContent.toLowerCase().indexOf(q)<0});empty.hidden=vis().length>0;act=-1}
 function pick(o){opts.forEach(function(x){x.setAttribute("aria-selected",String(x===o))});inp.value=o.textContent.trim();show(false);inp.dispatchEvent(new CustomEvent("ds:select",{bubbles:true,detail:{value:o.dataset.value||o.textContent.trim()}}))}
 inp.addEventListener("input",function(){filter();show(true)});inp.addEventListener("focus",function(){filter();show(true)});
 inp.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();if(lb.hidden){filter();show(true)}hl(act+1)}else if(e.key==="ArrowUp"){e.preventDefault();hl(act-1)}else if(e.key==="Enter"&&act>=0){e.preventDefault();pick(vis()[act])}else if(e.key==="Escape"&&!lb.hidden){e.preventDefault();e.stopPropagation();show(false)}else if(e.key==="Tab")show(false)});
 lb.addEventListener("mousedown",function(e){e.preventDefault()});lb.addEventListener("click",function(e){var o=e.target.closest("[role=option]");if(o)pick(o)});
 document.addEventListener("click",function(e){if(!c.contains(e.target))show(false)})})}

/* performance: pause circling edges that are off screen */
function bindPerf(root){if(!("IntersectionObserver" in window))return;var io=DS._io||(DS._io=new IntersectionObserver(function(es){es.forEach(function(en){en.target.classList.toggle("ds-offscreen",!en.isIntersecting)})},{rootMargin:"120px"}));
 $$(".ds-panel,.ds-card,.ds-edge,.ds-btn,.ds-composer,.ds-btn--stop,.ds-tool-card--approval",root).forEach(function(e){if(once(e,"io"))io.observe(e)})}

/* ================= v1.6 AI WORKSPACE: accordion, clipboard, panels, composer, tools ================= */
DS.announce=function(t){var l=$("[data-ds-live]");if(!l){l=document.createElement("div");l.className="ds-sr-only";l.setAttribute("aria-live","polite");l.setAttribute("role","status");l.setAttribute("data-ds-live","");document.body.appendChild(l)}l.textContent="";setTimeout(function(){l.textContent=t},30)};

/* DS.accordion(headOrHost[, open]): toggles aria-expanded on a reasoning block or tool-card head and shows or hides its aria-controls target. Returns the new state. */
DS.accordion=function(el,open){var head=el.hasAttribute&&el.hasAttribute("aria-expanded")?el:$("[aria-expanded]",el);if(!head)return null;
 var next=typeof open==="boolean"?open:head.getAttribute("aria-expanded")!=="true";head.setAttribute("aria-expanded",String(next));
 var id=head.getAttribute("aria-controls"),t=id&&document.getElementById(id);if(t&&!t.classList.contains("ds-thought__body"))t.hidden=!next;
 var host=head.closest(".ds-thought,.ds-tool-card");if(host)host.classList.toggle("is-open",next);
 head.dispatchEvent(new CustomEvent("ds:toggle",{bubbles:true,detail:{expanded:next}}));return next};
function bindAccordions(root){$$(".ds-thought__head,.ds-tool-card__head,[data-accordion]",root).forEach(function(h){if(!once(h,"acc"))return;
 var id=h.getAttribute("aria-controls"),t=id&&document.getElementById(id);if(t&&!t.classList.contains("ds-thought__body"))t.hidden=h.getAttribute("aria-expanded")!=="true";
 h.addEventListener("click",function(){DS.accordion(h)})})}

/* DS.copyToClipboard(text, button): copies, swaps the button icon to a checkmark for 2 seconds, announces it. Returns Promise<boolean>. */
function legacyCopy(t){try{var a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(a);a.select();var ok=document.execCommand("copy");a.remove();return ok}catch(e){return false}}
DS.copyToClipboard=function(text,btn){var p=navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(text).then(function(){return true},function(){return legacyCopy(text)}):Promise.resolve(legacyCopy(text));
 return p.then(function(ok){if(!ok){DS.announce("Copy failed");return false}if(btn){clearTimeout(btn._dsCopyT);btn.classList.add("is-copied");var u=!$(".ic-check",btn)&&$("use",btn),prevH=u&&(u.getAttribute("href")||u.getAttribute("xlink:href")),lab=btn.getAttribute("aria-label"),sp=$("[data-copy-label]",btn),prevT=sp&&sp.textContent;
  if(u)u.setAttribute("href","#i-check");if(lab)btn.setAttribute("aria-label","Copied");if(sp)sp.textContent="Copied";
  btn._dsCopyT=setTimeout(function(){btn.classList.remove("is-copied");if(u)u.setAttribute("href",prevH);if(lab)btn.setAttribute("aria-label",lab);if(sp)sp.textContent=prevT},2000)}
  DS.announce("Copied to clipboard");return true})};
function codeText(box){var c=$("pre code",box)||$("pre",box);return c?c.textContent:""}
function bindCopy(root){$$("[data-copy],[data-copy-target],.ds-codeblock__copy",root).forEach(function(b){if(!once(b,"copy"))return;b.addEventListener("click",function(){var t;
 if(b.dataset.copy!=null)t=b.dataset.copy;else if(b.dataset.copyTarget){var e=$(b.dataset.copyTarget);t=e?e.textContent:""}else{var cb=b.closest(".ds-codeblock");t=cb?codeText(cb):""}DS.copyToClipboard(t,b)})})}

/* DS.resizablePanels(workspace): drag, keyboard (arrows, Shift = x4, Home, End, Enter = collapse), double-click reset, min/max limits and localStorage persistence. */
DS.resizablePanels=function(c,o){var hs=$$(".ds-resizer[data-resize]",c),st={},drag=null;
 function lg(k){try{return localStorage.getItem(k)}catch(e){return null}}function ls(k,v){try{localStorage.setItem(k,v)}catch(e){}}
 function rtl(){return getComputedStyle(c).direction==="rtl"}
 function limit(s){var other=0;Object.keys(st).forEach(function(n){if(st[n]!==s&&!st[n].collapsed)other+=st[n].cur});return Math.max(s.min,Math.min(s.max,c.clientWidth-16-60-other-20-360))}
 function set(n,px,silent){var s=st[n];if(!s)return null;px=Math.round(Math.max(s.min,Math.min(limit(s),px)));s.cur=px;c.style.setProperty(s.v,px+"px");s.h.setAttribute("aria-valuemin",s.min);s.h.setAttribute("aria-valuemax",Math.round(limit(s)));s.h.setAttribute("aria-valuenow",s.collapsed?0:px);if(!silent)ls(s.key,px);return px}
 function collapse(n,flag,silent){var s=st[n];if(!s)return;s.collapsed=flag;c.classList.toggle("is-"+n+"-collapsed",flag);s.h.setAttribute("aria-valuenow",flag?0:s.cur);if(!silent)ls(s.key+"-collapsed",flag?"1":"0");c.dispatchEvent(new CustomEvent("ds:panel",{bubbles:true,detail:{panel:n,collapsed:flag,width:s.cur}}))}
 hs.forEach(function(h){var n=h.dataset.resize,start=(h.dataset.side||(n==="portal"?"end":"start"))==="start",p=start?h.previousElementSibling:h.nextElementSibling;
  var s=st[n]={h:h,n:n,p:p,start:start,v:h.dataset.var||"--ds-"+n+"-w",min:+(h.dataset.min||200),max:+(h.dataset.max||640),def:+(h.dataset.default||(p&&p.getBoundingClientRect().width)||280),key:"ds-panel-"+n,cur:0,collapsed:false};
  h.setAttribute("role","separator");h.setAttribute("aria-orientation","vertical");h.tabIndex=0;if(p&&p.id)h.setAttribute("aria-controls",p.id);if(!h.getAttribute("aria-label"))h.setAttribute("aria-label","Resize "+n+" panel");
  var sv=parseInt(lg(s.key),10);s.cur=isNaN(sv)?s.def:sv;set(n,s.cur,true);if(lg(s.key+"-collapsed")==="1")collapse(n,true,true);
  h.addEventListener("pointerdown",function(e){if(e.button)return;e.preventDefault();drag=s;var r0=s.p.getBoundingClientRect();s.grab=e.clientX-(s.start?(rtl()?r0.left:r0.right):(rtl()?r0.right:r0.left));if(s.collapsed)collapse(n,false);h.setPointerCapture(e.pointerId);c.classList.add("is-resizing");h.classList.add("is-dragging")});
  h.addEventListener("pointermove",function(e){if(drag!==s)return;var r=s.p.getBoundingClientRect(),x=e.clientX-(s.grab||0),w;if(s.start)w=rtl()?r.right-x:x-r.left;else w=rtl()?x-r.left:r.right-x;set(n,w,true)});
  var end=function(e){if(drag!==s)return;drag=null;c.classList.remove("is-resizing");h.classList.remove("is-dragging");try{h.releasePointerCapture(e.pointerId)}catch(x){}ls(s.key,s.cur);c.dispatchEvent(new CustomEvent("ds:panel",{bubbles:true,detail:{panel:n,collapsed:false,width:s.cur}}))};
  h.addEventListener("pointerup",end);h.addEventListener("pointercancel",end);
  h.addEventListener("dblclick",function(){collapse(n,false);set(n,s.def);ls(s.key,s.def)});
  h.addEventListener("keydown",function(e){var step=e.shiftKey?64:16,dir=0,r=rtl();
   if(e.key==="ArrowRight")dir=(s.start?1:-1)*(r?-1:1);else if(e.key==="ArrowLeft")dir=(s.start?-1:1)*(r?-1:1);
   if(dir){e.preventDefault();if(s.collapsed)collapse(n,false);set(n,s.cur+dir*step)}
   else if(e.key==="Home"){e.preventDefault();collapse(n,false);set(n,s.min)}else if(e.key==="End"){e.preventDefault();collapse(n,false);set(n,s.max)}
   else if(e.key==="Enter"||e.key===" "){e.preventDefault();collapse(n,!s.collapsed);if(s.collapsed){var tg=$("[data-panel-toggle=\""+n+"\"]",c);if(tg)tg.focus()}}})});
 var onResize=function(){Object.keys(st).forEach(function(n){set(n,st[n].cur,true)})};window.addEventListener("resize",onResize);
 var api={set:function(n,px){return set(n,px)},get:function(n){return st[n]&&(st[n].collapsed?0:st[n].cur)},collapse:function(n,f){collapse(n,typeof f==="boolean"?f:!st[n].collapsed)},isCollapsed:function(n){return !!(st[n]&&st[n].collapsed)},has:function(n){return !!st[n]},reset:function(){Object.keys(st).forEach(function(n){collapse(n,false);set(n,st[n].def)})},destroy:function(){window.removeEventListener("resize",onResize)}};
 c._dsPanels=api;return api};
function bindWorkspace(root){$$(".ds-workspace",root).forEach(function(c){if(!once(c,"ws"))return;var api=c.hasAttribute("data-resizable")||$(".ds-resizer",c)?DS.resizablePanels(c):null;
 var mq={portal:matchMedia("(max-width:1024px)"),list:matchMedia("(max-width:768px)")};
 function overlay(n){return mq[n].matches}
 function isOpen(n){return overlay(n)?c.classList.contains("is-"+n+"-open"):!(api&&api.isCollapsed(n))&&!c.classList.contains("is-"+n+"-collapsed")}
 function sync(){$$("[data-panel-toggle]",c).forEach(function(b){var n=b.dataset.panelToggle,o=isOpen(n);b.setAttribute("aria-expanded",String(o))})}
 function toggle(n,force){var o=typeof force==="boolean"?force:!isOpen(n);if(overlay(n)){c.classList.toggle("is-"+n+"-open",o)}else if(api&&api.has(n)){api.collapse(n,!o)}else{c.classList.toggle("is-"+n+"-collapsed",!o)}sync();c.dispatchEvent(new CustomEvent("ds:panel",{bubbles:true,detail:{panel:n,open:o}}))}
 $$("[data-panel-toggle]",c).forEach(function(b){b.addEventListener("click",function(){toggle(b.dataset.panelToggle)})});
 var bd=$(".ds-workspace-backdrop",c);if(bd)bd.addEventListener("click",function(){c.classList.remove("is-portal-open","is-list-open");sync()});
 c.addEventListener("keydown",function(e){if(e.key==="Escape"&&(c.classList.contains("is-portal-open")||c.classList.contains("is-list-open"))&&!layer){c.classList.remove("is-portal-open","is-list-open");sync()}});
 c.addEventListener("ds:panel",sync);Object.keys(mq).forEach(function(k){var f=function(){c.classList.remove("is-portal-open","is-list-open");sync()};mq[k].addEventListener?mq[k].addEventListener("change",f):mq[k].addListener(f)});
 c._dsToggle=toggle;sync()})}

/* messages: action toolbar, text-to-speech, tool cards, model picker, voice, attachments, dropzone, autosize */
function bubbleText(b){var m=$(".ds-markdown",b)||b;return m.innerText||m.textContent}
function bindMessages(root){$$(".ds-bubble__actions",root).forEach(function(bar){if(!once(bar,"act"))return;bar.setAttribute("role","toolbar");if(!bar.getAttribute("aria-label"))bar.setAttribute("aria-label","Message actions");
 bar.addEventListener("click",function(e){var b=e.target.closest("button[data-action]");if(!b)return;var bub=bar.closest(".ds-bubble"),a=b.dataset.action;
  if(a==="copy")DS.copyToClipboard(bubbleText(bub),b);
  if(a==="tts"&&window.speechSynthesis){var on=b.getAttribute("aria-pressed")==="true";speechSynthesis.cancel();if(!on){var u=new SpeechSynthesisUtterance(bubbleText(bub));u.onend=function(){b.setAttribute("aria-pressed","false")};speechSynthesis.speak(u)}b.setAttribute("aria-pressed",String(!on))}
  bub.dispatchEvent(new CustomEvent("ds:message-action",{bubbles:true,detail:{action:a,bubble:bub}}))});
 bar.addEventListener("keydown",function(e){var l=$$("button",bar),i=l.indexOf(document.activeElement);if(i<0)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();l[(i+(e.key==="ArrowRight"?1:-1)+l.length)%l.length].focus()}})})}
var TOOL={running:['<span class="ds-spinner" aria-hidden="true"></span>','Running'],success:['<svg class="i" aria-hidden="true"><use href="#i-check"/></svg>','Done'],failed:['<svg class="i" aria-hidden="true"><use href="#i-x"/></svg>','Failed'],needs_approval:['<svg class="i" aria-hidden="true"><use href="#i-shield"/></svg>','Needs approval']};
DS.toolStatus=function(card,status,time){if(!TOOL[status])return;card.setAttribute("data-status",status);var s=$(".ds-tool-card__status",card);if(s)s.innerHTML=TOOL[status][0]+TOOL[status][1];
 if(time!=null){var t=$(".ds-tool-card__time",card);if(t)t.textContent=time}
 if(status!=="needs_approval"){card.classList.remove("ds-tool-card--approval");var a=$(".ds-tool-card__actions",card);if(a)a.hidden=true}
 DS.announce(($(".ds-tool-card__name",card)||{}).textContent+" "+TOOL[status][1])};
function bindTools(root){$$(".ds-tool-card",root).forEach(function(card){if(!once(card,"tool"))return;
 card.addEventListener("click",function(e){var b=e.target.closest("[data-tool-action]");if(!b)return;var a=b.dataset.toolAction,ed=$(".ds-tool-card__edit",card),pr=$(".ds-tool-card__params",card);
  if(a==="edit"&&ed&&pr){var on=ed.hidden;ed.hidden=!on;pr.hidden=on;b.setAttribute("aria-pressed",String(on));var sp=$("[data-edit-label]",b);if(sp)sp.textContent=on?"Done editing":"Edit Parameters";if(on)ed.focus();
   if(!on&&ed.value)pr.textContent=ed.value}
  var d={action:a,card:card,params:ed&&!ed.hidden?ed.value:(pr?pr.textContent:"")};card.dispatchEvent(new CustomEvent("ds:tool",{bubbles:true,detail:d}))})});
 $$(".ds-btn--stop",root).forEach(function(b){if(!once(b,"stop"))return;b.addEventListener("click",function(){b.dispatchEvent(new CustomEvent("ds:stop",{bubbles:true}))})})}
function bindModelPicker(root){$$(".ds-model-picker",root).forEach(function(p){if(!once(p,"mp"))return;var btn=$(".ds-model-picker__btn",p),menu=$(".ds-model-picker__menu",p);if(!btn||!menu)return;menu.setAttribute("aria-label",menu.getAttribute("aria-label")||"Choose a model");
 menu.addEventListener("click",function(e){var it=e.target.closest("[role=menuitemradio]");if(!it||it.getAttribute("aria-disabled")==="true")return;$$("[role=menuitemradio]",menu).forEach(function(x){x.setAttribute("aria-checked",String(x===it))});
  var pv=$(".ds-provider",it),nm=$(".ds-model b",it),bp=$(".ds-provider",btn),bn=$("[data-model-name]",btn);if(pv&&bp)bp.textContent=pv.textContent;if(nm&&bn)bn.textContent=nm.textContent;
  p.dispatchEvent(new CustomEvent("ds:model",{bubbles:true,detail:{model:it.dataset.model||(nm&&nm.textContent),provider:it.dataset.provider}}));DS.announce((nm?nm.textContent:"Model")+" selected")})})}
function bindComposer(root){
 $$(".ds-tool-toggle[aria-pressed]",root).forEach(function(b){if(!once(b,"tt"))return;b.addEventListener("click",function(){var on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));b.dispatchEvent(new CustomEvent("ds:tool-toggle",{bubbles:true,detail:{tool:b.dataset.tool||b.textContent.trim(),on:on}}))})});
 $$(".ds-composer",root).forEach(function(c){if(!once(c,"cmp"))return;var vb=$(".ds-voice-btn",c),rec=$(".ds-voice-rec",c),timer=null,t0=0;
  function fmt(s){return (s/60|0)+":"+("0"+(s%60)).slice(-2)}
  function stop(kind){if(!c.classList.contains("is-recording"))return;clearInterval(timer);c.classList.remove("is-recording");if(vb){vb.setAttribute("aria-pressed","false");vb.focus()}var sec=Math.round((Date.now()-t0)/1000);c.dispatchEvent(new CustomEvent("ds:voice",{bubbles:true,detail:{state:kind,seconds:sec}}));DS.announce(kind==="done"?"Recording finished":"Recording cancelled")}
  if(vb&&rec)vb.addEventListener("click",function(){if(c.classList.contains("is-recording"))return stop("done");c.classList.add("is-recording");vb.setAttribute("aria-pressed","true");t0=Date.now();var tm=$(".ds-voice-rec__time",rec);if(tm)tm.textContent="0:00";timer=setInterval(function(){if(tm)tm.textContent=fmt(Math.round((Date.now()-t0)/1000))},500);c.dispatchEvent(new CustomEvent("ds:voice",{bubbles:true,detail:{state:"start",seconds:0}}));DS.announce("Recording started");var d=$("[data-voice=done]",rec);if(d)d.focus()});
  if(rec)rec.addEventListener("click",function(e){var b=e.target.closest("[data-voice]");if(b)stop(b.dataset.voice)});
  c.addEventListener("keydown",function(e){if(e.key==="Escape"&&c.classList.contains("is-recording")){e.preventDefault();stop("cancel")}});
  var ta=$("textarea[data-autosize]",c);if(ta){var fit=function(){ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,+(ta.dataset.maxHeight||240))+"px"};ta.addEventListener("input",fit);ta.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&ta.hasAttribute("data-send-on-enter")){e.preventDefault();c.dispatchEvent(new CustomEvent("ds:send",{bubbles:true,detail:{value:ta.value}}))}});fit()}
  c.addEventListener("click",function(e){var r=e.target.closest(".ds-attachment__remove");if(!r)return;var a=r.closest(".ds-attachment"),tray=a.parentNode;a.remove();c.dispatchEvent(new CustomEvent("ds:attachment-remove",{bubbles:true,detail:{name:a.dataset.name}}));DS.announce("Attachment removed");var f=$(".ds-attachment__remove",tray)||$("textarea",c);f&&f.focus()})})}
DS.addAttachment=function(tray,f){var a=document.createElement("div");a.className="ds-attachment";a.dataset.name=f.name;a.dataset.state=f.state||"done";var img=f.thumb||(f.type&&f.type.indexOf("image/")===0&&f.file&&window.URL?URL.createObjectURL(f.file):null);
 var sz=f.size!=null?(f.size>1048576?(f.size/1048576).toFixed(1)+" MB":Math.max(1,Math.round(f.size/1024))+" KB"):"";
 a.innerHTML='<div class="ds-attachment__thumb">'+(img?'<img alt="" src="'+img+'">':'<svg class="i" aria-hidden="true"><use href="#'+(f.type&&f.type.indexOf("image/")===0?"i-image":"i-file")+'"/></svg>')+'</div><div class="ds-attachment__meta"><span class="ds-attachment__name"></span><span class="ds-attachment__size"></span></div><div class="ds-attachment__bar" role="progressbar" aria-label="Upload progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+(f.progress||0)+'"><i style="--v:'+(f.progress||0)+'%"></i></div><button type="button" class="ds-attachment__remove" aria-label="Remove attachment"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg></button>';
 $(".ds-attachment__name",a).textContent=f.name;$(".ds-attachment__size",a).textContent=f.error||sz;$(".ds-attachment__remove",a).setAttribute("aria-label","Remove "+f.name);tray.appendChild(a);return a};
DS.setUploadProgress=function(a,pct){var b=$(".ds-attachment__bar",a);if(!b)return;a.dataset.state=pct>=100?"done":"uploading";b.setAttribute("aria-valuenow",Math.round(pct));$("i",b).style.setProperty("--v",pct+"%")};
function bindDropzone(){if(DS._dz)return;DS._dz=1;var de=document.documentElement,n=0;function files(e){return e.dataTransfer&&Array.prototype.indexOf.call(e.dataTransfer.types||[],"Files")>=0}
 document.addEventListener("dragenter",function(e){if(!files(e))return;n++;de.classList.add("ds-dragging")});
 document.addEventListener("dragover",function(e){if(!files(e))return;var z=e.target.closest&&e.target.closest(".ds-composer__dropzone");$$(".ds-composer__dropzone.is-over").forEach(function(x){if(x!==z)x.classList.remove("is-over")});if(z){e.preventDefault();z.classList.add("is-over");e.dataTransfer.dropEffect="copy"}});
 document.addEventListener("dragleave",function(e){if(!files(e))return;n=Math.max(0,n-1);if(!n||!e.relatedTarget){n=0;de.classList.remove("ds-dragging");$$(".ds-composer__dropzone.is-over").forEach(function(x){x.classList.remove("is-over")})}});
 document.addEventListener("drop",function(e){var z=e.target.closest&&e.target.closest(".ds-composer__dropzone");n=0;de.classList.remove("ds-dragging");$$(".ds-composer__dropzone.is-over").forEach(function(x){x.classList.remove("is-over")});if(!z||!files(e))return;e.preventDefault();var host=z.closest(".ds-composer")||z.parentNode;host.dispatchEvent(new CustomEvent("ds:files",{bubbles:true,detail:{files:Array.prototype.slice.call(e.dataTransfer.files)}}))})}

DS.init=function(root){root=root||document;bindTheme(root);bindMenus(root);bindGroups(root);bindSimple(root);bindCombos(root);bindAccordions(root);bindCopy(root);bindMessages(root);bindTools(root);bindModelPicker(root);bindComposer(root);bindWorkspace(root);bindDropzone();bindPerf(root)};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){DS.init()});else DS.init();
})();
