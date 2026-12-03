/* The IELTS Speaking path: one list of steps, and a slim bar on each step page with Back / Next. */
(function(){
var HOME='ielts_speaking_dashboard.html';
var STEPS=[
 ['ielts_speaking_band8_models.html','What Band 8 sounds like'],
 ['exam_c1_ielts_speaking_journey.html','The Speaking Journey: three shapes'],
 ['ielts_speaking_part1.html','Part 1: your first answers'],
 ['ielts_speaking_part1_band7.html','Part 1: sounding natural'],
 ['ielts_speaking_part1_lesson2_topics.html','Part 1: everyday topics'],
 ['ielts_speaking_part2.html','Part 2: the long turn'],
 ['ielts_speaking_part3.html','Part 3: the discussion'],
 ['ielts_speaking_fluency.html','Keep going: fluency and paraphrase'],
 ['ielts_speaking_pronunciation.html','Easy to understand: pronunciation'],
 ['ielts_speaking_grammar_toolkit.html','Grammar that sounds natural'],
 ['tools/speaking-practice.html','Full mock test']
];
window.IELTS_SP_STEPS=STEPS;
var parts=location.pathname.toLowerCase().split('/'),file=parts.pop()||'',dir=parts.pop()||'',i=-1,BASE=dir==='tools'?'../':'';
for(var k=0;k<STEPS.length;k++){var f=STEPS[k][0].split('/');if(f[f.length-1]===file&&(f.length>1)===(dir==='tools'))i=k}
if(i<0)return;
try{var d=JSON.parse(localStorage.getItem('ielts_sp_path')||'{}');d[STEPS[i][0]]=1;localStorage.setItem('ielts_sp_path',JSON.stringify(d))}catch(e){}
var css='.t1path{font:600 15px/1.3 "DM Sans","Segoe UI",system-ui,sans-serif;background:#22304a;color:#fff;display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:8px 16px;position:relative;z-index:50}'+
 '.t1path a{color:#fff;text-decoration:none;border-radius:8px;margin:0;line-height:1.3;float:none;position:static;display:inline-block}.t1path .home{font-weight:700;opacity:.92;white-space:nowrap}.t1path .home:hover{opacity:1;text-decoration:underline}'+
 '.t1path .where{flex:1 1 auto;min-width:0;opacity:.85;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.t1path .t1go{border:2px solid rgba(255,255,255,.75);padding:4px 12px;white-space:nowrap}.t1path .t1go.t1next{background:#fff;color:#22304a;border-color:#fff}'+
 '.t1path.inline{background:transparent;padding:0;display:inline-flex;flex-wrap:nowrap;font-size:14px}.t1path.inline .where{display:none}'+
 '@media (max-width:620px){.t1path .where{flex-basis:100%;order:3}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(){var b=document.createElement('nav');b.className='t1path';b.setAttribute('aria-label','IELTS Speaking path');
  var h='<a class="home" href="'+BASE+HOME+'">IELTS Speaking · Road to Band 8</a><span class="where">Step '+(i+1)+' of '+STEPS.length+': '+STEPS[i][1]+'</span>';
  if(i>0)h+='<a class="t1go" href="'+BASE+STEPS[i-1][0]+'" title="'+STEPS[i-1][1]+'">← Step '+i+'</a>';
  if(i<STEPS.length-1)h+='<a class="t1go t1next" href="'+BASE+STEPS[i+1][0]+'" title="'+STEPS[i+1][1]+'">Step '+(i+2)+' →</a>';
  else h+='<a class="t1go t1next" href="'+BASE+HOME+'">Back to the path →</a>';
  b.innerHTML=h;return b}
function put(){
  /* full-screen pop-up books: put a compact version in the title bar instead of above the page */
  var top=document.getElementById('houseWrap')&&document.getElementById('top');
  if(top){var b=el();b.classList.add('inline');b.querySelector('.home').textContent='Speaking path';var old=top.querySelector('.crosslink');if(old)old.replaceWith(b);else top.appendChild(b);return}
  document.body.insertBefore(el(),document.body.firstChild)}
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
