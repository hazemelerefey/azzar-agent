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
var eye=document.getElementById("eye"),pw=document.getElementById("pw");
eye.addEventListener("click",function(){var s=pw.type==="password";pw.type=s?"text":"password";eye.setAttribute("aria-label",s?t("hide"):t("show"))});
document.addEventListener("lang",function(){var s=pw.type==="text";eye.setAttribute("aria-label",s?t("hide"):t("show"))});
var go=document.getElementById("go"),err=document.getElementById("err");
go.addEventListener("click",function(){go.disabled=true;go.querySelector("span").textContent=t("checking");
setTimeout(function(){go.disabled=false;go.querySelector("span").textContent=t("login");err.classList.add("on")},700)});
