/* The IELTS Writing Task 2 path: one list of steps, and a slim bar on each step page with Back / Next. */
(function(){
var HOME='ielts_task_2_dashboard.html';
var STEPS=[
 ['ielts_lesson_2_marking_criteria.html','What the examiner is counting'],
 ['exam_c1_ielts_essay_house.html','The Essay House: build one in 3D'],
 ['ielts_writing_opinion_essay.html','Opinion essay: the shape, through a story'],
 ['ielts_writing_discussion_essay.html','Discussion essay: the shape, through a story'],
 ['ielts_writing_advantages_disadvantages_essay.html','Advantages and disadvantages: the shape, through a story'],
 ['ielts_writing_problem_solution_essay.html','Problem and solution: the shape, through a story'],
 ['ielts_writing_two_part_essay.html','Two-part question: the shape, through a story'],
 ['ielts_lesson_1_academic_paragraphs.html','Introductions'],
 ['ielts_lesson_3_body_paragraphs.html','Body paragraphs'],
 ['ielts_lesson_5_conclusions_linking.html','Conclusions and linking'],
 ['ielts_lesson_4_time_management.html','Plan in five minutes'],
 ['ielts_lesson_13_cohesion_coherence.html','Make your essay flow'],
 ['ielts_lesson_15_common_mistakes.html','Common mistakes and how to fix them'],
 ['ielts_language_accuracy_clinic_v2.html','Accuracy clinic: articles and word choice'],
 ['ielts_task2_band8_models.html','Band 8 essays for every question'],
 ['ielts_essay_dashboard.html','Practice essays, all five types'],
 ['ielts_lesson_18_exam_simulation.html','The full writing test'],
 ['ielts_lesson_19_feedback_analysis.html','Your improvement plan']
];
window.IELTS_T2_STEPS=STEPS;
var file=(location.pathname.split('/').pop()||'').toLowerCase(),i=-1;
for(var k=0;k<STEPS.length;k++)if(STEPS[k][0]===file)i=k;
if(i<0)return;
try{var d=JSON.parse(localStorage.getItem('ielts_t2_path')||'{}');d[file]=1;localStorage.setItem('ielts_t2_path',JSON.stringify(d))}catch(e){}
var road=/[?&]road=2(&|$)/.test(location.search),inCourse=/^ielts_lesson_/.test(file);
if(inCourse&&!road)return;
var css=(inCourse?'.icn,.icn-end{display:none!important}':'')+'.t2path{font:600 15px/1.3 "DM Sans","Segoe UI",system-ui,sans-serif;background:#22304a;color:#fff;display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:8px 16px;position:relative;z-index:50}'+
 '.t2path a{color:#fff;text-decoration:none;border-radius:8px;margin:0;line-height:1.3;float:none;position:static;display:inline-block}.t2path .home{font-weight:700;opacity:.92;white-space:nowrap}.t2path .home:hover{opacity:1;text-decoration:underline}'+
 '.t2path .where{flex:1 1 auto;min-width:0;opacity:.85;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.t2path .t2go{border:2px solid rgba(255,255,255,.75);padding:4px 12px;white-space:nowrap}.t2path .t2go.t2next{background:#fff;color:#22304a;border-color:#fff}'+
 '.t2path.inline{background:transparent;padding:0;display:inline-flex;flex-wrap:nowrap;font-size:14px}.t2path.inline .where{display:none}'+
 '@media (max-width:620px){.t2path .where{flex-basis:100%;order:3}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function el(){var b=document.createElement('nav');b.className='t2path';b.setAttribute('aria-label','IELTS Writing Task 2 path');
  var h='<a class="home" href="'+HOME+'">IELTS Task 2 · Road to Band 8</a><span class="where">Step '+(i+1)+' of '+STEPS.length+': '+STEPS[i][1]+'</span>';
  if(i>0)h+='<a class="t2go" href="'+STEPS[i-1][0]+'?road=2" title="'+STEPS[i-1][1]+'">← Step '+i+'</a>';
  if(i<STEPS.length-1)h+='<a class="t2go t2next" href="'+STEPS[i+1][0]+'?road=2" title="'+STEPS[i+1][1]+'">Step '+(i+2)+' →</a>';
  else h+='<a class="t2go t2next" href="'+HOME+'">Back to the path →</a>';
  b.innerHTML=h;return b}
function put(){
  /* full-screen pop-up books: put a compact version in the title bar instead of above the page */
  var top=document.getElementById('houseWrap')&&document.getElementById('top');
  if(top){var b=el();b.classList.add('inline');b.querySelector('.home').textContent='Task 2 path';var old=top.querySelector('.crosslink');if(old)old.replaceWith(b);else top.appendChild(b);return}
  document.body.insertBefore(el(),document.body.firstChild)}
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
})();
