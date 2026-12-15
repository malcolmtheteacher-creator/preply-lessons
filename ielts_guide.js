/* "Task 1 / Task 2 on one page": the whole answer as a storyboard, plus time, marking and reminders.
   Put <div class="ielts-guide" data-task="1|2|both"></div> on a page and load ielts_storyboard.js, then this file. */
(function(){
var SB=window.IELTS_SB;if(!SB)return;
var b=SB.b,K=SB.COLORS,T=K.T,C=K.C,B=K.B,G=K.G,P=K.P;
var GUIDES={
 '2':{
  name:'Writing Task 2',tag:'The essay',colour:'#d9502f',
  plain:'You write an essay that answers one question. You give your own ideas, with reasons and examples. The examiner marks how well you answer and how well you write, not whether your opinion is the "right" one.',
  facts:[['40','minutes, about'],['250','words, at least'],['2×','as much weight as Task 1'],['4','marking criteria, equal']],
  kinds:['Opinion: do you agree or disagree?','Discussion: both views','Advantages and disadvantages','Problem and solution','Two-part question'],
  kindsNote:'Questions can combine types, and another common one asks "Is this a positive or negative development?". Do exactly what the question words ask. Some questions ask you to discuss both views and give your own opinion: then you must give it.',
  kindsLabel:'The five kinds of question',
  boxes:[
   [T,'funnel','Introduction','Usually two sentences. Say the topic in your own words, then give your answer. The second sentence changes with the kind of question.',['Some people believe that '+b('the topic, in your own words')+'.','I '+b('agree / disagree / partly agree')+' because '+b('my main reason')+'.']],
   [C,'stack','Body 1','One idea, built in four sentences. If you are short of words, add detail to the explanation or the example.',['The first idea is that '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
   [B,'stack','Body 2','Your second idea, built the same way.',['The second idea is that '+b('idea')+'.','This is because '+b('explain it')+'.','For example, '+b('example')+'.','So '+b('link back to the question')+'.'],1],
   [G,'flag','Conclusion','Sum up your answer and your main reasons in fresh words. Add no new ideas.',['In conclusion, '+b('my answer and main reasons, in fresh words')+'.']]],
  shapeNote:'Four paragraphs is a clear, safe shape. It is a good habit, not an official rule. Use the starters as shapes to adapt, not as phrases to learn by heart.',
  time:[[5,'Plan','#2f8f83'],[30,'Write','#d9502f'],[5,'Check','#2b5d8f']],
  timeNote:'The paper suggests about 40 minutes for this task (the whole Writing test is 60). This is one sensible way to split them.',
  marks:[['Task Response','Answer every part of the question, with relevant ideas and a clear position throughout. Explain and support your ideas.'],['Coherence and Cohesion','Clear paragraphs in a logical order. Link ideas naturally, with simple linkers and reference words (this, they), not a list of fancy ones.'],['Lexical Resource','A good range of words, used precisely, with few spelling and word-formation errors.'],['Grammatical Range and Accuracy','A variety of sentence types, including complex ones, with good punctuation and mostly error-free sentences.']],
  tips:['Write full, connected paragraphs. Notes and bullet points may be penalised.','Write at least 250 words: under 250 is penalised. There is no upper limit, but keep time to check your work.','Stay on the topic of the question. Off-topic essays lose marks, and a memorised answer can be marked as zero.','A formal, neutral style is the safe choice, and slang looks out of place. The word "I" is fine for your own opinion.'],
  link:['ielts_task2_band8_models.html','See a Band 8 essay for each kind of question'],
  tintbg:'#fdf1ec'},
 '1':{
  name:'Writing Task 1 (Academic)',tag:'The report',colour:'#2b5d8f',
  plain:'You describe information from a graph, chart, table, process or map. You report what you can see and compare it. You do not give opinions, and you do not explain reasons that are not in the data.',
  facts:[['20','minutes, about'],['150','words, at least'],['⅓','of your Writing score'],['4','marking criteria, equal']],
  kinds:['Line graph','Bar chart','Pie chart','Table','Two charts together','Mixed: a table and a chart','Process (how something works)','Map'],
  kindsNote:'Some visuals show change over time and some show one moment. The tense you use follows from that.',
  kindsLabel:'What you might be given',
  boxes:[
   [T,'funnel','Introduction','Usually one sentence. Say what the visual shows, in your own words, not in the words of the question.',['The '+b('line graph / chart / table')+' shows '+b('what')+' in '+b('where or who')+' between '+b('year')+' and '+b('year')+'.']],
   [K.P,'eye','Overview','The big picture: the main trends, differences or stages. A clear overview is needed for Band 7. Put it after the introduction, and keep the detailed figures for the body paragraphs.',['Overall, '+b('the main feature')+', while '+b('the second main feature')+'.']],
   [C,'bars','Body 1','Group the information in a sensible way. Give the key figures and compare them. Do not list every number.',['In '+b('year')+', '+b('item')+' was '+b('figure')+'.','It then '+b('rose / fell')+' to '+b('figure')+'.']],
   [B,'bars','Body 2','The rest of the information, compared with the first group.',['By contrast, '+b('item')+' '+b('rose / fell')+' from '+b('figure')+' to '+b('figure')+'.']]],
  shapeNote:'This shape is a clear habit, not an official rule. You do not need a separate conclusion: the overview already gives the big picture. For a process or a map, describe the stages, or the changes by place, instead of rises and falls. The General Training test has a letter for Task 1 instead.',
  time:[[3,'Plan','#2f8f83'],[14,'Write','#d9502f'],[3,'Check','#2b5d8f']],
  timeNote:'The paper suggests about 20 minutes for this task. This is one sensible way to split them.',
  marks:[['Task Achievement','Pick out the key features and give enough detail. Include a clear overview. Report figures, trends and comparisons accurately.'],['Coherence and Cohesion','Clear paragraphs in a logical order. Link ideas naturally, with simple linkers and reference words (this, they).'],['Lexical Resource','A good range of words for change and comparison, used precisely, with few spelling and word-formation errors.'],['Grammatical Range and Accuracy','A variety of sentence types, with good punctuation and mostly error-free sentences.']],
  tips:['Choose the key features. You do not have to use every number.','Compare and contrast. Do not just list figures one after another.','Match the tense to the time shown: past years take past tenses, future years take future forms, and a chart with no dates takes the present. Processes often use the passive.','Report only what is in the data: no opinions and no guessed reasons. Use your own words, not the words of the question. Write full sentences, not notes, and at least 150 words.'],
  link:['ielts_task1_band8_models.html','See a Band 8 answer for each kind of chart'],
  tintbg:'#edf3fa'}
};
var css='.ig{font-family:"DM Sans","Segoe UI",system-ui,sans-serif;color:#22304a;line-height:1.5;text-align:left}.ig *{box-sizing:border-box}'+
'.ig-tabs{display:flex;gap:8px;margin:0 0 12px;flex-wrap:wrap}.ig-tabs button{font:inherit;font-weight:700;font-size:.95rem;border:2px solid #22304a;background:#fff;color:#22304a;border-radius:999px;padding:7px 18px;cursor:pointer}.ig-tabs button.on{background:#22304a;color:#fff}'+
'.ig-g{background:#fff;border:1px solid #e3d9c4;border-top:7px solid var(--gc);border-radius:14px;padding:18px 20px 16px}'+
'.ig-g h3{font-family:"Abril Fatface",Georgia,serif;font-weight:400;font-size:1.6rem;line-height:1.15;margin:0 0 4px}.ig-g h4.ig-h{font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;color:var(--gc);margin:18px 0 8px}'+
'.ig-plain{margin:0 0 12px;color:#4d5a70;max-width:820px}'+
'.ig-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 4px}.ig-facts div{background:var(--gt);border-radius:10px;padding:8px 10px;text-align:center}.ig-facts b{display:block;font-family:"Abril Fatface",Georgia,serif;font-weight:400;font-size:1.7rem;line-height:1.1;color:var(--gc)}.ig-facts span{font-size:.85rem;color:#4d5a70}'+
'.ig-kinds{display:flex;flex-wrap:wrap;gap:6px}.ig-kinds span{background:#f3eee2;border:1px solid #e3d9c4;border-radius:999px;padding:3px 12px;font-size:.9rem}'+
'.ig-note{font-size:.88rem;color:#4d5a70;margin:8px 0 0}'+
'.ig-time{display:flex;height:34px;border-radius:8px;overflow:hidden;border:1px solid #22304a}.ig-time div{display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:.9rem}'+
'.ig-marks{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.ig-marks div{background:#fffdf7;border:1px solid #e3d9c4;border-top:4px solid var(--gc);border-radius:10px;padding:8px 10px;font-size:.9rem}.ig-marks b{display:block;font-size:.95rem}.ig-marks i{display:block;font-style:normal;font-weight:700;font-size:.75rem;letter-spacing:.08em;color:var(--gc)}'+
'.ig-tips{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:8px 18px}.ig-tips li{padding-left:24px;position:relative;font-size:.95rem}.ig-tips li:before{content:"✓";position:absolute;left:0;top:0;font-weight:700;color:var(--gc)}'+
'.ig-link{display:inline-block;margin-top:14px;font-weight:700;color:var(--gc);text-decoration:none}.ig-link:hover{text-decoration:underline}'+
'.ig .btn{font:inherit;font-weight:700;font-size:.9rem;border:2px solid #22304a;background:#fff;color:#22304a;border-radius:10px;padding:6px 12px;cursor:pointer}'+
'@media (max-width:760px){.ig-facts,.ig-marks{grid-template-columns:1fr 1fr}.ig-tips{grid-template-columns:1fr}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function render(k){var g=GUIDES[k];
  var h='<div class="ig-g" style="--gc:'+g.colour+';--gt:'+g.tintbg+'" id="guide-task'+k+'"><h3>'+g.name+' on one page</h3><p class="ig-plain">'+g.plain+'</p>'+
  '<div class="ig-facts">'+g.facts.map(function(f){return '<div><b>'+f[0]+'</b><span>'+f[1]+'</span></div>'}).join('')+'</div>'+
  '<h4 class="ig-h">'+g.kindsLabel+'</h4><div class="ig-kinds">'+g.kinds.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><p class="ig-note">'+g.kindsNote+'</p>'+
  '<h4 class="ig-h">The answer in four boxes, in order</h4><div class="sbcard">'+SB.rowHtml(g.boxes)+'<p class="ig-note">'+g.shapeNote+'</p><div class="sbtools"><button class="btn" data-sbcover="1">Cover the boxes and test yourself</button><span class="hint" style="font-size:.88rem;color:#4d5a70">Click again to show them.</span></div></div>'+
  '<h4 class="ig-h">Your time</h4><div class="ig-time">'+g.time.map(function(t){return '<div style="flex:'+t[0]+';background:'+t[2]+'">'+t[1]+' · '+t[0]+' min</div>'}).join('')+'</div><p class="ig-note">'+g.timeNote+'</p>'+
  '<h4 class="ig-h">What the examiner marks: four criteria, a quarter each</h4><div class="ig-marks">'+g.marks.map(function(m){return '<div><i>25%</i><b>'+m[0]+'</b>'+m[1]+'</div>'}).join('')+'</div>'+
  '<h4 class="ig-h">Remember</h4><ul class="ig-tips">'+g.tips.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'+
  '<a class="ig-link" href="'+g.link[0]+'">'+g.link[1]+' &rarr;</a></div>';
  return h}
[].forEach.call(document.querySelectorAll('.ielts-guide'),function(el){
  var t=el.getAttribute('data-task')||'both';el.classList.add('ig');
  if(t==='both'){
    el.innerHTML='<div class="ig-tabs"><button data-igtab="1">Task 1: describing a chart</button><button data-igtab="2">Task 2: writing the essay</button></div><div data-igbody></div>';
    var body=el.querySelector('[data-igbody]');
    function show(k){body.innerHTML=render(k);[].forEach.call(el.querySelectorAll('[data-igtab]'),function(x){x.classList.toggle('on',x.getAttribute('data-igtab')===k)})}
    el.addEventListener('click',function(e){var x=e.target.closest('[data-igtab]');if(x)show(x.getAttribute('data-igtab'))});
    show(/task2/.test(location.hash)?'2':'1')
  }else el.innerHTML=render(t)});
})();
