(function(){"use strict";var W=window,D=document,de=D.documentElement;if(W.__s67ksa)return;W.__s67ksa=1;
var RM=false;try{RM=W.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var hd=D.head||de,st=D.createElement("style");st.id="s67ksaCss";
st.textContent="html{--s67kh:190px;background:#FBF8F1 linear-gradient(180deg,#F1F6F0 0,#FBF8F1 420px,#F6EEDD 100%) no-repeat!important}html body{background-color:transparent!important;background-image:none!important}#s67sky,#s67pic,#s67vid,#s67fpic,#s67fvid,#s67fveil,#s67orbs{display:none!important}#s67ksa{position:relative;width:100%;height:var(--s67kh);pointer-events:none;overflow:hidden;border-bottom:4px solid #B8963E;box-shadow:0 6px 18px rgba(11,107,71,.16);background:linear-gradient(180deg,#E9F2EC 0,#F7F3E6 70%,#EFE3C4 100%)}#s67ksa canvas{display:block;width:100%;height:100%}@media(min-width:900px){html{--s67kh:230px}}@media print{html{background:#fff!important}#s67ksa{display:none!important}}";
hd.appendChild(st);
function go(){if(D.getElementById("s67ksa"))return;
var box=D.createElement("div");box.id="s67ksa";box.setAttribute("aria-hidden","true");var c=D.createElement("canvas");box.appendChild(c);de.insertBefore(box,D.body);
var x=c.getContext("2d");if(!x)return;var w=0,h=0,dpr=1,fl=null,fw=0,fh=0,im=new Image(),ok=false,t0=Date.now(),raf=0,last=0;
function size(){dpr=Math.min(2,W.devicePixelRatio||1);w=box.clientWidth;h=box.clientHeight;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);fh=Math.round(Math.min(h*.36,w*.19));fw=Math.round(fh*1.5);if(ok){fl=D.createElement("canvas");fl.width=Math.round(fw*dpr);fl.height=Math.round(fh*dpr);fl.getContext("2d").drawImage(im,0,0,fl.width,fl.height)}}
function soldier(cx,by,s){x.save();x.translate(cx,by);x.scale(s,s);x.fillStyle="#0E3B2A";x.strokeStyle="#0E3B2A";x.lineCap="round";x.lineJoin="round";
 x.fillRect(-9,-8,8,8);x.fillRect(1,-8,8,8);x.fillRect(-11,-4,10,4);x.fillRect(1,-4,10,4);
 x.fillRect(-8,-46,7,40);x.fillRect(1,-46,7,40);
 x.beginPath();x.moveTo(-13,-78);x.lineTo(13,-78);x.lineTo(9,-44);x.lineTo(-9,-44);x.closePath();x.fill();
 x.fillRect(-3,-84,6,7);x.beginPath();x.arc(0,-89,6.4,0,7);x.fill();
 x.beginPath();x.moveTo(-8.5,-91);x.quadraticCurveTo(-9,-99,0,-99.5);x.quadraticCurveTo(10,-99,9.5,-91.5);x.closePath();x.fill();x.fillRect(-9,-92.5,20,2.2);
 x.lineWidth=5.6;x.beginPath();x.moveTo(-13,-75);x.lineTo(-14.5,-47);x.stroke();
 x.beginPath();x.moveTo(13,-75);x.lineTo(22,-80);x.lineTo(9,-92);x.stroke();
 x.fillStyle="#B8963E";x.fillRect(-9.5,-50,19,2.6);x.restore()}
function draw(){var T=(Date.now()-t0)/1000;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
 var g=x.createRadialGradient(w*.5,h*.2,0,w*.5,h*.2,w*.6);g.addColorStop(0,"rgba(255,244,205,.85)");g.addColorStop(1,"rgba(255,244,205,0)");x.fillStyle=g;x.fillRect(0,0,w,h);
 var gy=h-16;x.fillStyle="#0B6B47";x.fillRect(0,gy,w,16);x.fillStyle="#B8963E";x.fillRect(0,gy-3,w,3);
 var px=Math.round(w*.5+fw*.5),pt=10;
 x.fillStyle="#8A7A4A";x.fillRect(px,pt,3.5,gy-pt);x.fillStyle="#B8963E";x.beginPath();x.arc(px+1.75,pt-2,4,0,7);x.fill();x.fillRect(px-7,gy-7,18,5);
 if(fl){var n=Math.ceil(fw/2),top=pt+6,k=2*Math.PI/(fw*.85),A=fh*.085;
  for(var i=0;i<n;i++){var dx=i*2,r=dx/fw,ph=k*dx-T*3.1,off=Math.sin(ph)*A*r+Math.sin(ph*.5+1)*A*.5*r,sq=1-.05*r*(1+Math.cos(ph));
   var X=px-dx-2;x.drawImage(fl,(fw-dx-2)*dpr,0,2*dpr,fl.height,X,top+off+r*3,2.3,fh*sq);
   var sh=Math.cos(ph)*r;if(sh>0){x.fillStyle="rgba(0,0,0,"+(sh*.2).toFixed(3)+")"}else{x.fillStyle="rgba(255,255,255,"+(-sh*.07).toFixed(3)+")"}x.fillRect(X,top+off+r*3,2.3,fh*sq)}}
 var sc=Math.min(h*.42,w*.21)/100,N=w<520?6:w<900?8:12,gap=w/(N+1);
 for(var j=1;j<=N;j++){var cx=gap*j;if(Math.abs(cx-(px+2))<gap*.38)cx+=cx<px?-gap*.2:gap*.2;soldier(cx,gy-2,sc)}}
function loop(ts){raf=W.requestAnimationFrame(loop);if(ts-last<33)return;last=ts;draw()}
function run(){W.cancelAnimationFrame(raf);if(RM||D.hidden){draw();return}raf=W.requestAnimationFrame(loop)}
im.onload=function(){ok=true;size();run()};im.src="/school67/bg/ksa/flag.svg";
size();draw();var rt=0;W.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){size();draw()},120)});D.addEventListener("visibilitychange",run)}
if(D.body)go();else D.addEventListener("DOMContentLoaded",go)})();
