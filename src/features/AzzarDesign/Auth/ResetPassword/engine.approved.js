/* eslint-disable no-undef */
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
var rs=document.getElementById("resend"),n=24,tm;
rs.addEventListener("click",function(){rs.disabled=true;rs.style.pointerEvents="none";
tm=setInterval(function(){rs.textContent=t("resendIn");if(--n<=0){clearInterval(tm);rs.textContent=t("resend");rs.style.pointerEvents="";n=24}},200)});
document.getElementById("go").addEventListener("click",function(){location.hash="sent"});
