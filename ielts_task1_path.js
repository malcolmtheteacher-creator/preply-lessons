/* The IELTS Writing Task 1 path: one list of steps, and a slim bar on each step page with Back / Next. */
(function(){
var HOME='ielts_task_1_dashboard.html';
var STEPS=[
 ['ielts_task_1_master_lesson.html','What a Band 8 Task 1 looks like'],
 ['exam_c1_ielts_paper_landscape.html','The Paper Landscape: choose what matters'],
 ['ielts_task1_phrase_vault_b2.html','Trends 1: words for change'],
 ['ielts_task1_phrase_flip_b2.html','Trends 2: say it two ways'],
 ['ielts_task1_gauntlet_b2.html','Trends 3: write it'],
 ['ielts_task1_compare_vault_b2.html','Compare 1: see and say'],
 ['ielts_task1_compare_flip_b2.html','Compare 2: say it two ways'],
 ['ielts_task1_compare_gauntlet_b2.html','Compare 3: write it'],
 ['ielts_task1_intro_vault_b2.html','Overview 1: introductions and overviews'],
 ['ielts_task1_intro_flip_b2.html','Overview 2: fix them'],
 ['ielts_task1_intro_gauntlet_b2.html','Overview 3: write it'],
 ['ielts_task_1_lesson_2_line_graphs.html','Line graphs'],
 ['ielts_task_1_lesson_3_bar_pie.html','Bar charts, pie charts and tables'],
 ['ielts_task_1_lesson_4_process_maps.html','Processes and maps'],
 ['ielts_task1_band8_models.html','Band 8 answers for every chart'],
 ['ielts_task1_phrase_cheatsheet.html','Language reference']
];
window.IELTS_T1_STEPS=STEPS;
var file=(location.pathname.split('/').pop()||'').toLowerCase(),i=-1;
for(var k=0;k<STEPS.length;k++)if(STEPS[k][0]===file)i=k;
if(i<0)return;
try{var d=JSON.parse(localStorage.getItem('ielts_t1_path')||'{}');d[file]=1;localStorage.setItem('ielts_t1_path',JSON.stringify(d))}catch(e){}
var css='.t1path{font:600 15px/1.3 "DM Sans","Segoe UI",system-ui,sans-serif;background:#22304a;color:#fff;display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:8px 16px;position:relative;z-index:50}'+
 '.t1path a{color:#fff;text-decoration:none;border-radius:8px;margin:0;line-height:1.3;float:none;position:static;display:inline-block}.t1path .home{font-weight:700;opacity:.92;white-space:nowrap}.t1path .home:hover{opacity:1;text-decoration:underline}'+
 '.t1path .where{flex:1 1 auto;min-width:0;opacity:.85;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.t1path .t1go{border:2px solid rgba(255,255,255,.75);padding:4px 12px;white-space:nowrap}.t1path .t1go.t1next{background:#fff;color:#22304a;border-color:#fff}'+
 '.t1path.inline{background:transparent;padding:0;display:inline-flex;flex-wrap:nowrap;font-size:14px}.t1path.inline .where{display:none}'+
 '@media (max-width:620px){.t1path .where{flex-basis:100%;order:3}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(){var b=document.createElement('nav');b.className='t1path';b.setAttribute('aria-label','IELTS Writing Task 1 path');
  var h='<a class="home" href="'+HOME+'">IELTS Task 1 · Road to Band 8</a><span class="where">Step '+(i+1)+' of '+STEPS.length+': '+STEPS[i][1]+'</span>';
  if(i>0)h+='<a class="t1go" href="'+STEPS[i-1][0]+'" title="'+STEPS[i-1][1]+'">← Step '+i+'</a>';
  if(i<STEPS.length-1)h+='<a class="t1go t1next" href="'+STEPS[i+1][0]+'" title="'+STEPS[i+1][1]+'">Step '+(i+2)+' →</a>';
  else h+='<a class="t1go t1next" href="'+HOME+'">Back to the path →</a>';
  b.innerHTML=h;return b}
function put(){
  /* full-screen pop-up books: put a compact version in the title bar instead of above the page */
  var top=document.getElementById('houseWrap')&&document.getElementById('top');
  if(top){var b=el();b.classList.add('inline');b.querySelector('.home').textContent='Task 1 path';var old=top.querySelector('.crosslink');if(old)old.replaceWith(b);else top.appendChild(b);return}
  document.body.insertBefore(el(),document.body.firstChild)}
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
