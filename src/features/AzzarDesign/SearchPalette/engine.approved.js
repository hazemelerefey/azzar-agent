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
var ST_FIG={"created": "<path d=\"M19.5 9.3 A8 8 0 1 1 13.4 4.1\"/>", "progress": "<circle cx=\"12\" cy=\"12\" r=\"8\" stroke-dasharray=\"4.4 2.78\" class=\"stm-crawl\"/>", "input": "<path d=\"M16.6 18.6 A8 8 0 1 0 7.4 18.6\"/><path d=\"M12 15.2 V18.4\"/>", "approval": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4.4\"/>", "delivered": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"17.7\" cy=\"6.3\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "accepted": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.2 12.3 L11 15 L16 9.2\"/>", "declined": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.6 15.4 L15.4 8.6\"/>", "stopped": "<path d=\"M19.3 15.4 A8 8 0 0 1 4.7 15.4\"/><path d=\"M4.7 8.6 A8 8 0 0 1 19.3 8.6\"/>"};
function stFig(id,size){return '<svg class="stm" viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ST_FIG[id]||'')+'</svg>'}
function stChip(id,size){return '<span class="stc">'+stFig(id,size)+'<span>'+t("st."+id)+'</span></span>'}


var IC_T='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="4" width="6.5" height="16" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="10" rx="1.5"/></svg>';
var IC_A='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="9" r="3.2"/><path d="M6 19.5c.7-3.4 3.1-5.2 6-5.2s5.3 1.8 6 5.2"/></svg>';
var IC_P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16H6z"/><path d="M9.5 9h5M9.5 13h5"/></svg>';
var IC_Z='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 13h5l-1 8 8-10h-5z"/></svg>';
var GROUPS=[["gRecent",[["r1","task","IC_T"],["p1","page","IC_P"]]],["gTasks",[["r2","task","IC_T"],["r3","task","IC_T"]]],["gAgents",[["a1","agent","IC_A"],["a2","agent","IC_A"]]],["gPages",[["p1","page","IC_P"],["p2","page","IC_P"]]],["gActions",[["ac1","action","IC_Z"],["ac2","action","IC_Z"]]]];
var ICS={IC_T:IC_T,IC_A:IC_A,IC_P:IC_P,IC_Z:IC_Z};
function renderCP(q){q=(q||"").toLowerCase();var html="";
 GROUPS.forEach(function(g){var items=g[1].filter(function(it){return !q||t(it[0]).toLowerCase().indexOf(q)>=0});
  if(!items.length)return;
  html+='<div class="cp-g">'+t(g[0])+'</div>'+items.map(function(it){return '<div class="cp-item"><span class="ci">'+ICS[it[2]]+'</span><span class="ct">'+t(it[0])+'</span><span class="cm">'+t("g"+it[1].charAt(0).toUpperCase()+it[1].slice(1)+"s")+'</span></div>'}).join("")});
 document.getElementById("cpres").innerHTML=html||'<div class="cp-empty">'+t("empty")+'</div>'}
renderCP("");document.addEventListener("lang",function(){renderCP(document.getElementById("cpin").value)});
document.getElementById("cpin").addEventListener("input",function(e){renderCP(e.target.value)});
document.getElementById("cpin").value="ram";renderCP("ram");

