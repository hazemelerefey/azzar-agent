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
var ib=document.getElementById("installbtn"),md=document.getElementById("modal");
ib.addEventListener("click",function(){md.hidden=false});
document.getElementById("cancelm").addEventListener("click",function(){md.hidden=true});
md.addEventListener("click",function(e){if(e.target===md)md.hidden=true});
document.getElementById("confirm").addEventListener("click",function(){
 md.hidden=true;ib.disabled=true;ib.innerHTML='<svg class="i sp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="width:15px;height:15px"><path d="M12 3a9 9 0 1 1-9 9"/></svg> '+t("installing");
 setTimeout(function(){ib.disabled=false;ib.innerHTML=t("installed");ib.classList.add("ds-btn--quiet")},900)});
var rq=document.getElementById("reqbtn");
rq.addEventListener("click",function(){rq.disabled=true;rq.querySelector("span").textContent=t("requested")});
document.addEventListener("lang",function(){
 if(ib.disabled)ib.innerHTML=t("installing");
 else if(ib.classList.contains("ds-btn--quiet"))ib.innerHTML=t("installed");
 else ib.innerHTML="<span>"+t("install")+"</span>";
 if(rq.disabled)rq.querySelector("span").textContent=t("requested");});
