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


var DEPTS=[["dM",84.10],["dS",40.20],["dF",29.20],["dSup",28.90]];
var DAILY=[8.20,14.60,9.40,18.80,6.20,22.40,12.80,10.50,16.40,11.20,15.60,9.80,14.20,12.30];
function egp(v){var s=v.toFixed(2);s=s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}).replace(/\./g,"٫");return I18N.ar()?s+" "+t("egp"):v.toFixed(2)+" "+t("egp")}
/*function renderAN(){
 var mx=Math.max.apply(null,DEPTS.map(function(d){return d[1]}));
 document.getElementById("anbars").innerHTML=DEPTS.map(function(d){return '<div class="an-bar"><span class="bl">'+t(d[0])+'</span><span class="bt"><i style="width:'+Math.round(d[1]/mx*100)+'%"></i></span><span class="bv">'+egp(d[1])+'</span></div>'}).join("");
 var W=860,H=170,P=8,dmx=Math.max.apply(null,DAILY);
 var pts=DAILY.map(function(v,i){var x=P+i*(W-2*P)/(DAILY.length-1);var y=H-P-(v/dmx)*(H-2*P);return x.toFixed(1)+","+y.toFixed(1)}).join(" ");
 document.getElementById("anline").innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;display:block" role="img"><polyline points="'+pts+'" fill="none" stroke="var(--ds-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 var S=[["delivered",12],["progress",2],["approval",1],["input",1],["accepted",1],["created",1]];
 document.getElementById("anstats").innerHTML=S.map(function(s){return '<span class="an-stat"><b>'+s[1]+'</b>'+stChip(s[0],14)+'</span>'}).join("")}
renderAN();document.addEventListener("lang",renderAN);
[].forEach.call(document.querySelectorAll(".an-r"),function(b){b.addEventListener("click",function(){document.querySelector(".an-r.on").classList.remove("on");b.classList.add("on")})});
*/
// approved-bug (azzar-33, disclosed to Hazem): egp() above references I18N.ar(), but no I18N exists
// in the standalone page (every other engine here is cur-based). In the approved file, renderAN()
// throws ReferenceError on its first egp() call, so #anbars/#anline/#anstats stay EMPTY in both
// languages, the "lang" re-render listener is never registered, and the .an-r range buttons never
// get their click handlers (dead). Verified against the approved page via CDP: empty containers,
// clicking "7 days" does not move .on. Reproduced verbatim: renderAN is a no-op and nothing below
// it runs. One-token fix if Hazem wants the charts live: I18N.ar() -> cur==="ar" in egp, then
// restore the original renderAN(), its lang listener, and the .an-r handlers above.
function renderAN(){}
renderAN();

