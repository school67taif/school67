(function(){"use strict";var W=window,D=document,de=D.documentElement;if(W.__s67ksa)return;W.__s67ksa=1;
var RM=false,PT=false;try{RM=W.matchMedia("(prefers-reduced-motion: reduce)").matches;PT=W.matchMedia("(orientation: portrait)").matches}catch(e){}
var B="/school67/bg/ksa/cloth-"+(PT?"p":"l"),F="/school67/bg/ksa/flag-l",hd=D.head||de,st=D.createElement("style");st.id="s67ksaCss";
st.textContent="html{background:#165d31 url("+B+".jpg) center/cover fixed no-repeat!important}html body{background-color:transparent!important;background-image:none!important}#s67sky,#s67pic,#s67vid,#s67fpic,#s67fvid,#s67fveil,#s67orbs{display:none!important}#s67kv,#s67kp{position:fixed;top:0;left:0;width:100%;height:100%;object-fit:cover;z-index:-3;pointer-events:none;background:url("+B+".jpg) center/cover no-repeat}#s67kv{opacity:0;transition:opacity .8s}#s67kv.on{opacity:1}#s67kl{position:fixed;top:0;left:0;right:0;bottom:0;z-index:-2;pointer-events:none;background:rgba(255,255,255,.58)}#s67kf{position:relative;width:100%;height:min(56.25vw,300px);overflow:hidden;pointer-events:none;background:linear-gradient(90deg,#0f4a27,#165d31 50%,#0f4a27);border-bottom:4px solid #B8963E;box-shadow:0 6px 18px rgba(0,0,0,.18)}#s67kf video,#s67kf i{position:absolute;top:0;left:50%;height:100%;aspect-ratio:16/9;transform:translateX(-50%);display:block;background:url("+F+".jpg) center/cover no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 7%,#000 93%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 7%,#000 93%,transparent 100%)}@media(max-width:533px){#s67kf video,#s67kf i{-webkit-mask-image:none;mask-image:none}}@media print{#s67kv,#s67kp,#s67kl,#s67kf{display:none!important}html,html body{background:#fff!important}}";
hd.appendChild(st);
function go(){if(D.getElementById("s67kl"))return;
 var p=D.createElement("div");p.id="s67kp";p.setAttribute("aria-hidden","true");D.body.appendChild(p);
 var l=D.createElement("div");l.id="s67kl";l.setAttribute("aria-hidden","true");D.body.appendChild(l);
 var f=D.createElement("div");f.id="s67kf";f.setAttribute("aria-hidden","true");f.appendChild(D.createElement("i"));de.insertBefore(f,D.body);
 if(RM)return;
 var fv=D.createElement("video");fv.muted=true;fv.loop=true;fv.autoplay=true;fv.setAttribute("playsinline","");fv.setAttribute("muted","");fv.setAttribute("disablepictureinpicture","");fv.preload="auto";fv.onerror=function(){if(fv.parentNode)fv.parentNode.removeChild(fv)};fv.src=F+".mp4";f.appendChild(fv);
 var v=D.createElement("video");v.id="s67kv";v.muted=true;v.loop=true;v.autoplay=true;v.setAttribute("playsinline","");v.setAttribute("muted","");v.setAttribute("aria-hidden","true");v.setAttribute("disablepictureinpicture","");v.preload="auto";
 v.onerror=function(){if(v.parentNode)v.parentNode.removeChild(v)};v.onplaying=function(){v.classList.add("on")};v.src=B+".mp4";D.body.insertBefore(v,l);
 function pl(){[v,fv].forEach(function(e){var q=e.play&&e.play();if(q&&q.catch)q.catch(function(){})})}pl();
 D.addEventListener("visibilitychange",function(){if(D.hidden){try{v.pause();fv.pause()}catch(e){}}else pl()})}
if(D.body)go();else D.addEventListener("DOMContentLoaded",go)})();
