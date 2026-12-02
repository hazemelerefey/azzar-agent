/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, regexp/prefer-d, no-redeclare */
function t(k){return I18N.t(k)}
function apply(){
 document.documentElement.lang=I18N.lang();document.documentElement.dir=I18N.lang()==="ar"?"rtl":"ltr";
 I18N.apply();
 var b=document.getElementById("langbtn");if(b)b.textContent=I18N.lang()==="ar"?"EN":"عربي";
 document.dispatchEvent(new CustomEvent("lang",{detail:I18N.lang()}));
}
function set(l){I18N.set(l)}
document.getElementById("langbtn").addEventListener("click",function(){set(I18N.lang()==="ar"?"en":"ar")});
apply();
var ST_FIG={"stopped":"<path d=\"M19.3 15.4 A8 8 0 0 1 4.7 15.4\"/><path d=\"M4.7 8.6 A8 8 0 0 1 19.3 8.6\"/>","declined":"<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.6 15.4 L15.4 8.6\"/>"};
function stFig(id,size){return '<svg class="stm" viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ST_FIG[id]||'')+'</svg>'}
function stChip(id,size){return '<span class="stc">'+stFig(id,size)+'<span>'+t("st."+id)+'</span></span>'}

function renderChips(){document.getElementById("stchips").innerHTML=stChip("stopped",15)+stChip("declined",15)}
renderChips();document.addEventListener("lang",renderChips);
setTimeout(function(){document.getElementById("progfill").style.width="64%";document.getElementById("progpct").textContent=t("pct")},350);
document.addEventListener("lang",function(){document.getElementById("progpct").textContent=t("pct")});
var tb=document.getElementById("toastbtn"),tw=document.getElementById("toast");
tb.addEventListener("click",function(){tw.classList.add("on");clearTimeout(tw._x);tw._x=setTimeout(function(){tw.classList.remove("on")},4000)});
document.getElementById("toastretry").addEventListener("click",function(){tw.classList.remove("on")});
