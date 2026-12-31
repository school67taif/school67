(function(){var d=document,cs=d.currentScript||d.getElementById("s67kslive");if(!cs)return;var id=cs.getAttribute("data-k");if(!id)return;
var API="https://script.google.com/macros/s/AKfycby7qz3waZtePIuJiUbslimSem7cKZDKcr2ZbhCblTVEjG536GIRwoMWPSDlgqrDJGkgFA/exec";
function N(s){return (s||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim()}
var AL=[],BY={};
function who(t){t=" "+N(t)+" ";for(var i=0;i<AL.length;i++){if(t.indexOf(" "+AL[i][0]+" ")>=0)return AL[i][1]}return null}
var IN=cs.getAttribute("data-in");
function run(){d.querySelectorAll("table").forEach(function(tb){if(IN){var sc=tb.closest("section"),hh=sc&&sc.querySelector("h2");if(!hh||!new RegExp(IN).test(hh.textContent))return}var hr=tb.tHead&&tb.tHead.rows[tb.tHead.rows.length-1]||tb.rows[0];if(!hr)return;var H=[];for(var i=0;i<hr.cells.length;i++){for(var j=0;j<(hr.cells[i].colSpan||1);j++)H.push(hr.cells[i].textContent)}if(!H.some(function(h){return /توقيع/.test(h)}))return;
Array.prototype.forEach.call(tb.tBodies.length?tb.tBodies[0].rows:[],function(tr){var idx=0;for(var c=0;c<tr.cells.length;c++){var td=tr.cells[c],h=H[idx]||"";idx+=td.colSpan||1;if(!/توقيع/.test(h)||td.querySelector("img"))continue;if(N(td.textContent).replace(/[.…\s_]/g,"").length)continue;var k=null;for(var p=c-1;p>=0&&!k;p--){k=who(tr.cells[p].textContent)}var g=k&&BY[k];if(!g||!g.img)continue;var m=d.createElement("img");m.src=g.img;m.className="s67ks";m.alt="توقيع "+g.name;m.style.cssText="height:30px;max-width:110px;display:block;margin:0 auto";td.textContent="";td.appendChild(m)}})})}
fetch(API+"?id="+encodeURIComponent(id),{credentials:"omit",cache:"no-store"}).then(function(r){return r.json()}).then(function(o){if(!o||!o.ok||!o.members)return;var cnt={},tmp=[];
o.members.forEach(function(x){BY[x.k]=x;var t=N(x.name).split(" "),f=t[0],l=t[t.length-1];[N(x.name),f+" "+l,t.length>2?f+" "+t[1]+" "+l:"",t.length>2?f+" "+t[1]:""].forEach(function(a){if(a)tmp.push([a,x.k])})});
tmp.forEach(function(x){cnt[x[0]]=(cnt[x[0]]||0)+1});AL=tmp.filter(function(x){return cnt[x[0]]===1}).sort(function(a,b){return b[0].length-a[0].length});
run();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(run,300)}).observe(d.body,{childList:true,subtree:true})}).catch(function(){})})();
