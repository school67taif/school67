(function(){"use strict";var D=document;if(window.__s67clean)return;window.__s67clean=1;
var VERB=/^\s*(?:[0-9٠-٩]+[\.\-\)]\s*)?(?:اضغطي|أدخلي|ادخلي|اختاري|ارفعي|سجّلي|سجلي|عبّئي|عبئي|راجعي|ابدئي|وزّعي|أسندي|اسحبي|انقري|استخدمي|افتحي|حدّثي|احفظي|صدّري|اطبعي|أضيفي|اضيفي|انسخي|شاركي)\s/;
var HEAD=/^\s*(?:التنبيهات|تنبيهات النظام|خطوات بناء|خطوات العمل في|خطوات الاستخدام|طريقة الاستخدام|كيفية الاستخدام|تعليمات الاستخدام|إرشادات الاستخدام|دليل الاستخدام|تلميح|تلميحات)/;
var SKIP="input,select,option,textarea,script,style,form,dialog,[role=dialog],.modal,.s67keep,[contenteditable=true],#login,[id*=login],[class*=login],[id*=gate],[class*=gate],[id*=toast],[class*=toast],[id^=s67],[class*=lockscr]";
var INL={A:1,B:1,STRONG:1,SPAN:1,CODE:1,SMALL:1,BR:1,I:1,EM:1,BDI:1,KBD:1,MARK:1,U:1};
function inSkip(e){return e.closest&&e.closest(SKIP)}
function leafy(e){for(var c=e.firstElementChild;c;c=c.nextElementSibling){if(!INL[c.tagName])return false}return true}
function hide(e){if(e&&!e.hasAttribute("data-s67c")){e.setAttribute("data-s67c","1");e.style.setProperty("display","none","important")}}
function run(){if(!D.body)return;
 D.querySelectorAll("h2,h3,h4,.sec-head,.panel-title").forEach(function(h){if(inSkip(h))return;if(HEAD.test(h.textContent||"")){var p=h.closest(".panel,.card,.box,.dr-box,section,details")||h.parentElement;if(p&&p!==D.body&&!p.querySelector("table"))hide(p);else hide(h)}});
 D.querySelectorAll("ul.alerts").forEach(function(u){if(!inSkip(u)){var p=u.closest(".panel,.card");hide(p&&!p.querySelector("table")?p:u)}});
 D.querySelectorAll("li,p,small,.hint,.help,.tip,div.note,span.hint").forEach(function(e){if(e.hasAttribute("data-s67c")||inSkip(e)||e.closest("button,a,nav,[role=tablist]"))return;var t=e.textContent||"";if(t.length>420||!leafy(e))return;if(VERB.test(t))hide(e)});
 D.querySelectorAll("ol,ul").forEach(function(l){if(l.hasAttribute("data-s67c")||inSkip(l))return;var li=l.children;if(!li.length)return;for(var i=0;i<li.length;i++){if(!li[i].hasAttribute("data-s67c"))return}hide(l)});
 var w=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT,null),n,a=[];while(n=w.nextNode()){var v=n.nodeValue;if(v&&v.indexOf("يُستكمل")>-1)a.push(n)}
 a.forEach(function(n){if(n.parentElement&&inSkip(n.parentElement))return;var v=n.nodeValue,t=v.trim();
  if(/^\(?يُستكمل/.test(t)&&t.length<80){n.nodeValue=v.replace(t,"…………");return}
  var r=v.replace(/\s*\(يُستكمل[^)]{0,60}\)/g,"").replace(/[\s—\-·]*يُستكمل من:?\s*[^،\.\n<]{0,40}$/,"");if(r!==v)n.nodeValue=r});
}
var tm;function sch(){clearTimeout(tm);tm=setTimeout(run,250)}
function go(){run();try{new MutationObserver(sch).observe(D.body,{childList:true,subtree:true})}catch(e){}}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",go);else go();
})();
