(function(){"use strict";var W=window,D=document,de=D.documentElement;if(W.__s67bg)return;W.__s67bg=1;
/*S67NONOWNER*/(function(){function own(){try{if(sessionStorage.getItem("s67own")==="1")return true;var t=+localStorage.getItem("s67ownT")||0;if(t&&Date.now()-t<2592000000)return true;var o=JSON.parse(localStorage.getItem("s67own")||"null");return !!(o&&o.t&&o.t>Date.now())}catch(e){return false}}
if(own())return;de.classList.add("s67nonowner");var s=D.createElement("style");s.id="s67nonownerCss";s.textContent="html.s67nonowner svg.segno,html.s67nonowner div:has(>svg.segno),html.s67nonowner .fl-qr,html.s67nonowner .qr,html.s67nonowner .qr-card,html.s67nonowner .qr-box,html.s67nonowner .qrbox,html.s67nonowner .qr-frame,html.s67nonowner .qr-text,html.s67nonowner #qr,html.s67nonowner #qrg,html.s67nonowner img[src*=qrserver],html.s67nonowner img[alt*=QR],html.s67nonowner img[alt*=باركود],html.s67nonowner .cp,html.s67nonowner [data-cp],html.s67nonowner [download],html.s67nonowner [onclick*=print],html.s67nonowner [title*=طباعة],html.s67nonowner [title*=نسخ],html.s67nonowner [aria-label*=طباعة]{display:none!important}@media print{html.s67nonowner body{display:none!important}}";(D.head||de).appendChild(s);
(function(){var st=D.createElement("style");st.textContent="html.s67shade body{visibility:hidden!important}html.s67shade{background:#000!important}";(D.head||de).appendChild(st);
function on(){de.classList.add("s67shade")}function off(){de.classList.remove("s67shade")}
W.addEventListener("blur",on);W.addEventListener("focus",off);D.addEventListener("visibilitychange",function(){if(D.hidden)on();else off()});W.addEventListener("pagehide",on);W.addEventListener("pageshow",off);
D.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase();if(k==="printscreen"||(e.metaKey&&e.shiftKey&&/^[345s]$/.test(k))||(e.key==="Meta"&&e.shiftKey)){on();try{navigator.clipboard&&navigator.clipboard.writeText("")}catch(x){}setTimeout(off,1500)}},true);
D.addEventListener("keyup",function(e){if((e.key||"").toLowerCase()==="printscreen"){on();try{navigator.clipboard&&navigator.clipboard.writeText("")}catch(x){}setTimeout(off,1500)}},true)})();
var RX=/للاطلاع فقط|للعرض فقط|عرض فقط|للقراءة فقط|العرض للاطلاع|لمالكة السجل|لمالكة المنصة|لمديرة المدرسة وحدها|متاحان لمديرة المدرسة|التعديل متاح لمديرة|التعديل لمديرة|لا تملكين صلاحية|منع النسخ|للقراءة فقط لغيرها|النسخ غير متاح|الطباعة غير متاحة|غير متاح — عرض/;
function hideIn(root){try{var w=D.createTreeWalker(root||D.body,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode()){if(RX.test(n.nodeValue))L.push(n)}
L.forEach(function(x){var e=x.parentElement;while(e&&e!==D.body&&(e.textContent||"").length<40&&e.parentElement&&e.parentElement!==D.body&&(e.parentElement.textContent||"").length<=240)e=e.parentElement;
if(e&&e!==D.body&&!/^(HTML|BODY|MAIN|SECTION|TABLE|TBODY)$/.test(e.tagName)&&(e.textContent||"").length<=240){e.style.setProperty("display","none","important")}else{x.nodeValue=x.nodeValue.replace(RX,"")}})}catch(err){}}
function run(){hideIn(D.body)}var tm=0;function sch(){clearTimeout(tm);tm=setTimeout(run,60)}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",function(){run();try{new MutationObserver(sch).observe(D.body,{subtree:true,childList:true,characterData:true})}catch(e){}});else{run();try{new MutationObserver(sch).observe(D.body,{subtree:true,childList:true,characterData:true})}catch(e){}}
})();

