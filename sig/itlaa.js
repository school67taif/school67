(function(){
var API="https://script.google.com/macros/s/AKfycby7qz3waZtePIuJiUbslimSem7cKZDKcr2ZbhCblTVEjG536GIRwoMWPSDlgqrDJGkgFA/exec",LID="itlaa-1448";
var SIGN="/school67/f/%D9%85%D9%86%D8%B5%D8%A9%20%D8%A7%D9%84%D8%AA%D9%88%D9%82%D9%8A%D8%B9%20%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%20%D9%84%D9%84%D9%85%D9%86%D8%B3%D9%88%D8%A8%D8%A7%D8%AA.html?k="+LID;
var R=[["m01","المشرفة التربوية","عائشه العمري"],["m02","فريق التقويم الخارجي",""]];
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function build(){
 if(document.getElementById("s67itlaa"))return;
 var d=document,sec=d.createElement("section");sec.id="s67itlaa";sec.dir="rtl";
 sec.style.cssText="max-width:1100px;margin:18px auto;padding:12px 14px;border:1px solid #DDE5E5;border-radius:14px;background:#fff;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif;color:#1B2D24;break-inside:avoid";
 var h='<h2 style="font:700 15px/1.6 \'Noto Kufi Arabic\',Tahoma;color:#660033;margin:0 0 8px">الاطلاع على الملف</h2><table style="width:100%;border-collapse:collapse;font-size:13px;text-align:center"><thead><tr>'+
 ['الصفة','الاسم','التوقيع بالاطلاع','التاريخ'].map(function(x){return '<th style="background:var(--s67g,#10653B);color:#fff;padding:6px;border:1px solid #fff">'+x+'</th>'}).join("")+'</tr></thead><tbody>';
 R.forEach(function(r){h+='<tr><td style="border:1px solid #DDE5E5;padding:6px">'+r[1]+'</td><td style="border:1px solid #DDE5E5;padding:6px;font-weight:700">'+(r[2]||'<span style="color:#5D6D70">…………</span>')+'</td><td style="border:1px solid #DDE5E5;padding:4px;height:46px" id="s67it-'+r[0]+'"><span style="color:#5D6D70">…………</span></td><td style="border:1px solid #DDE5E5;padding:6px" id="s67itd-'+r[0]+'">…………</td></tr>'});
 h+='</tbody></table>';
 sec.innerHTML=h;
 var ps=d.querySelectorAll("section.pg"),ft=d.querySelector("footer"),mn=d.querySelector("main");
 if(window.__s67itB){d.body.appendChild(sec)}else if(ps.length){sec.style.margin="14px 0 0";ps[ps.length-1].appendChild(sec)}else if(ft&&ft.parentNode)ft.parentNode.insertBefore(sec,ft);else if(mn)mn.appendChild(sec);else d.body.appendChild(sec);
 window.__s67itB=1;
 try{fetch(API+"?id="+LID,{credentials:"omit",cache:"no-store"}).then(function(r){return r.json()}).then(function(o){if(!o||!o.ok)return;(o.members||[]).forEach(function(m){var c=d.getElementById("s67it-"+m.k),t=d.getElementById("s67itd-"+m.k);if(!c)return;if(m.img){c.innerHTML='<img src="'+m.img+'" alt="" style="height:40px;max-width:150px;object-fit:contain">';if(t)t.textContent=m.h||""}else{c.innerHTML='<a class="noprint" href="'+SIGN+'" style="color:#10653B;font-weight:700;text-decoration:none">توقيع الاطلاع ←</a>'}})}).catch(function(){})}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(build,300)});else setTimeout(build,300);
var s67n=0,s67t=setInterval(function(){try{build()}catch(e){}if(++s67n>5)clearInterval(s67t)},1500);
})();

/*s67revjs*/(function(){try{var D=document;function run(){try{var t=(D.title||"")+" "+((D.querySelector("h1")||{}).textContent||"");if(!/^\s*(سجل|ملف|منصة|خطة|الخطة|متابعة|السجلات|بيان|تقارير|إحصائية)/.test(t.replace(/^\s+/,"")))return;if(D.querySelector(".s67rev"))return;var W=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT,null),n,top=[];while(n=W.nextNode()){var v=n.nodeValue;if(!v||v.length>400)continue;var e=n.parentElement;if(!e||e.closest("script,style,#s67itlaa,#s67kb,#s67dlg"))continue;var r=e.getBoundingClientRect();if(!r.height)continue;var y=r.top+(window.scrollY||0);if(y>1400)break;if(/المراجعة/.test(v))return;if(/مديرة المدرسة\s*[:：]/.test(v))top.push(e)}if(!top.length)return;var e=top[0];while(e.parentElement&&/^(B|SPAN|STRONG|BDI|SMALL)$/.test(e.tagName))e=e.parentElement;var d=D.createElement("div");d.className="s67rev";d.setAttribute("style","text-align:center;color:#5D6D70;font-size:13.5px;margin:2px 0 8px");d.innerHTML="المراجعة: <b style=\"color:#1B2A2D\">شهرية مع اجتماع اللجنة المختصة</b>";e.parentNode.insertBefore(d,e.nextSibling)}catch(x){}}if(D.readyState==="complete")setTimeout(run,900);else window.addEventListener("load",function(){setTimeout(run,900)})}catch(e){}})();

/*s67stcap*/(function(){try{if(document.getElementById("s67stcap"))return;var st=document.createElement("style");st.id="s67stcap";st.textContent='img[alt*="ختم"],img.s67st,img.stp,.ap-stamp img,.sg .ln img.st,.stamp>img{position:static!important;max-width:132px!important;max-height:84px!important;width:auto!important;height:auto!important;object-fit:contain;transform:none!important;margin-left:10px!important;margin-right:10px!important;vertical-align:middle}img[alt*="توقيع"]{margin-right:0!important;margin-left:0!important}img[alt*="ختم"][style*="height"],img.s67st[style*="height"]{height:auto!important}';(document.head||document.documentElement).appendChild(st)}catch(e){}})();
