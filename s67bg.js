(function(){"use strict";var W=window,D=document,de=D.documentElement;if(W.__s67bg)return;W.__s67bg=1;
/*S67UI2812*/(function(){try{var H=D.head||de;if(!D.querySelector('meta[name=format-detection]')){var m=D.createElement("meta");m.name="format-detection";m.content="telephone=no,date=no,address=no";H.appendChild(m)}
var s=D.createElement("style");s.textContent="html body #s67nv#s67nv{flex-wrap:nowrap!important;width:max-content!important;max-width:calc(100vw - 20px)!important;padding:4px!important;gap:5px!important;row-gap:0!important;border-radius:999px!important;transition:bottom .25s}html body #s67nv#s67nv>*{flex:0 0 auto!important;height:32px!important;min-height:0!important;padding:0 11px!important;font-size:12px!important;line-height:32px!important;white-space:nowrap!important;margin:0!important;position:static!important;transform:none!important}html.s67dn body #s67nv#s67nv{bottom:-70px!important}table.chk th{text-align:center}table.chk{border-bottom:1px solid #DDE5E5!important}.tbl-wrap{padding-bottom:1px}";
(D.body||de).appendChild(s);var y=0;W.addEventListener("scroll",function(){var n=W.pageYOffset||0,b=n+W.innerHeight>de.scrollHeight-60;if(Math.abs(n-y)<8)return;de.classList.toggle("s67dn",n>y&&n>120&&!b);y=n},{passive:true})}catch(e){}})();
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
try{var ks=D.createElement("script");ks.src="/school67/bg/ksa/ksa.js?v=8";(D.head||de).appendChild(ks)}catch(e){}
})();

/*S67CL2812*/(function(){if(window.s67cl)return;window.s67cl=1;var C="#8A6D1F",y=document.createElement("style");y.textContent="*{--d67b:#8A6D1F!important;--d67bs:#F7EEDB!important}";(document.head||document.documentElement).appendChild(y);
function red(c){var m=(c||"").match(/[\d.]+/g);if(!m||m.length<3||(m[3]!==undefined&&+m[3]<.5))return 0;var r=+m[0],g=+m[1],b=+m[2];return r>150&&r-g>75&&r-b>60&&g<100}
function run(){try{[].slice.call(document.querySelectorAll("body *"),0,9000).forEach(function(e){
if(e.s67c||/^(SCRIPT|STYLE|IMG|BR|OPTION)$/.test(e.tagName)||e.closest("#s67ap,.pp")||/الجواز الأحمر/.test((e.parentNode||e).textContent.slice(0,80)))return;var S=getComputedStyle(e);
if(e.ownerSVGElement){var v=e.ownerSVGElement.getBoundingClientRect();if(v.width<60)return;if(red(S.fill)){e.style.setProperty("fill",C,"important");e.s67c=1}if(red(S.stroke)){e.style.setProperty("stroke",C,"important");e.s67c=1}return}
var w=e.getBoundingClientRect();if(!w.width||!w.height)return;
var P=(S.backgroundColor||"").match(/\d+/g);if(P&&P.length===3&&+P[0]>235&&P[1]-0<233&&P[1]>200&&P[0]-P[1]>14&&P[1]-P[2]<8&&w.height<=60)e.style.setProperty("background","#F7EEDB","important");
if(red(S.backgroundColor)&&w.height<=70&&!/^(H1|H2|H3|HEADER|NAV|TR|TH)$/.test(e.tagName)){e.style.setProperty("background",C,"important");e.s67c=1}
if(red(S.color)&&e.textContent.trim()){e.style.setProperty("color",C,"important");e.s67c=1}})}catch(x){}}
var t;function go(d){if(t)return;t=setTimeout(function(){t=0;run()},d)}
if(document.readyState==="complete")go(700);else addEventListener("load",function(){go(700)});
var n0=0;try{new MutationObserver(function(){if(n0<40&&!t){n0++;go(600)}}).observe(document.documentElement,{childList:true,subtree:true})}catch(x){}
document.addEventListener("click",function(){n0=0;go(500)},true);document.addEventListener("change",function(){go(500)},true)})();

/*S67PRINT*/(function(){var c=document.currentScript,u=c&&c.src?c.src.replace(/s67bg\.js.*$/,"s67print.js"):"/school67/s67print.js",x=document.createElement("script");x.src=u+"?v=1";x.async=true;(document.head||document.documentElement).appendChild(x)})();
