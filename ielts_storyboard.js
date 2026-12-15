/* Storyboards for the Band 8 model pages: four small pictures in a row, one per part of the answer,
   each with its job in plain words and sentence starters. Used by ielts_task2_band8_models.html and ielts_task1_band8_models.html. */
(function(){
var INK='#22304a',T='#2f8f83',C='#d9502f',B='#2b5d8f',G='#b07a12',P='#7a5aa8',PAPER='#fbf7ee';
function svg(inner,label){return '<svg viewBox="0 0 64 64" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
var S='stroke="'+INK+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
var ICON={
 funnel:function(c){return svg('<path d="M8 12h48L38 34v18l-12-6V34z" fill="'+c+'" fill-opacity=".35" '+S+'/><circle cx="20" cy="8" r="2.5" fill="'+c+'"/><circle cx="32" cy="6" r="2.5" fill="'+c+'"/><circle cx="44" cy="8" r="2.5" fill="'+c+'"/>','A funnel: a wide topic narrows to your answer')},
 eye:function(c){return svg('<path d="M6 32c8-14 44-14 52 0-8 14-44 14-52 0z" fill="#fff" '+S+'/><circle cx="32" cy="32" r="9" fill="'+c+'" fill-opacity=".5" '+S+'/><circle cx="32" cy="32" r="3.5" fill="'+INK+'"/>','An eye looking at the whole picture')},
 stack:function(c){return svg('<rect x="12" y="8" width="40" height="11" rx="2" fill="'+c+'" fill-opacity=".9" '+S+'/><rect x="12" y="22" width="40" height="11" rx="2" fill="'+c+'" fill-opacity=".6" '+S+'/><rect x="12" y="36" width="40" height="11" rx="2" fill="'+c+'" fill-opacity=".4" '+S+'/><rect x="12" y="50" width="40" height="6" rx="2" fill="'+c+'" fill-opacity=".25" '+S+'/>','Four blocks stacked: one paragraph built in four steps')},
 flag:function(c){return svg('<path d="M16 56V8" '+S+'/><path d="M16 10h34l-8 10 8 10H16z" fill="'+c+'" fill-opacity=".55" '+S+'/>','A flag at the finish line')},
 scales:function(c){return svg('<path d="M32 10v40M20 52h24" '+S+'/><path d="M12 18h40" '+S+'/><path d="M12 18l-6 16h12zM52 18l-6 16h12z" fill="'+c+'" fill-opacity=".4" '+S+'/><path d="M6 34c0 5 12 5 12 0M46 34c0 5 12 5 12 0" '+S+' fill="none"/>','A pair of scales weighing two sides')},
 sides:function(c){return svg('<rect x="6" y="14" width="23" height="36" rx="3" fill="'+c+'" fill-opacity=".35" '+S+'/><rect x="35" y="14" width="23" height="36" rx="3" fill="'+P+'" fill-opacity=".35" '+S+'/><path d="M12 26h11M12 33h11M12 40h8M41 26h11M41 33h11M41 40h8" '+S+'/>','Two boxes side by side: view A and view B')},
 plusminus:function(c){return svg('<circle cx="20" cy="32" r="14" fill="'+c+'" fill-opacity=".4" '+S+'/><path d="M13 32h14M20 25v14" '+S+'/><circle cx="46" cy="32" r="12" fill="'+C+'" fill-opacity=".35" '+S+'/><path d="M40 32h12" '+S+'/>','A plus sign and a minus sign: advantages and disadvantages')},
 cause:function(c){return svg('<circle cx="14" cy="32" r="9" fill="'+c+'" fill-opacity=".45" '+S+'/><circle cx="50" cy="32" r="9" fill="'+T+'" fill-opacity=".45" '+S+'/><path d="M25 32h14M34 26l6 6-6 6" '+S+' fill="none"/>','A problem on the left with an arrow to its fix on the right')},
 q:function(c){return svg('<circle cx="18" cy="32" r="13" fill="'+c+'" fill-opacity=".4" '+S+'/><text x="18" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="bold" fill="'+INK+'">1</text><circle cx="46" cy="32" r="13" fill="'+B+'" fill-opacity=".4" '+S+'/><text x="46" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="bold" fill="'+INK+'">2</text>','Two numbered circles: question one and question two')},
 trend:function(c){return svg('<path d="M8 8v48h50" '+S+' fill="none"/><path d="M12 46l12-8 10 4 12-20 8 4" stroke="'+c+'" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 22l12 6 10-4 12 8 8-2" stroke="'+INK+'" stroke-opacity=".5" stroke-width="2.5" fill="none" stroke-linecap="round"/>','Two lines rising and falling on a graph')},
 bars:function(c){return svg('<path d="M8 8v48h50" '+S+' fill="none"/><rect x="14" y="30" width="8" height="26" fill="'+c+'" fill-opacity=".8" '+S+'/><rect x="26" y="16" width="8" height="40" fill="'+c+'" fill-opacity=".55" '+S+'/><rect x="38" y="38" width="8" height="18" fill="'+c+'" fill-opacity=".4" '+S+'/>','Three bars of different heights')},
 pie:function(c){return svg('<circle cx="32" cy="32" r="22" fill="'+c+'" fill-opacity=".25" '+S+'/><path d="M32 32V10a22 22 0 0 1 20.9 15z" fill="'+c+'" fill-opacity=".8" '+S+'/><path d="M32 32l20.9-7A22 22 0 0 1 36 53.7z" fill="'+c+'" fill-opacity=".5" '+S+'/>','A pie chart cut into slices')},
 grid:function(c){return svg('<rect x="8" y="10" width="48" height="44" rx="3" fill="#fff" '+S+'/><path d="M8 24h48M24 10v44M40 10v44" '+S+'/><rect x="8" y="10" width="48" height="14" rx="3" fill="'+c+'" fill-opacity=".45" '+S+'/>','A table with rows and columns')},
 steps:function(c){return svg('<circle cx="12" cy="18" r="6" fill="'+c+'" fill-opacity=".6" '+S+'/><circle cx="32" cy="18" r="6" fill="'+c+'" fill-opacity=".6" '+S+'/><circle cx="52" cy="18" r="6" fill="'+c+'" fill-opacity=".6" '+S+'/><path d="M19 18h6M39 18h6" '+S+'/><circle cx="12" cy="46" r="6" fill="'+c+'" fill-opacity=".35" '+S+'/><circle cx="32" cy="46" r="6" fill="'+c+'" fill-opacity=".35" '+S+'/><circle cx="52" cy="46" r="6" fill="'+c+'" fill-opacity=".35" '+S+'/><path d="M19 46h6M39 46h6" '+S+'/><path d="M52 24v16" '+S+'/>','A row of stages joined by arrows')},
 map:function(c){return svg('<path d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6z" fill="#fff" '+S+'/><path d="M22 8v42M42 14v42" '+S+'/><path d="M28 26a6 6 0 1 1 12 0c0 6-6 12-6 12s-6-6-6-12z" fill="'+c+'" fill-opacity=".7" '+S+'/>','A folded map with a pin')}
};
function b(t){return '<span class="blank">'+t+'</span>'}
/* each panel: [colour, icon, title, job, frames[], optional stack labels] */
var STACK=['Topic','Explain','Example','Link'];
var BODY_JOB='One idea, built in four sentences.';
var DATA={
 opinion:{title:'The shape of an opinion essay',intro:'You are asked how far you agree. Your answer stays the same from the first paragraph to the last.',panels:[
  [T,'funnel','Introduction','Say the topic in your own words, then give your answer.',['Some people believe that '+b('the topic, in your own words')+'.','I '+b('agree / partly agree / disagree')+' because '+b('my main reason in a few words')+'.']],
  [C,'stack','Body 1 · first reason',BODY_JOB,['One reason I agree is that '+b('idea')+'.','This matters because '+b('explain it')+'.','For example, '+b('a real or realistic example')+'.','So '+b('link back to the question')+'.'],1],
  [B,'stack','Body 2 · second reason',BODY_JOB+' It can show where your agreement stops.',['However, I do not think '+b('the limit of my answer')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
  [G,'flag','Conclusion','Say your answer again in new words. Add nothing new.',['In conclusion, '+b('my answer again')+'.','Although '+b('the other side')+', '+b('my final point')+'.']]]},
 discussion:{title:'The shape of a discussion essay',intro:'You are asked to discuss two views. Give both a fair hearing, then say where you stand.',panels:[
  [T,'funnel','Introduction','Name both views, then say which one you favour.',['Some people think that '+b('view A')+', while others believe '+b('view B')+'.','This essay will discuss both views. In my opinion, '+b('my view')+'.']],
  [C,'sides','Body 1 · the first view',BODY_JOB+' Be fair to this view, even if you do not share it.',['Supporters of '+b('view A')+' argue that '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
  [B,'sides','Body 2 · the other view and my view',BODY_JOB+' Give the second view fully, then show your own opinion.',['On the other hand, '+b('view B')+' because '+b('idea')+'.','This means that '+b('explain it')+'.','For example, '+b('example')+'.','This is why I think that '+b('my opinion')+'.'],1],
  [G,'flag','Conclusion','Both views in one sentence, then your opinion again.',['In conclusion, although '+b('the view you favour less')+', I believe '+b('my opinion again')+'.']]]},
 advdis:{title:'The shape of an advantages and disadvantages essay',intro:'You are asked to look at the good and the bad. If the question asks whether one side is bigger, you must answer it.',panels:[
  [T,'funnel','Introduction','Say what the topic is, then say you will look at both sides.',['Nowadays, '+b('the topic, in your own words')+'.','This essay will look at the advantages and disadvantages of this. '+b('Your answer, if the question asks for it')+'.']],
  [C,'plusminus','Body 1 · advantages',BODY_JOB,['One clear advantage is '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
  [B,'plusminus','Body 2 · disadvantages',BODY_JOB,['On the other hand, a major drawback is '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
  [G,'scales','Conclusion · weigh them','Say which side is heavier, and why, in one clear sentence.',['Overall, I believe that the '+b('advantages / disadvantages')+' are greater because '+b('reason')+'.']]]},
 problem:{title:'The shape of a problem and solution essay',intro:'You are asked about causes (or problems) and about solutions. Each solution should fit a cause you have named.',panels:[
  [T,'funnel','Introduction','Say what the problem is, then say you will explain the causes and suggest solutions.',['In recent years, '+b('the problem, in your own words')+'.','This essay will explain the main causes and suggest some solutions.']],
  [C,'cause','Body 1 · the causes',BODY_JOB,['One main cause is '+b('idea')+'.','This happens because '+b('explain it')+'.','For example, '+b('example')+'.','This is why '+b('link to the problem')+'.'],1],
  [B,'cause','Body 2 · the solutions',BODY_JOB+' Match each solution to a cause.',['To deal with this, '+b('who')+' should '+b('action')+'.','This would help because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the cause')+'.'],1],
  [G,'flag','Conclusion','Say the problem and your best solution again in new words.',['In conclusion, '+b('the problem')+' can be reduced if '+b('your main solution')+'.']]]},
 twopart:{title:'The shape of a two-part question essay',intro:'You are asked two different questions. Answer each one fully, in its own paragraph, in the order they were asked.',panels:[
  [T,'funnel','Introduction','Say the topic in your own words, then say what you will answer.',['Many people '+b('the topic, in your own words')+'.','This essay will explain '+b('the answer to question 1')+' and '+b('the answer to question 2')+'.']],
  [C,'q','Body 1 · question 1',BODY_JOB+' This paragraph answers the first question only.',['The first reason is '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to question 1')+'.'],1],
  [B,'q','Body 2 · question 2',BODY_JOB+' This paragraph answers the second question only.',['As for the second question, '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to question 2')+'.'],1],
  [G,'flag','Conclusion','Both answers in short, in new words.',['In conclusion, '+b('answer 1')+', and '+b('answer 2')+'.']]]},
 line:{task1:1,title:'The shape of a line graph answer',icon:'trend',panels:[
  [T,'funnel','Introduction','One sentence: say what the graph shows, in your own words.',['The line graph shows '+b('what is measured')+' in '+b('where or who')+' between '+b('year')+' and '+b('year')+'.']],
  [P,'eye','Overview','The big picture: the two or three main things you notice. No numbers.',['Overall, '+b('the biggest trend')+', while '+b('the second trend')+'.','In contrast, '+b('the line that hardly changed')+'.']],
  [C,'trend','Body 1','The first line, with figures: where it starts, how it changes, where it ends.',['In '+b('year')+', '+b('line 1')+' was '+b('figure')+'.','Over the next years it '+b('rose / fell')+' to '+b('figure')+'.']],
  [B,'trend','Body 2','The other lines, compared with the first. Say when lines cross.',['By contrast, '+b('line 2')+' '+b('rose / fell')+' from '+b('figure')+' to '+b('figure')+'.','It overtook '+b('line 1')+' in '+b('year')+'.']]]},
 bar:{task1:1,title:'The shape of a bar chart answer',panels:[
  [T,'funnel','Introduction','One sentence: say what the chart shows, in your own words.',['The bar chart compares '+b('what is measured')+' in '+b('the groups')+' in '+b('year(s)')+'.']],
  [P,'eye','Overview','The big picture: which are highest, what changed overall. No numbers.',['Overall, '+b('the main change')+'.',''+b('The highest groups')+' had by far the highest figures.']],
  [C,'bars','Body 1','The biggest bars first, with figures, and how they compare.',['In '+b('year')+', '+b('group 1')+' led with '+b('figure')+', followed by '+b('group 2')+' at '+b('figure')+'.']],
  [B,'bars','Body 2','The smaller groups, ending with the biggest change.',['The other groups started from a lower base: '+b('group')+' went from '+b('figure')+' to '+b('figure')+'.','The most striking change was in '+b('group')+'.']]]},
 pie:{task1:1,title:'The shape of a pie chart answer',panels:[
  [T,'funnel','Introduction','One sentence: say what the charts show, and in which years.',['The pie charts show '+b('what is shared out')+' in '+b('where')+' in '+b('year')+' and '+b('year')+'.']],
  [P,'eye','Overview','The big picture: what was biggest, what is biggest now. No numbers.',['Overall, '+b('the biggest slice then')+' was replaced by '+b('the biggest slice now')+'.']],
  [C,'pie','Body 1 · the first chart','The first year: the biggest slice, then the smaller ones.',['In '+b('year')+', '+b('slice 1')+' made up '+b('figure')+'.','The others were '+b('figure')+', '+b('figure')+' and '+b('figure')+' respectively.']],
  [B,'pie','Body 2 · the second chart','The second year: what changed, and by how much.',['By '+b('year')+', '+b('slice 1')+' had '+b('fallen / grown')+' to '+b('figure')+'.','In contrast, '+b('slice 2')+' '+b('grew')+' to '+b('figure')+'.']]]},
 table:{task1:1,title:'The shape of a table answer',panels:[
  [T,'funnel','Introduction','One sentence: say what the table shows, in your own words.',['The table shows '+b('what is counted')+' at '+b('the places or groups')+' in '+b('years')+'.']],
  [P,'eye','Overview','The big picture: who is biggest, who grew, who fell. No numbers.',['Overall, '+b('the first main change')+', while '+b('the second')+'.']],
  [C,'grid','Body 1','The old leader and the new leader, with figures.',['In '+b('year')+', '+b('place 1')+' had '+b('figure')+', well ahead of '+b('place 2')+' with '+b('figure')+'.','By '+b('year')+', '+b('what changed')+'.']],
  [B,'grid','Body 2','The fastest grower, and the one that barely moved.',['The most dramatic change took place at '+b('place')+', from '+b('figure')+' to '+b('figure')+'.','By contrast, '+b('place')+' hardly changed.']]]},
 two:{task1:1,title:'The shape of a two-chart answer',panels:[
  [T,'funnel','Introduction','One sentence that names both charts and what each shows.',['The '+b('first chart')+' shows '+b('what')+', while the '+b('second chart')+' shows '+b('what')+'.']],
  [P,'eye','Overview','Link the two charts: one main point from each, joined together. No numbers.',['Overall, '+b('main point from chart 1')+'. Even so, '+b('main point from chart 2')+'.']],
  [C,'bars','Body 1 · the first chart','Describe the first chart: the trend with key figures.',['In '+b('year')+', '+b('item')+' was '+b('figure')+'.','It then '+b('grew / fell')+' to '+b('figure')+' by '+b('year')+'.']],
  [B,'pie','Body 2 · the second chart','Describe the second chart, and say how it fits with the first.',['Despite this, '+b('item')+' made up only '+b('figure')+' of the total.','The largest share was '+b('item')+' at '+b('figure')+'.']]]},
 process:{task1:1,title:'The shape of a process answer',panels:[
  [T,'funnel','Introduction','One sentence: say what the diagram shows, from start to finish.',['The diagram shows the stages in '+b('making or doing something')+', from '+b('start')+' to '+b('finish')+'.']],
  [P,'eye','Overview','How many stages, where it starts, where it ends, anything special.',['Overall, there are '+b('number')+' stages. The process begins with '+b('first stage')+' and ends with '+b('last stage')+'.']],
  [C,'steps','Body 1 · the first half','The first stages in order, using passive verbs and order words.',['First, '+b('the material or product')+' '+b('is / are + a passive verb')+'.','Then, '+b('the material or product')+' '+b('is / are + a passive verb')+'.']],
  [B,'steps','Body 2 · the second half','The later stages in order, and any waste or by-product.',['Next, '+b('the material or product')+' '+b('is / are + a passive verb')+'.','Finally, '+b('the material or product')+' '+b('is / are + a passive verb')+'.']]]},
 map:{task1:1,title:'The shape of a map answer',panels:[
  [T,'funnel','Introduction','One sentence: say which place the maps show and the two times.',['The two maps show how '+b('the place')+' has changed since '+b('year')+'.']],
  [P,'eye','Overview','What kind of change overall, and where most of it happened. No details.',['Overall, '+b('the place')+' has developed from '+b('what it was')+' into '+b('what it is now')+'.','Most changes took place '+b('where')+'.']],
  [C,'map','Body 1 · the first group of changes','Say what the area was before, then what replaced it. Use place words.',['In '+b('year')+', the land '+b('where')+' was '+b('what')+'.','It has since been replaced by '+b('what')+'.']],
  [B,'map','Body 2 · the other changes','The next group (for example roads and transport), with place words.',['The most significant change to '+b('topic')+' is '+b('what')+'.','A new '+b('thing')+' has been built '+b('where')+'.']]]}
};
var css='.sbcard h3{margin-top:0}.sbintro{margin:0 0 12px}.sbrow{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}'+
'.sbp{background:#fffdf7;border:1px solid var(--line,#e3d9c4);border-top:6px solid var(--c);border-radius:12px;padding:10px 12px 12px;position:relative}'+
'.sbp .n{position:absolute;top:-14px;left:10px;width:24px;height:24px;border-radius:50%;background:var(--c);color:#fff;font-weight:700;font-size:.85rem;display:flex;align-items:center;justify-content:center}'+
'.sbp .ic{width:58px;height:58px;margin:2px auto 4px;display:block}.sbp .ic svg{width:100%;height:100%;display:block}'+
'.sbp h4{font-size:1rem;text-align:center;margin:0 0 4px;line-height:1.25}'+
'.sbp .job{font-size:.9rem;color:var(--soft,#4d5a70);text-align:center;margin:0 0 8px;line-height:1.4}'+
'.sbp ol.fr{list-style:none;margin:0;padding:0}.sbp ol.fr li{font-family:Georgia,"Times New Roman",serif;font-size:.95rem;line-height:1.5;margin:0 0 6px;padding:5px 8px;background:#fff;border:1px dashed #c9bb98;border-radius:8px}'+
'.sbp ol.fr li i{display:block;font:700 .66rem "DM Sans",sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--c);font-style:normal}'+
'.sbp .blank{display:inline;-webkit-box-decoration-break:clone;box-decoration-break:clone;border-bottom:2px solid var(--c);color:var(--soft,#4d5a70);font-family:"DM Sans",sans-serif;font-size:.82rem;line-height:1.2;padding:0 3px;background:rgba(0,0,0,.025)}'+
'.sbcard.cover .sbp ol.fr,.sbcard.cover .sbp .job{visibility:hidden}.sbcard.cover .sbp .job{height:0;margin:0}.sbcard.cover .sbp ol.fr{height:0;overflow:hidden}'+
'.sbq{margin:12px 0 0;background:#fff8e6;border:1px solid #f0d98a;border-radius:10px;padding:10px 14px}'+
'.sbtools{display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap}'+
'@media (max-width:860px){.sbrow{grid-template-columns:1fr 1fr}}@media (max-width:520px){.sbrow{grid-template-columns:1fr}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function esc(s){return s}
function rowHtml(panels){
  var html='<div class="sbrow">';
  panels.forEach(function(p,i){
    var c=p[0];
    html+='<div class="sbp" style="--c:'+c+'"><span class="n">'+(i+1)+'</span><span class="ic">'+ICON[p[1]](c)+'</span><h4>'+p[2]+'</h4><p class="job">'+p[3]+'</p><ol class="fr">'+
      p[4].map(function(f,j){return '<li>'+(p[5]?'<i>'+STACK[j]+'</i>':'')+f+'</li>'}).join('')+'</ol></div>'});
  return html+'</div>'}
function build(key){
  var d=DATA[key];if(!d)return null;
  return '<h3>'+d.title+' · four boxes, in order</h3>'+
   '<p class="sbintro">'+(d.intro||'Read the four boxes from left to right. Each box is one part of the answer: what it is for, and how its sentences can start. There is no conclusion in Task 1: when the details are finished, you stop.')+'</p>'+rowHtml(d.panels)+
   '<div class="sbtools"><button class="btn" data-sbcover="1">Cover the boxes and test yourself</button><span class="hint">Click again to show them.</span></div>'+
   '<div class="sbq"><b>Try it:</b> Cover the boxes. Can you say, from memory, what each of the four parts is for? Then look at the plan and the essay below and find the four parts.</div>'}
window.IELTS_SB={rowHtml:rowHtml,b:b,COLORS:{T:T,C:C,B:B,G:G,P:P,INK:INK}};
[].forEach.call(document.querySelectorAll('.panel'),function(panel){
  var key=panel.id.replace(/^p-/,''),h=build(key);if(!h)return;
  var cards=panel.querySelectorAll('.card'),target=null;
  [].forEach.call(cards,function(c){var h3=c.querySelector('h3');if(!target&&h3&&/^Step 1/.test(h3.textContent))target=c});
  if(!target)return;
  var card=document.createElement('div');card.className='card sbcard';card.innerHTML=h;
  if(DATA[key].task1){card.querySelector('h3').textContent=DATA[key].title+' · four boxes, in order'}
  target.parentNode.insertBefore(card,target)});
document.addEventListener('click',function(e){var t=e.target.closest('button');if(!t||!t.hasAttribute('data-sbcover'))return;
  var card=t.closest('.sbcard');card.classList.toggle('cover');t.textContent=card.classList.contains('cover')?'Show the boxes again':'Cover the boxes and test yourself'});
})();
