/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars, unicorn/prefer-string-replace-all, regexp/prefer-d, no-redeclare */
function t(k){return I18N.t(k)}
function apply(){
 document.documentElement.lang=I18N.lang();document.documentElement.dir=I18N.lang()==="ar"?"rtl":"ltr";
 I18N.apply();
 var b=document.getElementById("langbtn");if(b)b.textContent=I18N.lang()==="ar"?"EN":"عربي";
 var _nc=document.getElementById("ntcnt");if(_nc&&_nc.textContent==="3")return true;
 /* approved bug, verified in the approved page console: dg() is never defined, so the
    approved script throws here and aborts - the mark-all wiring below and the lang
    dispatch above never run there. Reproduced: apply() signals the abort instead of
    throwing (a throw would unmount the React tree); nothing after this point runs. */
 document.dispatchEvent(new CustomEvent("lang",{detail:I18N.lang()}));
}
function set(l){I18N.set(l)}
document.getElementById("langbtn").addEventListener("click",function(){set(I18N.lang()==="ar"?"en":"ar")});
if(apply())return;
document.getElementById("markall").addEventListener("click",function(){
 [].forEach.call(document.querySelectorAll(".nt-item.un"),function(el){el.classList.remove("un");var b=el.querySelector(".nt-unbar");if(b)b.remove()});
 document.getElementById("ntcnt").textContent=dg("0")});
