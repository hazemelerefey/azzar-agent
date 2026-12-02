/* eslint-disable no-undef, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars */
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
var step=1,panels=[document.getElementById("p1"),document.getElementById("p2"),document.getElementById("p3")],
steps=[].slice.call(document.querySelectorAll(".wz-step")),
back=document.getElementById("back"),cont=document.getElementById("cont"),foot=document.getElementById("foot"),skip=document.getElementById("skip");
function show(n){step=n;panels.forEach(function(p,i){p.hidden=i!==n-1});
steps.forEach(function(st,i){st.classList.toggle("on",i===n-1);st.classList.toggle("done",i<n-1)});
back.hidden=n===1;foot.hidden=n===3;skip.hidden=n===3}
cont.addEventListener("click",function(){if(step<3)show(step+1)});
back.addEventListener("click",function(){if(step>1)show(step-1)});
skip.addEventListener("click",function(){location.href="home-standalone.html"});
[].forEach.call(document.querySelectorAll("[data-chip]"),function(c){c.addEventListener("click",function(){document.getElementById("ft").value=c.textContent})});
show(1);
