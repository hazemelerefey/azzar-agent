/* eslint-disable no-undef, unicorn/prefer-string-replace-all, regexp/prefer-d */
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
var box=[].slice.call(document.querySelectorAll("#otp input")),err=document.getElementById("err");
box.forEach(function(b,i){b.addEventListener("input",function(){b.value=b.value.replace(/[^0-9]/g,"").slice(0,1);if(b.value&&i<5)box[i+1].focus()});
b.addEventListener("keydown",function(e){if(e.key==="Backspace"&&!b.value&&i>0)box[i-1].focus()});
b.addEventListener("paste",function(e){var d=(e.clipboardData.getData("text")||"").replace(/[^0-9]/g,"");if(d){e.preventDefault();for(var j=0;j<6;j++)box[j].value=d[j]||"";box[Math.min(d.length,5)].focus()}})});
document.getElementById("go").addEventListener("click",function(){var full=box.every(function(b){return b.value});
box.forEach(function(b){b.classList.toggle("bad",!full);b.classList.toggle("ok",full)});
err.classList.toggle("on",!full)});
var rs=document.getElementById("resend"),n=24,tm;
rs.addEventListener("click",function(){rs.style.pointerEvents="none";
tm=setInterval(function(){rs.textContent=t("resendIn");if(--n<=0){clearInterval(tm);rs.textContent=t("resend");rs.style.pointerEvents="";n=24}},200)});
