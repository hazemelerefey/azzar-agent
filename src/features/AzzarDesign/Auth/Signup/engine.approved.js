/* eslint-disable no-undef, regexp/prefer-d */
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
var meter=document.getElementById("meter"),shint=document.getElementById("shint");
function score(){var v=pw.value,n=0;if(v.length>=8)n++;if(v.length>=12)n++;if(/[0-9]/.test(v)&&/[^0-9a-z]/i.test(v))n++;if(v.length>=8&&/[0-9]/.test(v)&&n<2)n=2;meter.dataset.s=String(n);shint.textContent=t("strength"+n)}
pw.addEventListener("input",score);document.addEventListener("lang",score);score();
var segP=document.getElementById("segP"),segB=document.getElementById("segB"),bh=document.getElementById("bizhint");
function seg(b){segB.setAttribute("aria-pressed",String(b));segP.setAttribute("aria-pressed",String(!b));bh.style.display=b?"":"none"}
segP.addEventListener("click",function(){seg(false)});segB.addEventListener("click",function(){seg(true)});seg(true);
document.getElementById("go").addEventListener("click",function(){location.href="azzar-21-verify-email.html"});
