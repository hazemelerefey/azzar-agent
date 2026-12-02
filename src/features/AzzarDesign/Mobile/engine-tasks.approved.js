/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, regexp/prefer-d, no-redeclare */
function t(k){return I18N.t(k)}
function dg(s){s=""+s;if(I18N.lang()==="ar"){s=s.replace(/[0-9]/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[+d]}).replace(/([٠-٩])\.([٠-٩])/g,"$1٫$2")}return s}
function apply(){
 document.documentElement.lang=I18N.lang();document.documentElement.dir=I18N.lang()==="ar"?"rtl":"ltr";
 I18N.apply();
 [].forEach.call(document.querySelectorAll("[data-dg]"),function(el){el.textContent=dg(el.getAttribute("data-dg"))});
 var b=document.getElementById("langbtn");if(b)b.textContent=I18N.lang()==="ar"?"EN":"عربي";
 document.dispatchEvent(new CustomEvent("lang",{detail:I18N.lang()}));
}
function set(l){I18N.set(l)}
document.getElementById("langbtn").addEventListener("click",function(){set(I18N.lang()==="ar"?"en":"ar")});
apply();
var ST_FIG={"created": "<path d=\"M19.5 9.3 A8 8 0 1 1 13.4 4.1\"/>", "progress": "<circle cx=\"12\" cy=\"12\" r=\"8\" stroke-dasharray=\"4.4 2.78\" class=\"stm-crawl\"/>", "input": "<path d=\"M16.6 18.6 A8 8 0 1 0 7.4 18.6\"/><path d=\"M12 15.2 V18.4\"/>", "approval": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"4.4\"/>", "delivered": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"17.7\" cy=\"6.3\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"/>", "accepted": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.2 12.3 L11 15 L16 9.2\"/>", "declined": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M8.6 15.4 L15.4 8.6\"/>", "stopped": "<path d=\"M19.3 15.4 A8 8 0 0 1 4.7 15.4\"/><path d=\"M4.7 8.6 A8 8 0 0 1 19.3 8.6\"/>"};
function stFig(id,size){return '<svg class="stm" viewBox="0 0 24 24" style="width:'+size+'px;height:'+size+'px" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ST_FIG[id]||'')+'</svg>'}
function stChip(id,size){return '<span class="stc">'+stFig(id,size)+'<span>'+t("st."+id)+'</span></span>'}


var TS=[["n1","approval","120.00","mM"],["n2","input","105.00","mM"],["r2","progress","60.00","mF"],["r3","progress","30.00","mS"],["r1","delivered","85.00","mM"],["r5","accepted","45.00","mS"]];
var F="all";
function renderT(){var list=TS.filter(function(x){if(F==="all")return true;if(F==="need")return x[1]==="approval"||x[1]==="input";if(F==="active")return x[1]==="progress"||x[1]==="created";return x[1]==="delivered"||x[1]==="accepted"});
 document.getElementById("tlist").innerHTML=list.length?list.map(function(x){return '<div class="mb-task"><div class="tt"><b>'+t(x[0])+'</b><span>'+stChip(x[1],13)+' <span style="color:var(--ds-muted);font-weight:400">'+t(x[3])+'</span></span></div><span class="mb-cost">'+dg(x[2])+' '+t("egp")+'</span></div>'}).join(""):'<div class="mb-none">'+t("none")+'</div>'}
renderT();document.addEventListener("lang",renderT);
[].forEach.call(document.querySelectorAll(".mb-f"),function(b){b.addEventListener("click",function(){document.querySelector(".mb-f.on").classList.remove("on");b.classList.add("on");F=b.getAttribute("data-f");renderT()})});
[].forEach.call(document.querySelectorAll(".mb-tab"),function(b){b.addEventListener("click",function(){document.querySelector(".mb-tab.on").classList.remove("on");b.classList.add("on")})});