var q=null,mode="season";try{q=new URLSearchParams(location.search).get("s");if(q==="glass"||q==="season")localStorage.setItem("s67mode",q);if(/^(winter|autumn|spring|summer)$/.test(q||""))localStorage.setItem("s67mode","season");mode=localStorage.getItem("s67mode")||"season"}catch(e){}
/*S67LINKMODE*/(function(){function fix(a){try{var h=a.getAttribute("href");if(!h||/^(#|javascript:|mailto:|tel:|data:|blob:)/i.test(h))return;var pre="",u=h;var m=/^(microsoft-edge:)(.*)$/i.exec(h);if(m){pre=m[1];u=m[2]}var x=new URL(u,location.href);if(x.origin!==location.origin&&x.hostname!=="school67taif.github.io")return;if(x.pathname.indexOf("/school67/")!==0)return;if(!/(\.html?$|\/$)/i.test(decodeURIComponent(x.pathname)))return;if(x.searchParams.get("s")===mode)return;x.searchParams.set("s",mode);a.setAttribute("href",pre+x.href)}catch(e){}}
function on(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a)fix(a)}D.addEventListener("click",on,true);D.addEventListener("auxclick",on,true);D.addEventListener("contextmenu",on,true)})();
if(mode==="glass"){de.classList.add("s67-glass");
var gs=D.createElement("style");gs.id="s67glassCss";gs.textContent="html.s67-glass{background:linear-gradient(135deg,#f4f8fc 0%,#f1eaf7 45%,#e6f5f4 100%) fixed!important}html.s67-glass body{background:transparent!important;background-image:none!important}#s67orbs{position:fixed;inset:0;z-index:-2;pointer-events:none;overflow:hidden}#s67orbs i{position:absolute;border-radius:50%;opacity:.62;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0,rgba(255,255,255,.35) 9%,rgba(255,255,255,0) 26%),radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 52%,rgba(255,255,255,.55) 68%,rgba(255,255,255,0) 72%),conic-gradient(from 30deg,rgba(255,120,200,.38),rgba(170,120,255,.38),rgba(90,200,255,.38),rgba(110,240,200,.38),rgba(255,230,120,.38),rgba(255,150,120,.38),rgba(255,120,200,.38));box-shadow:inset 0 0 30px rgba(255,255,255,.65),inset -12px -18px 40px rgba(140,90,220,.18),0 20px 50px -20px rgba(90,70,160,.25);-webkit-backdrop-filter:blur(2px) saturate(1.3);backdrop-filter:blur(2px) saturate(1.3);animation:s67fl 18s ease-in-out infinite alternate,s67hue 14s linear infinite}@keyframes s67fl{0%{transform:translate(0,0) scale(1)}100%{transform:translate(var(--dx),var(--dy)) scale(1.06)}}@keyframes s67hue{to{filter:hue-rotate(360deg)}}@media (prefers-reduced-motion:reduce){#s67orbs i{animation:none}}@media print{#s67orbs{display:none!important}html.s67-glass{background:#fff!important}}";
(D.head||de).appendChild(gs);
function orbs(){if(D.getElementById("s67orbs"))return;var w=D.createElement("div");w.id="s67orbs";w.setAttribute("aria-hidden","true");var O=[[8,12,260,40,-30],[70,6,180,-30,40],[82,58,340,-50,-40],[18,64,220,30,-50],[45,35,120,25,30],[58,82,150,-20,-25],[30,88,90,35,-20],[90,30,100,-25,35]];O.forEach(function(o,k){var e=D.createElement("i");e.style.cssText="right:"+o[0]+"%;top:"+o[1]+"%;width:"+o[2]+"px;height:"+o[2]+"px;--dx:"+o[3]+"px;--dy:"+o[4]+"px;animation-delay:-"+(k*2.3)+"s,-"+(k*1.7)+"s";w.appendChild(e)});D.body.insertBefore(w,D.body.firstChild)}
if(D.body)orbs();else D.addEventListener("DOMContentLoaded",orbs);return}
if(D.getElementById("s67season"))return;
function season(){var s=null;try{if(q&&q!=="demo")sessionStorage.setItem("s67s",q);s=sessionStorage.getItem("s67s")}catch(e){}
 if(s==="autumn"||s==="winter"||s==="spring"||s==="summer")return s;
 var n=new Date(),k=(n.getMonth()+1)*100+n.getDate();return k>=1201||k<320?"winter":k<621?"spring":k<923?"summer":"autumn"}
var S=season(),B="/school67/bg/",IMG=B+S+".jpg";
var VS={autumn:["https://assets.mixkit.co/videos/34045/34045-720.mp4"],winter:[],spring:["https://videos.pexels.com/video-files/36496434/15475822_1280_720_30fps.mp4"],summer:["https://videos.pexels.com/video-files/33794003/14344334_1280_720_30fps.mp4"]};
var RM=false;try{RM=W.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
/* يظهر الخلفية فورًا قبل تحميل محتوى الصفحة */
de.classList.add("s67bgon","s67-"+S);
var hd=D.head||de;
try{var pr=D.createElement("link");pr.rel="preload";pr.as="image";pr.href=IMG;pr.setAttribute("fetchpriority","high");hd.appendChild(pr)}catch(e){}
var st=D.createElement("style");st.id="s67fbg";st.textContent="html.s67bgon{background:linear-gradient(rgba(255,255,255,.42),rgba(255,255,255,.42)),url("+IMG+") center/cover fixed no-repeat #eef3f3!important}html.s67bgon body{background:transparent!important;background-image:none!important}#s67fpic,#s67fvid{position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;object-fit:cover;z-index:-3;pointer-events:none;background-size:cover;background-position:center}#s67fveil{position:fixed;top:0;left:0;right:0;bottom:0;z-index:-2;pointer-events:none;background:rgba(255,255,255,.42)}#s67fvid{opacity:0;transition:opacity .8s}#s67fvid.on{opacity:1}@media print{#s67fpic,#s67fvid,#s67fveil{display:none!important}html.s67bgon,html.s67bgon body{background:#fff!important}}";
hd.appendChild(st);
function go(){if(D.getElementById("s67fpic"))return;
 var p=D.createElement("div");p.id="s67fpic";p.style.backgroundImage="url("+IMG+")";D.body.appendChild(p);
 var ve=D.createElement("div");ve.id="s67fveil";D.body.appendChild(ve);
 if(RM)return;
 var L=VS[S]&&VS[S].length?VS[S]:[B+S+".mp4"],v=D.createElement("video");v.id="s67fvid";v.muted=true;v.loop=true;v.autoplay=true;v.setAttribute("playsinline","");v.setAttribute("muted","");v.setAttribute("aria-hidden","true");v.preload="auto";
 v.onerror=function(){if(v.parentNode)v.parentNode.removeChild(v)};v.onplaying=function(){v.classList.add("on")};v.src=L[0];D.body.insertBefore(v,ve);
 var pl=v.play&&v.play();if(pl&&pl.catch)pl.catch(function(){});}
if(D.body)go();else D.addEventListener("DOMContentLoaded",go);
})();
