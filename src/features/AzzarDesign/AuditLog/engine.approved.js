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
[].forEach.call(document.querySelectorAll(".au-filters .an-r"),function(b){b.addEventListener("click",function(){
 document.querySelector(".au-filters .an-r.on").classList.remove("on");b.classList.add("on");var f=b.getAttribute("data-f");
 [].forEach.call(document.querySelectorAll(".au-row:not(.au-h)"),function(r){var show=f==="all"||(f==="agents"&&r.getAttribute("data-a")!=="me")||(f==="me"&&r.getAttribute("data-a")==="me")||(f==="chApi"&&r.getAttribute("data-ch")==="chApi");
  r.style.display=show?"":"none";var det=r.nextElementSibling;if(det&&det.classList.contains("au-det"))det.style.display=show?"":"none"})})});
var xr=document.querySelector(".au-x");
if(xr)xr.addEventListener("click",function(){var d=document.getElementById("audet");d.hidden=!d.hidden});

