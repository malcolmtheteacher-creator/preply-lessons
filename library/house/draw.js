/* The Reading House, drawn. Every picture on the new front page, in the room and on the book covers. */
(function(){
var K='#5e574c',INK='#2a2824',NAVY='#3d5a80',OCH='#9a6b2f',GRN='#6f8f5f',RED='#b4472f',PAPER='#fbf8f1',CREAM='#f3e6c4',SAGE='#e4ecdd',SKY='#dfe7ee',BLUSH='#f3e0d8',WOOD='#c4a06c',WOOD2='#a67c48',DARK='#6b4c2a';
function st(s,w){return ' stroke="'+(s||K)+'" stroke-width="'+(w||1.2)+'" stroke-linejoin="round" stroke-linecap="round"'}
function R(x,y,w,h,f,rx,s){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(rx?' rx="'+rx+'"':'')+(s===0?'':st(s))+'/>'}
function C(x,y,r,f,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(s===0?'':st(s))+'/>'}
function E(x,y,a,b,f,s){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(s===0?'':st(s))+'/>'}
function P(d,f,s,w){return '<path d="'+d+'" fill="'+f+'"'+(s===0?'':st(s,w))+'/>'}
function L(d,s,w){return '<path d="'+d+'" fill="none"'+st(s||K,w||1.6)+'/>'}
function T(x,y,t,size,f,extra){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Georgia,serif" font-size="'+size+'" fill="'+(f||INK)+'" '+(extra||'')+'>'+t+'</text>'}
function G(x,y,s,h){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+h+'</g>'}
function rng(seed){var a=seed||1;return function(){a=(a*16807)%2147483647;return a/2147483647}}
var SP=[NAVY,RED,GRN,OCH,CREAM,'#7d8fa3','#c98b6f','#a9b99a','#d9bd85','#4f5a52'];
/* a row of upright books, some leaning, now and then a small gap */
function row(x,base,w,h,rnd){var o='',e=x+w,cx=x+1;while(cx<e-4){var bw=4+rnd()*5,bh=h*(.68+rnd()*.28);if(cx+bw>e)break;var f=SP[Math.floor(rnd()*SP.length)];
 if(rnd()<.05&&cx+bw+8<e){o+='<rect x="'+cx+'" y="'+(base-bh)+'" width="'+bw+'" height="'+bh+'" fill="'+f+'" stroke="'+K+'" stroke-width=".6" transform="rotate(12 '+cx+' '+base+')"/>';cx+=bw+h*.2;continue}
 o+='<rect x="'+cx.toFixed(1)+'" y="'+(base-bh).toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" fill="'+f+'" stroke="'+K+'" stroke-width=".6"/>';cx+=bw+.4}return o}
function shelf(x,y,w,h,n,seed){var rnd=rng(seed),o=R(x,y,w,h,WOOD,2),sh=(h-6)/n;for(var i=0;i<n;i++){var t=y+4+i*sh;o+='<rect x="'+(x+4)+'" y="'+t+'" width="'+(w-8)+'" height="'+(sh-4)+'" fill="'+DARK+'" fill-opacity=".38"/>'+row(x+5,t+sh-4,w-10,sh-5,rnd)}return o}
function lamp(x,y){return L('M'+x+' '+y+'V'+(y-78),K,2.4)+P('M'+(x-16)+' '+(y-74)+'L'+(x-9)+' '+(y-98)+'H'+(x+9)+'L'+(x+16)+' '+(y-74)+'Z',CREAM)+R(x-9,y-3,18,3,OCH)}
function frame(x,y,w,h,f,inner){return R(x-4,y-4,w+8,h+8,WOOD2)+R(x,y,w,h,f)+(inner||'')}
function plant(x,y){return P('M'+x+' '+(y-14)+'q-16 -10 -18 -28q16 4 18 26q2 -28 14 -34q6 20 -12 36',GRN)+P('M'+x+' '+(y-14)+'q-2 -26 -4 -38q10 12 6 38',GRN)+P('M'+(x-9)+' '+(y-15)+'h20l-3 15h-14Z',RED)}
function base(wall,pat){var o=R(0,0,360,200,wall,0,0),i,j;for(i=0;i<12;i++)for(j=0;j<5;j++)o+=pat(15+i*30+(j%2?15:0),16+j*32);
 return o+R(0,170,360,7,PAPER)+R(0,177,360,23,'#d8bd8f',0,0)+L('M0 177H360M60 177L48 200M130 177L124 200M200 177V200M270 177L276 200M330 177L342 200','#b99a68',.9)}
var dot=function(c){return function(x,y){return C(x,y,1.6,c,0)}},leaf=function(c){return function(x,y){return P('M'+x+' '+(y-4)+'q5 4 0 9q-5 -5 0 -9',c,0)}},bar=function(c){return function(x,y){return R(x,0,2,170,c,0,0)}};

var ROOMS={
'300':function(){return base(CREAM,dot('#d9bd85'))+shelf(12,42,66,130,4,31)
 +frame(102,26,104,58,'#4f5a52',T(154,50,'Who decides?',14,PAPER)+L('M116 66q10 -8 20 0t20 0t20 0t16 0',CREAM,1.6))
 +R(100,136,110,8,WOOD)+R(106,144,6,33,WOOD2)+R(198,144,6,33,WOOD2)
 +[0,1,2,3].map(function(i){return E(124,133-i*5,11,4,'#d9bd85')}).join('')+[0,1].map(function(i){return E(148,133-i*5,11,4,'#d9bd85')}).join('')+P('M170 136v-13h26v13Z',PAPER)+L('M174 128h18M174 132h12',K,1)
 +L('M262 176V70M232 78H292',OCH,3.4)+C(262,68,5,OCH)+L('M236 78l-12 34M236 78l12 34M288 78l-12 34M288 78l12 34',K,1)+P('M220 112h32q-4 14 -16 14t-16 -14',OCH)+P('M272 112h32q-4 14 -16 14t-16 -14',OCH)+R(248,172,28,6,OCH)
 +R(312,130,40,47,NAVY,2)+R(322,136,20,4,INK)+P('M324 137l2 -22h14l-1 22Z',PAPER)+L('M328 124l4 4l7 -8',RED,1.8)},
'400':function(){return base(BLUSH,leaf('#dcb6a6'))+shelf(284,34,64,138,4,77)
 +P('M22 26h70q6 0 6 6v26q0 6 -6 6h-44l-12 13v-13h-14q-6 0 -6 -6v-26q0 -6 6 -6Z',PAPER)+T(57,52,'Hello',19,NAVY)
 +P('M118 40h58q6 0 6 6v24q0 6 -6 6h-8v13l-13 -13h-37q-6 0 -6 -6v-24q0 -6 6 -6Z',SAGE)+T(147,65,'¡Hola!',18,'#4a6b3c')
 +P('M206 18h54q6 0 6 6v24q0 6 -6 6h-34l-11 12v-12h-9q-6 0 -6 -6v-24q0 -6 6 -6Z',SKY)+T(233,43,'你好',19,RED)
 +R(56,132,156,8,WOOD)+R(64,140,7,37,WOOD2)+R(198,140,7,37,WOOD2)
 +P('M92 132l6 -20h56l6 20Z',NAVY)+R(96,102,60,12,INK,4)+P('M106 104v-22h40v22Z',PAPER)+L('M111 88h30M111 93h30M111 98h20',K,1)+[0,1,2,3,4,5].map(function(i){return C(106+i*8,121,2.2,CREAM)+C(103+i*9,127,2.2,CREAM)}).join('')
 +R(172,124,30,8,RED)+R(175,117,26,7,GRN)+plant(246,177)},
'500':function(){return base(SKY,dot('#b7c6d4'))+shelf(292,42,58,130,4,55)
 +frame(108,14,96,82,'#3d5070',[[118,28],[140,22],[190,30],[126,60],[194,76],[150,84],[178,56]].map(function(a){return C(a[0],a[1],1.6,CREAM,0)}).join('')+C(160,48,13,'#d9bd85')+'<ellipse cx="160" cy="48" rx="23" ry="6" fill="none" stroke="'+CREAM+'" stroke-width="2.4" transform="rotate(-18 160 48)"/>')+L('M156 14V96',WOOD2,3)
 +L('M62 116L34 177M62 116L88 177M62 116V170',WOOD2,3.4)+P('M22 126l72 -44l8 13l-72 44Z',OCH)+P('M92 80l10 -6l11 19l-10 6Z',DARK)+P('M22 126l-8 5l8 13l8 -5Z',DARK)
 +R(128,132,142,8,WOOD)+R(136,140,7,37,WOOD2)+R(256,140,7,37,WOOD2)
 +P('M156 132h-16l-2 -4l11 -22v-14h10v14l11 22l-2 4Z',PAPER)+P('M156 132h-15l-1 -4l5 -10h18l5 10l-1 4Z',GRN)+R(182,104,9,28,PAPER,4)+R(182,116,9,16,RED,4)+R(196,104,9,28,PAPER,4)+R(196,110,9,22,NAVY,4)
 +plant(238,132)},
'200':function(){return base('#ecd9c6',leaf('#cda98c'))+shelf(12,42,62,130,4,21)
 +P('M112 128V58a40 44 0 0 1 80 0V128Z',WOOD2)+P('M118 122V60a34 38 0 0 1 68 0V122Z',SKY)+C(152,54,17,CREAM)+C(152,54,8,RED)+P('M118 122V88l17 -10l17 10v34Z','#c98b6f')+P('M186 122V88l-17 -10l-17 10v34Z',GRN)+L('M152 72V122M118 88H186M135 78V60M169 78V60',K,1.6)
 +R(212,120,132,8,WOOD)+R(220,128,7,49,WOOD2)+R(328,128,7,49,WOOD2)
 +P('M228 104h56q-4 15 -14 15h-28q-10 0 -14 -15Z',RED)+L('M256 104V54',K,2.4)+P('M259 58q26 8 20 40h-20Z',CREAM)+P('M253 62q-18 12 -16 36h16Z',CREAM)+L('M240 117l-5 7M252 118l-4 7M264 118l-3 7',K,1.4)+P('M256 54l12 4l-12 4Z',NAVY)
 +[0,1,2].map(function(i){var x=302+i*13,h=[24,34,18][i];return R(x,120-h,7,h,PAPER)+P('M'+(x+3.5)+' '+(120-h-13)+'q6 8 0 12q-6 -4 0 -12','#d99b45')}).join('')
 +R(100,150,96,27,'#d8c7a4',2)+T(148,168,'temples &amp; tales',12,INK)},
'800':function(){return base(SAGE,dot('#a9b99a'))+shelf(8,14,110,160,5,81)+shelf(124,14,90,160,5,93)
 +['98 177L118 14','122 177L142 14'].map(function(d){return L('M'+d,K,5.4)+L('M'+d,CREAM,3.4)}).join('')+[158,134,110,86,62,38].map(function(y){var x=98+(177-y)*.1227;return L('M'+x+' '+y+'h24',K,4.8)+L('M'+(x+1)+' '+y+'h22',CREAM,2.8)}).join('')
 +C(252,122,25,SKY)+P('M240 104q12 -8 20 2q-2 10 -10 8q-2 12 -12 8q-8 -8 2 -18',GRN)+P('M258 122q12 -4 16 4q-4 14 -12 16q-6 -8 -4 -20',GRN)+L('M236 98A31 31 0 1 0 279 138',OCH,3)+L('M252 151V168',OCH,3.4)+P('M236 177q16 -18 32 0Z',OCH)
 +P('M322 42q-4 -26 20 -26q-3 12 -14 26Z',RED)+P('M298 122V66q2 -24 23 -26q21 2 23 26v56q-23 12 -46 0Z','#a7adb0')+P('M298 78h46v9h-46Z',INK)+L('M321 40V124',K,2.4)+[0,1,2].map(function(i){return C(309,98+i*7,1.6,INK,0)+C(333,98+i*7,1.6,INK,0)}).join('')+P('M288 177l6 -47h50l6 47Z',WOOD)+T(319,158,'1066',14,INK)},
'600':function(){return base('#e6dccb',bar('#d9ccb4'))+shelf(290,42,60,130,4,61)
 +R(16,104,82,73,PAPER,3)+R(24,122,66,42,'#4f5a52',3)+R(32,130,50,26,'#d99b45',2)+[0,1,2,3].map(function(i){return C(28+i*19,113,4,RED)}).join('')+P('M36 104v-22h42v22Z',RED)+R(32,78,50,5,RED,2)+C(57,75,3.4,INK)+L('M50 66q-6 -8 0 -14t0 -14M64 66q-6 -8 0 -14t0 -14','#a59b89',2)
 +R(122,20,146,48,'#d8c7a4',2)+L('M140 28v24',WOOD2,5)+R(131,26,19,9,'#7d8488')+L('M172 28v14',RED,6)+L('M172 42v16','#7d8488',3)+P('M196 30l40 0l0 12l-40 4Z','#a7adb0')+R(234,28,18,18,OCH,3)
 +C(158,146,29,'none',INK)+C(236,146,29,'none',INK)+C(158,146,25,'none',K)+C(236,146,25,'none',K)+L('M158 146L180 108H222L194 146ZM194 146L176 102M222 108L236 146M222 108L218 96h12M168 102h16',NAVY,3.4)+C(194,146,6,OCH)},
'100':function(){return base('#eadfe3',leaf('#cdb7c0'))+shelf(10,30,74,142,4,11)+shelf(276,30,74,142,4,17)
 +frame(112,20,54,64,CREAM,P('M130 80v-12q-12 -6 -10 -22q4 -18 22 -17q17 2 17 18q5 7 3 9l-4 2q0 12 -8 11h-3v11Z',NAVY)+P('M134 48q0 -10 9 -9q9 1 7 8q-1 5 -6 6v3',"none",CREAM,2.2)+C(144,62,1.6,CREAM,0))
 +lamp(258,177)
 +P('M146 128q0 -30 34 -30t34 30v34h-68Z',NAVY)+P('M134 132q0 -9 10 -9t10 9v20h52v-20q0 -9 10 -9t10 9v37h-92Z','#587396')+R(142,169,6,8,DARK)+R(212,169,6,8,DARK)+R(156,146,48,8,CREAM,3)
 +P('M168 144l12 -5l12 5v-12l-12 -4l-12 4Z',RED)
 +P('M108 177q-9 -24 4 -32l1 -10l5 5h6l5 -5l1 12q-2 5 -5 6q8 12 4 24Z','#4f5a52')+L('M129 175q14 0 11 -13','#4f5a52',4)},
'000':function(){return base(SAGE,bar('#d3dec9'))
 +P('M130 177V62a50 46 0 0 1 100 0V177Z',WOOD2)+P('M138 62a42 38 0 0 1 84 0Z',CREAM)+L('M180 24V62M150 34l30 28l30 -28',K,1.4)+R(138,66,40,111,RED)+R(182,66,40,111,RED)+R(145,74,26,38,'#c4634c')+R(189,74,26,38,'#c4634c')+R(145,120,26,48,'#c4634c')+R(189,120,26,48,'#c4634c')+C(174,122,3,CREAM)+C(186,122,3,CREAM)
 +R(24,40,36,137,WOOD2,2)+P('M20 40l22 -20l22 20Z',WOOD)+C(42,60,13,PAPER)+L('M42 60V51M42 60l6 4',INK,1.8)+R(31,82,22,72,CREAM)+L('M42 82V130',OCH,2)+C(42,134,6,OCH)
 +R(74,128,46,49,WOOD)+P('M78 128v-26h34v26Z',PAPER)+T(95,112,'NEWS',9.5,INK,'font-weight="bold"')+L('M82 117h26M82 122h26',K,1)+R(79,140,36,12,PAPER)+R(79,158,36,12,PAPER)
 +R(246,130,106,8,WOOD)+R(252,138,7,39,WOOD2)+R(338,138,7,39,WOOD2)+R(272,88,48,36,PAPER,3)+R(277,93,38,25,'#4f5a52',2)+L('M282 100h14M282 106h22',SAGE,1.6)+R(286,124,20,6,PAPER)+R(328,112,14,18,NAVY,2)
 +frame(262,28,64,38,SKY,P('M262 66l18 -20l12 12l12 -16l22 24Z',GRN)+C(310,38,4,CREAM))},
'700':function(){return base('#f0d9cf',dot('#d8a896'))+shelf(286,42,64,130,4,71)
 +L('M42 176L70 48L98 176M70 48V170',WOOD2,3.6)+R(28,58,84,62,PAPER)+R(33,63,74,52,SKY,0,0)+P('M33 115V96q18 -16 36 -2t38 -6v27Z',GRN,0)+C(90,78,8,'#d99b45',0)+R(48,82,16,16,RED,0,0)+P('M44 83l12 -10l12 10Z',DARK,0)+R(24,120,92,5,WOOD)
 +R(138,84,108,93,DARK,3)+R(134,122,116,11,PAPER)+L([0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){return 'M'+(143+i*9)+' 122v11'}).join(''),K,1)+[0,1,3,4,5,7,8,10,11].map(function(i){return R(140+i*9,122,5,6,INK,0,0)}).join('')+R(168,94,48,24,PAPER)+L('M173 101h38M173 106h38M173 111h38',K,.8)+C(180,106,2.4,INK)+C(194,102,2.4,INK)+C(205,109,2.4,INK)
 +frame(156,18,30,38,CREAM,P('M171 26q9 0 8 12q-1 8 -8 9q-7 -1 -8 -9q-1 -12 8 -12',GRN))+frame(206,24,34,28,SKY,P('M206 52l12 -16l8 8l6 -8l8 16Z',NAVY))
 +C(266,166,11,PAPER)+P('M266 160l5 4l-2 6h-6l-2 -6Z',INK)}
};

/* the memory pictures: each stands on y=98 in a 100 x 100 square */
var PEGS={
'100':P('M40 98q-4 0 -4 -5V52q0 -8 7 -14V22h14v16q7 6 7 14v41q0 5 -4 5Z',RED)+R(41,10,18,13,GRN,3)+R(36,56,28,28,CREAM)+P('M50 60q9 9 4 18q-6 4 -9 -2q-2 -7 5 -16','#d99b45'),
'110':E(50,76,34,21,GRN)+C(32,52,10,GRN)+C(68,52,10,GRN)+E(50,64,28,16,GRN,0)+C(32,51,5,PAPER)+C(68,51,5,PAPER)+C(33,51,2.4,INK,0)+C(67,51,2.4,INK,0)+L('M32 70q18 11 36 0',INK,2)+E(24,94,13,4,'#5d7b4f')+E(76,94,13,4,'#5d7b4f')+C(42,86,3,'#5d7b4f',0)+C(58,84,3.6,'#5d7b4f',0),
'120':'<g transform="rotate(24 50 60)">'+E(48,34,21,27,PAPER,RED)+L('M36 14V54M44 8V60M52 8V60M60 14V54M29 24H67M27 34H69M29 44H67',K,.9)+'<ellipse cx="48" cy="34" rx="21" ry="27" fill="none" stroke="'+RED+'" stroke-width="4"/>'+R(45,61,6,34,WOOD2,2)+'</g>'+C(76,87,11,'#c9cf7a')+L('M68 80q8 6 4 17M84 80q-8 6 -3 16',PAPER,1.8),
'130':'<g fill="none" stroke="'+NAVY+'" stroke-width="2.6"><ellipse cx="50" cy="54" rx="40" ry="14"/><ellipse cx="50" cy="54" rx="40" ry="14" transform="rotate(60 50 54)"/><ellipse cx="50" cy="54" rx="40" ry="14" transform="rotate(120 50 54)"/></g>'+C(46,51,7,RED)+C(55,56,7,OCH)+C(48,60,6,RED)+C(90,54,4.6,GRN)+C(30,20,4.6,GRN)+C(30,88,4.6,GRN),
'140':L('M50 18q-6 -10 2 -12t4 8l-6 6M30 28L50 18L70 28',K,2)+P('M36 26q14 9 28 0l6 12l-9 4v14l20 40q-31 7 -62 0l20 -40V42l-9 -4Z','#c98b6f')+L('M39 57h22',RED,5)+L('M44 64l-10 31M50 64v34M56 64l10 31','#a56549',1.4),
'150':P('M50 40q-20 -13 -42 -4v54q22 -9 42 4Z',SKY)+P('M50 40q20 -13 42 -4v54q-22 -9 -42 4Z',SKY)+P('M16 48q10 -8 22 0q-2 10 -9 11q0 13 -8 14q-3 -10 -5 -25',GRN)+P('M58 50q12 -9 26 -1q2 10 -8 12q-2 8 -8 5q-8 -4 -10 -16',GRN)+P('M66 76q8 -4 12 2q-4 6 -12 -2',GRN)+L('M50 40V94',K,1.6)+P('M8 90q22 -9 42 4q20 -13 42 -4v7q-22 -8 -42 3q-20 -11 -42 -3Z',RED),
'160':E(50,54,37,43,OCH)+E(50,54,30,36,SKY)+P('M30 82q4 -14 14 -16v-8q-8 -4 -7 -16q2 -14 15 -14q13 1 12 14l5 8l-5 2q1 9 -9 8v7q12 2 15 14q-20 14 -40 1Z',PAPER)+P('M34 36q-4 -14 14 -16q18 0 18 14q-16 -8 -32 2',DARK)+P('M36 25l2 -13l7 7l5 -10l5 10l7 -6l1 13q-14 -7 -27 -1','#d9bd85')+[0,1,2,3].map(function(i){return C(43+i*5,69+(i%3?2:0),1.9,PAPER)}).join(''),
'170':R(40,30,24,11,PAPER,2)+T(52,39,'TAXI',8.5,INK,'font-weight="bold"')+P('M6 84V66q2 -5 12 -6l10 -17h40l12 17q14 1 14 8v16Z','#d9b04a')+P('M25 60l7 -12h15v12ZM51 48h14l9 12h-23Z',SKY)+[0,1,2,3,4,5,6,7,8,9].map(function(i){return R(10+i*8,67,4,4,INK,0,0)}).join('')+C(26,86,11,INK)+C(26,86,4.6,PAPER)+C(74,86,11,INK)+C(74,86,4.6,PAPER),
'180':L('M50 96V52',K,3.4)+E(50,96,18,4,INK)+R(43,26,14,28,'#7d8488',2)+C(50,22,15,'#a7adb0')+L('M37 17h26M36 24h28M44 9v27M56 9v27',K,.9)+R(38,33,24,5,OCH,2)+P('M20 30l3 8l8 0l-6 5l2 8l-7 -5l-7 5l2 -8l-6 -5l8 0Z','#d9b04a')+P('M81 44l3 8l8 0l-6 5l2 8l-7 -5l-7 5l2 -8l-6 -5l8 0Z','#d9b04a'),
'190':P('M16 98q0 -18 14 -20h40q14 2 14 20Z',OCH)+C(50,46,35,'#c69a52')+C(50,46,20,SKY)+'<circle cx="50" cy="46" r="20" fill="none" stroke="'+OCH+'" stroke-width="6"/>'+L('M50 27V65M31 46H69',OCH,2.4)+C(16,46,7,SKY)+C(84,46,7,SKY)+R(40,4,20,9,OCH,3)+[24,37,50,63,76].map(function(x){return C(x,87,2.6,CREAM)}).join('')
};

/* book covers, 160 x 230: ground colour, picture, title lines, writer */
function cover(bg,fg,art,lines,by,size){size=size||17;var y=(lines.length>2?166:174);return R(1,1,158,228,bg,3)+L('M8 1V229','rgba(42,40,36,.35)',1)+art+lines.map(function(t,i){return T(84,y+i*(size+2),t,size,fg)}).join('')+T(84,221,by,11.5,fg)}
var qm=function(x,y,s,f){return T(x,y,'?',s,f)};
var COVERS={
'kahneman-thinking':cover(CREAM,INK,P('M20 128H150',"none")+P('M26 120q2 -22 24 -22t26 20l10 -6q9 2 8 9q-4 6 -14 5H30Z',GRN)+L('M36 112l8 -10l10 0l8 10',K,1.2)+C(90,116,1.3,INK,0)+P('M98 66q10 -18 28 -8q8 -6 14 2q0 9 -10 9l8 12l-10 -4l-8 -4l-16 2l-14 10q0 -10 8 -19',OCH)+P('M133 53q-2 -17 3 -20q5 8 1 21',OCH)+C(136,60,1.4,INK,0)+L('M76 62h12M70 70h14M80 78h8',K,1.4),['Thinking,','Fast and Slow'],'Daniel Kahneman'),
'russell-conquest-happiness':cover(SKY,INK,C(84,78,26,'#d9b04a')+L([0,45,90,135,180,225,270,315].map(function(a){var r=a*Math.PI/180;return 'M'+(84+33*Math.cos(r)).toFixed(1)+' '+(78+33*Math.sin(r)).toFixed(1)+'L'+(84+44*Math.cos(r)).toFixed(1)+' '+(78+44*Math.sin(r)).toFixed(1)}).join(''),'#d9b04a',3)+P('M9 146V112q40 -30 80 -8t70 -8v50Z',GRN)+L('M50 146q20 -20 40 -24t10 -14',CREAM,4),['The Conquest','of Happiness'],'Bertrand Russell'),
'dobelli-thinking-clearly':cover(PAPER,INK,C(56,84,25,SKY,NAVY)+C(114,84,25,SKY,NAVY)+'<g fill="none" stroke="'+NAVY+'" stroke-width="5"><circle cx="56" cy="84" r="25"/><circle cx="114" cy="84" r="25"/><path d="M81 80q4 -6 8 0M31 80l-14 -8M139 80l13 -8"/></g>'+L('M46 76l12 -10M104 76l12 -10',PAPER,3.4),['The Art of','Thinking Clearly'],'Rolf Dobelli'),
'wiseman-paranormality':cover('#4f5a52',PAPER,P('M48 128q2 -88 38 -88t36 88q-9 -8 -18 0q-9 -8 -18 0q-9 -8 -19 0q-9 -8 -19 0',PAPER)+E(76,72,5,8,INK)+E(97,72,5,8,INK)+P('M66 127v10h14v-8M92 129v8h14v-10',RED),['Paranormality'],'Richard Wiseman',18),
'baggini-pig-eaten':cover(BLUSH,INK,E(84,96,42,29,'#dba592')+C(126,86,18,'#dba592')+P('M116 72l2 -13l10 8ZM132 68l9 -8l1 14Z','#c98b6f')+E(139,91,7,9,'#c98b6f')+C(138,89,1.4,INK,0)+C(141,94,1.4,INK,0)+C(126,82,1.8,INK,0)+R(58,118,9,16,'#c98b6f')+R(98,118,9,16,'#c98b6f')+L('M42 92q-12 -2 -8 -11t9 1','#c98b6f',3)+E(84,138,60,5,PAPER)+qm(78,58,34,RED),['The Pig That','Wants to Be Eaten'],'Julian Baggini',16),
'gaarder-sophies-world':cover(SAGE,INK,P('M9 146V124q75 -20 150 0v22Z',GRN)+R(80,88,8,48,WOOD2)+P('M56 90V70a14 14 0 0 1 14 -14h40a14 14 0 0 1 14 14v20Z',RED)+P('M56 90V70a14 14 0 0 1 28 0v20Z','#c4634c')+R(119,46,4,22,OCH)+P('M123 46h15v10h-15Z',OCH)+'<g transform="rotate(-14 50 46)">'+R(30,34,38,26,PAPER)+L('M30 34l19 15l19 -15',K,1.4)+'</g>'+qm(50,30,20,NAVY),["Sophie’s World"],'Jostein Gaarder',18),
'aurelius-meditations':cover(OCH,PAPER,R(58,126,52,12,CREAM)+P('M64 126q2 -20 14 -22v-10q-12 -6 -10 -24q2 -20 20 -20q18 1 16 22l5 10l-6 2q0 12 -13 11v9q12 2 14 22Z',CREAM)+L('M68 62q18 -20 38 -4',GRN,5)+[0,1,2,3].map(function(i){return P('M'+(70+i*10)+' '+(57-(i==1||i==2?7:0))+'q-2 -8 5 -10q3 6 -5 10',GRN)}).join(''),['Meditations'],'Marcus Aurelius',19),
'seneca-letters-stoic':cover('#7d3a2a',PAPER,'<g transform="rotate(-7 84 90)">'+R(34,58,100,66,CREAM)+L('M34 58l50 38l50 -38M34 124l38 -36M134 124l-38 -36',K,1.4)+C(84,96,13,RED)+T(84,102,'S',16,CREAM)+'</g>',['Letters','from a Stoic'],'Seneca'),
'plato-republic':cover(NAVY,PAPER,P('M20 140V84a64 58 0 0 1 128 0v56Z','#d8bd8f')+P('M34 140V90a50 46 0 0 1 100 0v50Z',CREAM)+P('M52 120q-3 -22 4 -26a7 7 0 1 1 10 0q7 6 4 26ZM76 120q-3 -18 3 -23a6 6 0 1 1 9 0q6 5 4 23Z','#6b6256')+P('M112 138q-12 -10 0 -28q12 18 0 28',RED)+P('M112 138q-6 -6 0 -15q6 9 0 15','#d9b04a')+L('M102 139h20',DARK,4),['The Republic'],'Plato',19),
'mill-on-liberty':cover(SAGE,INK,P('M50 134V84a30 34 0 0 1 60 0v50Z',PAPER)+L('M60 132V62M70 132V54M80 132V50M90 132V54',OCH,1.8)+L('M50 134V84a30 34 0 0 1 60 0v50ZM80 50v-10',OCH,3)+P('M100 82h22v50h-22Z',SAGE,OCH,2)+R(44,132,72,7,OCH)+P('M108 44q12 -16 26 -4l10 -2l-8 8q-2 14 -18 12l-16 4q2 -10 6 -18',NAVY)+P('M118 48q8 -18 16 -22q2 14 -6 24',NAVY)+C(133,43,1.4,PAPER,0),['On Liberty'],'John Stuart Mill',20),
'russell-problems-philosophy':cover(CREAM,INK,P('M34 88l22 -20h76l-10 20Z',WOOD)+L('M42 90V132M116 90V132',WOOD2,6)+'<path d="M126 70V112M62 90V112" stroke="'+WOOD2+'" stroke-width="5" stroke-dasharray="4 5" fill="none"/>'+qm(90,58,38,NAVY),['The Problems','of Philosophy'],'Bertrand Russell'),
'sartre-nausea':cover('#4f5a52',PAPER,P('M9 146V100H159V146Z',NAVY)+L('M16 112q10 -7 20 0t20 0t20 0M84 122q10 -7 20 0t20 0t20 0M22 134q10 -7 20 0t20 0',SKY,1.8)+C(116,58,15,CREAM)+P('M9 146v-34q50 -8 84 34Z','#a7946f')+P('M38 120q6 -18 2 -44h10q-2 26 8 46q-10 -6 -20 -2Z',DARK)+P('M22 82q-14 -14 2 -26q2 -18 20 -16q18 -4 20 14q16 10 2 26q-22 10 -44 2Z',GRN)+L('M40 119q-10 2 -16 12M52 120q8 4 12 14M46 120v14',DARK,2.6),['Nausea'],'Jean-Paul Sartre',20),
'nietzsche-beyond-good-evil':cover(PAPER,INK,P('M9 146V92l28 -14l16 68Z',INK)+P('M159 146V92l-28 -14l-16 68Z',CREAM)+L('M37 78Q84 90 131 78',K,1.8)+C(84,42,6,RED)+P('M80 48h8l2 18l4 18h-5l-5 -14l-5 14h-5l4 -18Z',RED)+L('M54 56l60 4',OCH,2.4),['Beyond Good','and Evil'],'Friedrich Nietzsche'),
'mcinerny-being-logical':cover(SKY,INK,[0,1,2].map(function(i){return '<g transform="rotate('+(i*16)+' '+(40+i*26)+' 134)">'+R(34+i*26,78,13,56,PAPER,2)+L('M'+(34+i*26)+' 106h13',K,1)+C(40.5+i*26,92,2.2,RED,0)+C(40.5+i*26,120,2.2,RED,0)+'</g>'}).join('')+L('M16 136H152',K,2)+P('M20 62h52M64 55l10 7l-10 7',"none",NAVY,3),['Being Logical'],'D. Q. McInerny',19),
'sider-riddles':cover('#3d5070',PAPER,[[30,30],[56,18],[120,26],[142,54],[24,74]].map(function(a){return C(a[0],a[1],1.7,CREAM,0)}).join('')+R(58,40,52,98,CREAM)+P('M58 40l34 12v96l-34 -10Z',RED)+C(86,98,3,CREAM)+[[100,60],[104,84],[99,112]].map(function(a){return C(a[0],a[1],1.6,NAVY,0)}).join('')+E(84,146,46,4,'#2d3c55',0),['Riddles of','Existence'],'Conee and Sider',18),
'cave-robot':cover(CREAM,INK,R(60,50,48,40,'#a7adb0',5)+C(74,68,6,PAPER)+C(94,68,6,PAPER)+C(74,68,2.4,INK,0)+C(94,68,2.4,INK,0)+L('M76 82h16',INK,2)+L('M84 50V38',K,2)+C(84,35,4,RED)+R(54,94,60,42,'#7d8fa3',4)+P('M84 126q-15 -10 -9 -19q6 -5 9 2q3 -7 9 -2q6 9 -9 19',RED)+L('M54 102l-14 20M114 102l14 20',K,5),['Can a Robot','Be Human?'],'Peter Cave',18),
'baggini-doyouthink':cover(BLUSH,INK,[0,1,2].map(function(i){return P('M'+(34+i*30)+' '+(136-i*4)+'v-12q-13 -8 -11 -25q4 -20 24 -19q19 2 19 20q6 9 4 11l-5 2q0 13 -9 12h-3v11Z',[NAVY,OCH,GRN][i])}).join('')+L('M100 60l8 8l17 -20',RED,5)+L('M40 42l14 14M54 42l-14 14',RED,4),['Do You Think','What You Think','You Think?'],'Baggini and Stangroom',15),
'camus-sisyphus':cover('#c98b6f',INK,P('M9 146L159 66V146Z',DARK)+C(108,64,25,'#a7946f')+L('M96 56l12 6l-3 11M118 72l8 -6',K,1.4)+C(64,88,7,INK)+P('M58 96l12 0l10 -14l6 4l-10 18l-6 8l10 14l-6 5l-12 -14l-14 12l-5 -5l13 -16Z',INK)+C(30,34,10,'#f3d99a'),['The Myth','of Sisyphus'],'Albert Camus',18),
'flynn-existentialism':cover(SAGE,INK,E(84,98,42,9,PAPER)+L('M84 106V140M64 142h40',INK,3.6)+P('M58 80h24v8q-2 9 -12 9t-12 -9Z',PAPER)+L('M82 82q9 0 7 7t-9 3',K,2)+E(70,80,12,3,DARK)+L('M66 74q-4 -6 0 -11t0 -11M74 74q-4 -6 0 -11t0 -11','#8a8272',1.8)+R(96,84,18,11,RED)+R(98,79,18,5,NAVY)+P('M20 52V24h26v16Z',CREAM)+L('M20 52V146',K,2),['Existentialism'],'Thomas Flynn',18),
'sandel-money':cover('#d9bd85',INK,P('M84 124q-46 -30 -30 -58q17 -18 30 6q13 -24 30 -6q16 28 -30 58',RED)+L('M108 54l24 -18',K,1.4)+'<g transform="rotate(-18 128 44)">'+P('M112 30h30v32h-30l-10 -16Z',PAPER)+C(110,46,2.6,K)+T(127,52,'£?',16,INK)+'</g>',['What Money','Can’t Buy'],'Michael Sandel',18),
'singer-life':cover(NAVY,PAPER,'<circle cx="84" cy="84" r="33" fill="none" stroke="'+PAPER+'" stroke-width="17"/><circle cx="84" cy="84" r="33" fill="none" stroke="'+RED+'" stroke-width="17" stroke-dasharray="26 25.8"/><circle cx="84" cy="84" r="42" fill="none" stroke="'+K+'"/><circle cx="84" cy="84" r="24" fill="none" stroke="'+K+'"/>'+L('M18 134q11 -8 22 0t22 0t22 0t22 0t22 0t18 0',SKY,2.4),['The Life','You Can Save'],'Peter Singer',18),
'pirie-argument':cover(PAPER,INK,P('M22 40h70v42h-38l-14 15v-15h-18Z',RED)+P('M144 72h-60v44h34l14 15v-15h12Z',NAVY)+T(57,68,'Yes!',20,PAPER)+T(114,101,'No!',20,PAPER),['How to Win','Every Argument'],'Madsen Pirie',18)
};

window.DRAW={R:R,C:C,E:E,P:P,L:L,T:T,G:G,rng:rng,SP:SP,shelf:shelf,row:row,
 col:{K:K,INK:INK,NAVY:NAVY,OCH:OCH,GRN:GRN,RED:RED,PAPER:PAPER,CREAM:CREAM,SAGE:SAGE,SKY:SKY,BLUSH:BLUSH,WOOD:WOOD,WOOD2:WOOD2,DARK:DARK},
 room:function(id,label){return '<svg viewBox="0 0 360 200" role="img" aria-label="'+label+'">'+ROOMS[id]()+'</svg>'},
 peg:function(id){return PEGS[id]||''},pegSvg:function(id,label){return '<svg viewBox="0 0 100 100" role="img" aria-label="'+label+'">'+PEGS[id]+'</svg>'},
 cover:function(id,label){return COVERS[id]?'<svg viewBox="0 0 160 230" role="img" aria-label="'+label+'">'+COVERS[id]+'</svg>':''}};
})();
