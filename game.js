
const L="ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن و ه ء ي".split(" ");
const S=s=>s.split(" "),not=a=>L.filter(x=>!a.includes(x)),not28=a=>L.filter(x=>x!=="ا"&&!a.includes(x)),disp=c=>c;
const K=(n,l,note)=>({n,l,note}),G=(n,note,k,ic)=>({n,note,k,ic});
const ham=S("ف ح ث ه ش خ ص س ك ت"),shid=S("ء ج د ق ط ب ك ت"),mid=S("ل ن ع م ر"),ist=S("خ ص ض غ ط ق ظ"),itb=S("ص ض ط ظ"),izl=S("ف ر م ن ل ب"),hal=S("ء ه ع ح غ خ"),ikh=S("ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك");
const traits=[
K("হামস",ham,"হামস মানে নরম বা ফিসফিস। এই হরফগুলো উচ্চারণে শ্বাস চলতে থাকে। ১০টি হরফ: فحثه شخص سكت।"),
K("জাহর",not28(ham),"জাহর মানে জোরালো স্পষ্ট আওয়াজ। উচ্চারণে শ্বাস আটকে যায়। হামসের ১০ হরফ বাদে বাকি ১৮টি (আলিফ বাদে, হামযাহসহ)।"),
K("শিদ্দাহ",shid,"শিদ্দাহ মানে কঠিনতা। উচ্চারণে আওয়াজ পুরোপুরি আটকে যায়। ৮টি হরফ: أجد قط بكت।"),
K("তাওয়াসসুত",mid,"তাওয়াসসুত মানে মধ্যম অবস্থা। আওয়াজ পুরো আটকায়ও না, পুরো প্রবাহিতও হয় না। ৫টি হরফ: لن عمر।"),
K("রখওয়াহ",not28(shid.concat(mid)),"রখওয়াহ মানে নরম ও প্রবাহিত। আওয়াজ হরফের স্থানে চলতে থাকে। শিদ্দাহ ও তাওয়াসসুতের ১৩ হরফ বাদে বাকি ১৫টি।"),
K("ইস্তি’লা",ist,"ইস্তি’লা মানে উঁচু হওয়া। জিহ্বার গোড়া তালুর দিকে ওঠে, ফলে হরফ মোটা হয়। ৭টি হরফ: خص ضغط قظ।"),
K("ইস্তিফাল",not28(ist),"ইস্তিফাল মানে নিচু হওয়া। জিহ্বা নিচে থাকে, হরফ চিকন হয়। ইস্তি’লার ৭ হরফ বাদে বাকি ২১টি।"),
K("ইতবাক",itb,"ইতবাক মানে লেগে যাওয়া। জিহ্বার মাঝের অংশ তালুর সাথে লেগে যায়। ৪টি হরফ: ص ض ط ظ। এরা ইস্তি’লারও অংশ।"),
K("ইনফিতাহ",not28(itb),"ইনফিতাহ মানে খোলা। জিহ্বা ও তালুর মাঝে ফাঁক থাকে। ইতবাকের ৪ হরফ বাদে বাকি ২৪টি।"),
K("ইযলাক",izl,"ইযলাক মানে সহজে ও দ্রুত উচ্চারিত। হরফগুলো জিহ্বা বা ঠোঁটের কিনারা থেকে বের হয়। ৬টি হরফ: فر من لب।"),
K("ইসমাত",not28(izl),"ইসমাত মানে ভারী বা স্থির। ইযলাকের ৬ হরফ বাদে বাকি ২২টি হরফ।"),
K("কলকলা",S("ق ط ب ج د"),"কলকলা মানে প্রতিধ্বনি বা কাঁপন। সাকিন অবস্থায় আওয়াজে হালকা প্রতিধ্বনি হয়। ৫টি হরফ: قطب جد।"),
K("সফির",S("ص ز س"),"সফির মানে শিসের মতো আওয়াজ। ৩টি হরফ: ص ز س।"),
K("লিন",S("و ي"),"লিন মানে নরম। ওয়াও ও ইয়া সাকিন হলে এবং আগে যবর থাকলে সহজে ও নরমভাবে পড়া হয়।"),
K("তাফাশশি",S("ش"),"তাফাশশি মানে ছড়িয়ে পড়া। শীন উচ্চারণে আওয়াজ মুখের ভেতর ছড়িয়ে পড়ে।"),
K("ইস্তিত্বলা",S("ض"),"ইস্তিত্বলা মানে লম্বা হওয়া। দোয়াদের আওয়াজ জিহ্বার কিনারা বরাবর লম্বা হয়।"),
K("তাকরার",S("ر"),"তাকরার মানে বারবার কাঁপা। রা উচ্চারণে জিহ্বা কাঁপার প্রবণতা থাকে, কিন্তু ইচ্ছা করে কাঁপানো যাবে না।"),
K("ইনহিরাফ",S("ل ر"),"ইনহিরাফ মানে ঝুঁকে পড়া। লাম ও রা উচ্চারণে জিহ্বা কিছুটা কাত হয়।")
];
const english=document.documentElement.lang==='en';
const tr=(b,e)=>english?e:b;
if(english){
 const translations=[["Hams", "Breath continues to flow when pronouncing these ten letters: ف ح ث ه ش خ ص س ك ت."], ["Jahr", "Breath is held back during articulation. The remaining eighteen letters have this quality."], ["Shiddah", "The sound stops at the point of articulation. Its eight letters are ء ج د ق ط ب ك ت."], ["Tawassut", "The sound is between being held and flowing freely. Its letters are ل ن ع م ر."], ["Rikhwah", "The sound flows at the point of articulation. This applies to the remaining fifteen letters."], ["Isti‘la", "The back of the tongue rises towards the palate. Its letters are خ ص ض غ ط ق ظ."], ["Istifal", "The tongue remains low during articulation. This applies to the remaining twenty-one letters."], ["Itbaq", "The tongue draws close to the palate. Its letters are ص ض ط ظ."], ["Infitah", "There is space between the tongue and the palate. This applies to the remaining twenty-four letters."], ["Idhlaq", "These letters are pronounced readily using the tip of the tongue or the lips: ف ر م ن ل ب."], ["Ismat", "This is the counterpart to Idhlaq. It applies to the remaining twenty-two letters."], ["Qalqalah", "A bouncing sound occurs when one of ق ط ب ج د has sukun."], ["Safir", "A whistling sound accompanies ص ز س."], ["Lin", "A sakin waw or ya after a fathah is pronounced gently."], ["Tafashshi", "The sound spreads inside the mouth when pronouncing ش."], ["Istitalah", "The sound of ض extends along the side of the tongue."], ["Takrir", "The tongue tends to vibrate when pronouncing ر. Avoid deliberately repeating the vibration."], ["Inhiraf", "The sound inclines away from its initial path when pronouncing ل or ر."]];
 traits.forEach((trait,i)=>{[trait.n,trait.note]=translations[i]});
}
const bn=n=>n.toLocaleString(english?'en':'bn'), el=id=>document.getElementById(id);
const field=el('field'), sky=el('sky'), veil=el('veil');
function fitMobileBoard(){
 if(!sky)return;
 if(!matchMedia('(max-width: 700px)').matches){sky.style.removeProperty('--mobile-board-height');return}
 const viewport=window.visualViewport?.height||document.documentElement.clientHeight||window.innerHeight;
 const pageTop=sky.getBoundingClientRect().top+window.scrollY;
 sky.style.setProperty('--mobile-board-height',Math.max(260,Math.floor(viewport-pageTop))+'px');
}
window.addEventListener('resize',fitMobileBoard,{passive:true});
window.visualViewport?.addEventListener('resize',fitMobileBoard,{passive:true});
let letters,stage,deck,cards=[],spawned,handled,score,mode,frame,lastTime,clock,startScore,drag=null,introAnimation;
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let mistakes=0,lesson=false,bonusFlower=null,bonusUsed=false,bonusToastTimer;
function extra(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;el('extras').append(b)}
function shareResult(){
 const message=tr('সিফাত এক্সপার্টে আমার স্কোর '+bn(score)+' পয়েন্ট। আপনিও খেলুন।','I scored '+bn(score)+' points in Sifat Expert. Play along!');
 const url=new URL('./',location.href).href;
 trackGameEvent('share_click',{score:score||0});
 if(navigator.share){navigator.share({title:tr('সিফাত এক্সপার্ট','Sifat Expert'),text:message,url}).catch(e=>{if(e.name!=='AbortError')shareFallback(message+'\n'+url)});return}
 shareFallback(message+'\n'+url)
}
async function shareFallback(text){
 try{await navigator.clipboard.writeText(text);el('shareMessage').textContent=tr('স্কোর ও লিংক কপি হয়েছে।','Score and link copied.')}
 catch{prompt(tr('স্কোর ও লিংক কপি করুন','Copy your score and link'),text)}
}
let priorBest=0;
const bestKey='sifat-expert-personal-best';
const scoreMessages=[
 [121,'মাশাআল্লাহ! আপনি এই উম্মাহর এক রত্ন! 💎💎','MashaAllah! You are a gem of this ummah! 💎💎'],
 [91,"মাশাআল্লাহ! আল্লাহ সুবহানাহু ওয়াতাআ'লা উম্মাহর খিদমতে আপনার জ্ঞান কাজে লাগানোর তৌফিক দিন।","MashaAllah! May Allah, glorified and exalted, grant you the ability to use your knowledge in service of the ummah."],
 [71,'মাশাআল্লাহ! আল্লাহ আপনার ইলমে আরও বারাকাহ দান করুন।','MashaAllah! May Allah bless you with even more barakah in your knowledge.'],
 [51,'মাশাআল্লাহ! আপনি তো সিফাত এক্সপার্ট!','MashaAllah! You are a Sifat Expert!'],
 [21,'মাশাআল্লাহ! দারুণ খেলেছেন!','MashaAllah! You played wonderfully!'],
 [0,'মাশাআল্লাহ! ভালো খেলেছেন। আবার চেষ্টা করুন!','MashaAllah! Well played. Give it another try!']
];
function scoreMessage(points){
 const [,bnText,enText]=scoreMessages.find(([minimum])=>points>=minimum);
 return tr(bnText,enText);
}
let invitationTimer;
function scheduleInvitation(){
 invitationTimer=setTimeout(()=>{
   if(window.hasJoinedSifatBoard() || veil.hidden || el('scorecard').hidden || document.querySelector('dialog[open]'))return;
   const card=document.createElement('dialog');
   card.className='scoreInvitation';
   const title=document.createElement('strong');
   title.textContent=tr('অভিনন্দন!','Congratulations!');
   const message=document.createElement('p');
   message.textContent=tr('সিফাত এক্সপার্ট লিডারবোর্ডে নাম লিখুন','Enter your name on the Sifat Expert leaderboard');
   card.setAttribute('aria-label',title.textContent);
   card.append(title,message);
   (document.fullscreenElement || document.body).append(card);
   card.addEventListener('close',()=>card.remove(),{once:true});
   card.showModal();
   setTimeout(()=>{if(card.open)card.close()},3000);
 },1200);
}
function showScore(){
 let prior=null;
 try{prior=localStorage.getItem(bestKey)}catch{}
 const best=Math.max(score,Number(prior)||0);
 try{localStorage.setItem(bestKey,String(best))}catch{}
 const record=prior!==null&&score>Number(prior);
 el('info').textContent=scoreMessage(score)+(record?'\n'+tr('👑 নতুন ব্যক্তিগত রেকর্ড!','👑 New personal record!'):'');
 el('finalPoints').textContent=bn(score);
 el('best').textContent=bn(best);
 el('scorecard').hidden=false;
 if(score<=0)return;
 const roundScore=score;
 const control=document.createElement('button');
 el('extras').append(control);
 function showBoardButton(){
   control.textContent=tr('🏆 লিডারবোর্ড','🏆 Leaderboard');
   control.onclick=()=>window.showScoreBoard();
 }
 async function sync(){
   control.disabled=true;
   control.textContent=tr('স্কোর যাচাই হচ্ছে…','Checking score…');
   try{
     const result=await window.updateBoardRecord(roundScore);
     if(!control.isConnected)return;
     if(result.registered){
       showBoardButton();
     }else{
       if(roundScore>50 && !window.hasJoinedSifatBoard())scheduleInvitation();
       control.textContent=tr('লিডারবোর্ডে যুক্ত হতে নাম লিখুন','Enter a name to join the leaderboard');
       control.onclick=()=>{
         window.addEventListener('sifat-name-submitted',showBoardButton,{once:true});
         window.showScoreBoard(roundScore);
         document.querySelector('.sifatBoard').addEventListener('close',()=>{
           window.removeEventListener('sifat-name-submitted',showBoardButton);
         },{once:true});
       };
     }
   }catch{
     control.textContent=tr('স্কোর যাচাই করতে আবার চেষ্টা করুন','Retry score update');
     control.onclick=sync;
   }finally{control.disabled=false}
 }
 sync();
}
function shareButton(){extra(tr('সিফাত এক্সপার্ট বন্ধুদের সাথে শেয়ার করুন','Share your Sifat Expert game with friends'),shareResult);el('extras').lastElementChild.className='shareScore'}
function returnHome(){
 cancelAnimationFrame(frame);clearTimeout(nextTimer);if(introAnimation){introAnimation.onfinish=null;introAnimation.cancel()}sky.querySelector('.intro')?.remove();
 field.replaceChildren();cards=[];drag=null;mode='menu';el('letterInk').textContent='';el('toast').textContent='';el('pauseBtn').hidden=true;el('round').textContent=tr("হরফ ১","Letter 1");el('points').textContent=tr("পয়েন্ট ০","Points 0");menu()
}
let nextTimer;
el('back').onclick=returnHome;
function menu(){
 el('crown').hidden=true;el('lives').textContent='';
 mode='menu';
 el('navigation').hidden=true;
 modal(tr('সিফাতের বৃষ্টি','Sifat Rain'),tr('সঠিক সিফাত পড়তে দিন, ভুল সিফাত পাশে ছুড়ে দিন।','Let the correct sifat fall. Swipe the others aside.'),tr('খেলা শুরু করুন','Start game'),()=>start(false));
 el('veil').classList.add('menuPanel');
 const notes=document.createElement('a');notes.className='menuLink';notes.href='notes.html';notes.textContent=tr('সিফাত নোট','Sifat Notes');el('extras').append(notes);
 extra(tr('দুই চালের মহড়া','Two-move practice'),()=>start(true));
 extra(tr('🏆 লিডারবোর্ড','🏆 Leaderboard'),()=>window.showScoreBoard());
}
function modal(title,body,label,callback){clearTimeout(invitationTimer);sky.classList.remove('playing');el('shareMessage').textContent='';el('veil').classList.remove('menuPanel');el("scorecard").hidden=true;el("extras").replaceChildren();el("bloom").replaceChildren();veil.hidden=false;el('heading').textContent=title;el('info').textContent=body;el('action').textContent=label;el('action').onclick=callback;fitMobileBoard();el('action').focus()}
const playable=L.filter(c=>c!=='ا');
const historyKey='sifat-expert-recent-letters';
let recent=[];
try{
 const saved=JSON.parse(localStorage.getItem(historyKey));
 if(Array.isArray(saved))recent=[...new Set(saved.filter(c=>playable.includes(c)))];
}catch{}
function start(training=false){
 lesson=training===true;mistakes=0;bonusUsed=false;bonusFlower?.node.remove();bonusFlower=null;
 try{priorBest=Number(localStorage.getItem(bestKey))||0}catch{priorBest=0}
 trackGameEvent('game_start',{game_mode:lesson?'practice':'main'});
 const unseen=shuffle(playable.filter(c=>!recent.includes(c)));
 const older=recent.slice(0,-1);
 letters=lesson?['ق']:[...unseen,...shuffle(older),...recent.slice(-1)];
 stage=0;score=0;begin()
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function expertLightning(){
 if(reducedMotion.matches)return;
 const ns='http://www.w3.org/2000/svg';
 const bolt=document.createElementNS(ns,'svg');
 bolt.setAttribute('viewBox','0 0 300 150');bolt.setAttribute('aria-hidden','true');bolt.classList.add('expertBolt');
 const paths=[
   'M169 -6 159 15 163 20 149 36 154 39 136 62 143 59 128 80 132 79 114 108',
   'M150 35 136 38 132 45 120 48 114 58 M138 60 150 67 153 77 167 85 170 91',
   'M160 16 172 23 176 34 187 39 M128 80 117 78 110 85 102 86'
 ];
 for(const line of paths){
   const path=document.createElementNS(ns,'path');
   path.setAttribute('d',line);bolt.append(path);
 }
 field.append(bolt);
 bolt.addEventListener('animationend',event=>{if(event.target===bolt)bolt.remove()});
}
function afterFeedback(delay,callback){
 clearTimeout(nextTimer);
 if(reducedMotion.matches)callback();
 else nextTimer=setTimeout(callback,delay);
}
const glyphMeasure=document.createElement('canvas').getContext('2d');
function fitLetter(){
 const ink=el('letterInk');
 if(!ink.textContent)return;
 let bounds=ink.getBBox();
 if(glyphMeasure){
   glyphMeasure.font='700 100px "Sifat Amiri", serif';
   glyphMeasure.direction='rtl';glyphMeasure.textAlign='center';
   const m=glyphMeasure.measureText(ink.textContent);
   if(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent>0)bounds={
     x:-m.actualBoundingBoxLeft,y:-m.actualBoundingBoxAscent,
     width:m.actualBoundingBoxLeft+m.actualBoundingBoxRight,height:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
   };
 }
 if(!bounds.height)return;
 const h=Math.max(63,bounds.height+12), w=Math.max(78,bounds.width+16);
 el('dock').setAttribute('viewBox',[bounds.x+(bounds.width-w)/2,bounds.y+(bounds.height-h)/2,w,h].join(' '));
}
function challengeRound(){return !lesson && stage % 7 >= 4}
function begin(){clearTimeout(invitationTimer);el("navigation").hidden=false;
 cancelAnimationFrame(frame);field.replaceChildren();cards=[];bonusFlower=null;bonusUsed=false;drag=null;mode='intro';startScore=score;
 const c=letters[stage],yes=traits.filter(t=>t.l.includes(c)),no=shuffle(traits.filter(t=>!t.l.includes(c))).slice(0,Math.min(7,5+stage));
 if(!lesson){
 recent=recent.filter(letter=>letter!==c).concat(c);
 try{localStorage.setItem(historyKey,JSON.stringify(recent))}catch{}
 }
 deck=lesson?[yes[0],no[0]]:shuffle(challengeRound()?traits:[...yes,...no]);spawned=handled=clock=0;veil.hidden=true;el('pauseBtn').hidden=true;
 el('round').textContent=tr("হরফ ","Letter ")+bn(stage+1)+' / '+bn(letters.length)+(challengeRound()?tr(" · এক্সপার্ট চ্যালেঞ্জ"," \u00b7 Expert challenge"):'');updateScore();
 const dock=el('dock');
 const ink=el('letterInk');
 ink.textContent=c;dock.setAttribute('aria-label',c);dock.style.visibility='hidden';
 el('toast').textContent='';
 field.classList.toggle('challenge',challengeRound());
 if(challengeRound() && stage%7===4)expertLightning();
 const showLetter=()=>{
   if(mode!=='intro'||ink.textContent!==c)return;
   fitLetter();
   const end=dock.getBoundingClientRect(), area=field.getBoundingClientRect();
   const rise=area.top+area.height*.46-end.top-end.height/2;
   const scale=Math.min(2.1,area.height*.72/end.height,area.width*.82/end.width);
   const large='translateY('+rise+'px) scale('+scale+')';
   dock.style.visibility='visible';
   introAnimation=dock.animate([{transform:large},{offset:.4,transform:large},{transform:'none'}],
     {duration:reducedMotion.matches?1:1450,easing:'ease-in-out'});
   introAnimation.onfinish=()=>{el('pauseBtn').hidden=false;resume();if(document.hidden)pause()};
 };
 document.fonts.load('700 100px "Sifat Amiri"',c).then(showLetter,showLetter);
}
function updateScore(){
 const left=Math.max(0,3-mistakes);
 el('points').textContent=tr('পয়েন্ট ','Points ')+bn(score)+' · '+bn(handled)+' / '+bn(deck.length);
 el('crown').hidden=lesson || score<=priorBest;
 el('lives').textContent=lesson?'':'♥'.repeat(left)+'♡'.repeat(3-left);
 el('lives').setAttribute('aria-label',tr('বাকি লাইফ ','Lives left: ')+bn(left));
 if(!lesson && score>=70 && left===1 && !bonusUsed)dropBonusFlower();
}
function dropBonusFlower(){
 bonusUsed=true;
 const flower=document.createElement('button');
 flower.type='button';flower.className='lifeFlower';
 flower.setAttribute('aria-label',tr('নার্গিস ফুলে টাচ করে ১টি লাইফ নিন','Tap the narcissus flower for one extra life'));
 flower.innerHTML='<img src="assets/bonus-narcissus.png" alt=""><span class="srOnly">'+tr('একটি অতিরিক্ত লাইফ','One extra life')+'</span>';
 field.append(flower);bonusFlower={node:flower,y:0,x:.5,phase:Math.random()*Math.PI*2};
 flower.addEventListener('click',()=>{
   if(!bonusFlower || mode!=='play')return;
   const rect=flower.getBoundingClientRect(),area=field.getBoundingClientRect();
   const reward=document.createElement('span');reward.className='lifeReward';reward.textContent='+1';
   reward.style.left=(rect.left-area.left+rect.width/2)+'px';reward.style.top=(rect.top-area.top)+'px';field.append(reward);
   bonusFlower=null;flower.remove();mistakes=Math.max(0,mistakes-1);updateScore();
   window.gameSound?.effect('match');setTimeout(()=>reward.remove(),1000);
 });
}
function resume(){sky.classList.add('playing');veil.hidden=true;mode='play';fitMobileBoard();lastTime=performance.now();frame=requestAnimationFrame(tick)}
function pause(){if(mode!=='play')return;mode='pause';drag=null;cancelAnimationFrame(frame);modal(tr("একটু বিরতি","Paused"),tr("প্রস্তুত হলে এখান থেকেই আবার খেলুন।","Resume whenever you are ready."),tr("চালিয়ে যাই","Continue"),resume)}
el('pauseBtn').onclick=pause;document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function freeLane(){
 const gap=0.11;
 const available=[0,1,2].filter(lane=>cards.every(card=>card.lane!==lane || card.y>Math.max(gap,card.node.offsetHeight/field.clientHeight+gap)));
 if(!available.length)return null;
 return available.sort((a,b)=>cards.filter(card=>card.lane===a).length-cards.filter(card=>card.lane===b).length)[0];
}
function spawn(lane){
 const trait=deck[spawned],node=document.createElement('button'),card={trait,node,lane,y:0,dx:0,phase:spawned*2.4};spawned++;
 if(lesson)el('toast').textContent=handled?tr("এবার ভুল সিফাতটি পাশে ছুড়ে দিন।","Now swipe the incorrect sifat aside."):tr("এই সিফাতটি সঠিক। নিচে পড়তে দিন।","This sifat is correct. Let it fall.");node.className='card';node.textContent=trait.n;field.append(node);cards.push(card);
 if(challengeRound()){
   const trail=document.createElement('span');
   trail.className='fallTrail';
   trail.setAttribute('aria-hidden','true');
   field.insertBefore(trail,node);
   card.trail=trail;
 }
 node.onpointerdown=e=>{if(mode!=='play'||drag)return;drag={card,x:e.clientX,id:e.pointerId};node.setPointerCapture(e.pointerId)};
 node.onpointermove=e=>{if(drag?.card===card&&drag.id===e.pointerId)card.dx=e.clientX-drag.x};
 node.onpointerup=e=>{if(drag?.card!==card||drag.id!==e.pointerId)return;const delta=e.clientX-drag.x;drag=null;if(Math.abs(delta)>=Math.min(48,field.clientWidth*.11))resolve(card,true,delta);card.dx=0};
 node.onpointercancel=()=>{drag=null;card.dx=0};node.onclick=e=>{if(e.detail===0)resolve(card,true)};
}
function tick(now){
 if(mode!=='play')return;const dt=Math.min(80,now-lastTime);lastTime=now;clock+=dt;
 if(spawned<deck.length&&(!spawned||clock>=(challengeRound()?1480:2050))&&cards.length<(lesson?1:3)){
   const lane=lesson?0:freeLane();
   if(lane!==null){spawn(lane);clock=0}
 }
 for(const card of [...cards]){if(!(lesson&&handled===1&&card.y>=0.46))card.y+=dt/(challengeRound()?4800:7200);const x=field.clientWidth*((card.lane+.5)/3)-card.node.offsetWidth/2;
 const wave=reducedMotion.matches||challengeRound()?0:Math.sin(card.phase+card.y*7.2);
 const drift=wave*Math.min(6,field.clientWidth*.012);
 const tilt=reducedMotion.matches?0:wave*2.2+Math.max(-15,Math.min(15,card.dx*.15));
 card.node.style.transform='translate('+(x+card.dx+drift)+'px,'+(Math.min(card.y,1)*(field.clientHeight-card.node.offsetHeight))+'px) rotate('+tilt+'deg)';
 if(card.trail)card.trail.style.transform=card.node.style.transform;
 if(card.y>=1)resolve(card,false);if(mode!=='play')return}
 if(bonusFlower){
   bonusFlower.y+=dt/8500;
   const wave=reducedMotion.matches?0:Math.sin(now/650+bonusFlower.phase)*.035;
   const x=field.clientWidth*(bonusFlower.x+wave)-bonusFlower.node.offsetWidth/2;
   const y=bonusFlower.y*(field.clientHeight-bonusFlower.node.offsetHeight);
   bonusFlower.node.style.transform='translate('+x+'px,'+y+'px) rotate('+(wave*28)+'deg)';
   if(bonusFlower.y>=1){bonusFlower.node.remove();bonusFlower=null}
 }
 frame=requestAnimationFrame(tick)
}
function animateCardExit(card,discard,delta){
 if(reducedMotion.matches)return;
 const ghost=card.node.cloneNode(true);
 ghost.tabIndex=-1;ghost.setAttribute('aria-hidden','true');ghost.style.pointerEvents='none';
 field.append(ghost);
 const origin=ghost.style.transform;
 if(discard){
   const side=delta<0?-1:1;
   ghost.animate([{transform:origin},{transform:origin+' translate('+side*field.clientWidth+'px,-20px) rotate('+side*26+'deg)',opacity:0}],{duration:290,easing:'ease-out'}).onfinish=()=>ghost.remove();
   return;
 }
 el('dock').animate([{filter:'drop-shadow(0 0 2px #d9a649)'},{filter:'brightness(1.28) drop-shadow(0 0 13px #ffda70)',offset:.36},{filter:'drop-shadow(0 0 2px #d9a649)'}],{duration:650});
 const ground=field.getBoundingClientRect(),box=card.node.getBoundingClientRect();
 const impact=document.createElement('span');
 impact.className='landingGlow';impact.setAttribute('aria-hidden','true');
 impact.style.left=box.left+box.width/2-ground.left+'px';
 impact.style.top=box.bottom-ground.top+'px';
 for(let i=0;i<7;i++){
   const spark=document.createElement('i');
   const angle=Math.PI*(1.12+i*.13);
   spark.style.setProperty('--spark-x',Math.cos(angle)*(24+i%3*8)+'px');
   spark.style.setProperty('--spark-y',Math.sin(angle)*(25+i%3*10)+'px');
   impact.append(spark);
 }
 field.append(impact);
 impact.addEventListener('animationend',event=>{if(event.target===impact&&!event.pseudoElement)impact.remove()});
 ghost.animate([{transform:origin,opacity:1},{transform:origin+' translateY(5px) scale(.9,.68)',opacity:.65,offset:.42},{transform:origin+' translateY(8px) scale(.78,.28)',opacity:0}],{duration:380,easing:'ease-out'}).onfinish=()=>ghost.remove();
}
function resolve(card,discard,delta=1){
 if(mode!=='play'||!cards.includes(card))return;
 const c=letters[stage],belongs=card.trait.l.includes(c);if(drag?.card===card)drag=null;
 window.gameSound?.effect(discard?'swipe':belongs?'match':'error');
 if(discard&&belongs)window.gameSound?.effect('error');
 if(discard===belongs){mode='over';cancelAnimationFrame(frame);el('pauseBtn').hidden=true;
 const trait=card.trait;
 const letter='\u2067'+c+'\u2069';
 const glyphs='\u2067'+trait.l.join(' ')+'\u2069';
 const genitive=trait.n+(/[ািীুূহ]$/u.test(trait.n)?'র':'ের');
 const count=trait.l.length===1?'একটি':bn(trait.l.length)+'টি';
 const statement=tr(letter+' '+genitive+' হরফ '+(belongs?'— কার্ডটি পড়তে দিন':'নয়'),
   letter+(belongs?' belongs to ':' does not belong to ')+trait.n);
 const list=tr(genitive+' হরফ '+count+' — '+glyphs,trait.n+' ('+trait.l.length+') — '+glyphs);
 if(!lesson)mistakes++;
 updateScore();
 const finalLife=!lesson && mistakes>=3;
 if(!reducedMotion.matches){
   card.node.animate([{translate:'0'},{translate:'-6px'},{translate:'5px'},{translate:'-3px'},{translate:'0'}],{duration:260});
   card.node.classList.add('wrongTrait');
 }
 afterFeedback(300,()=>{card.node.classList.remove('wrongTrait');modal(tr('আবার চেষ্টা করুন','Try again'),'❌ '+statement+'\n'+list,
   finalLife?tr('ফলাফল দেখুন','View result'):tr('চালিয়ে যাই','Continue'),()=>{
     if(finalLife){
       trackGameEvent('game_over',{letter:c,round_number:stage+1,score,mistakes});
       modal(tr('গেম ওভার','Game over'),'',tr('আবার খেলুন','Play again'),()=>start(false));
       showScore();
       extra(tr('শুরুর পর্দা','Main menu'),returnHome);
       shareButton();
     }else{
       card.y=0;card.dx=0;el('pauseBtn').hidden=false;resume();
     }
   })});
 return;
 }
 cards=cards.filter(t=>t!==card);animateCardExit(card,discard,delta);
 card.trail?.remove();card.node.remove();score++;handled++;updateScore();
 if(handled===deck.length){mode='clear';el('pauseBtn').hidden=true;afterFeedback(discard?290:420,()=>{if(lesson){modal(tr("মহড়া সম্পন্ন","Practice complete"),tr("এবার নিজের মতো খেলুন।","You are ready to play."),tr("খেলা শুরু করুন","Start game"),()=>start(false));return}
 trackGameEvent('round_complete',{letter:c,round_number:stage+1,score:score});const last=stage+1===letters.length;if(last)trackGameEvent('game_complete',{score:score,rounds_completed:stage+1});
 modal(last?tr("✓ অভিনন্দন!","\u2713 Congratulations!"):tr("✓ হরফ সম্পন্ন","\u2713 Letter complete"),tr("আপনার স্কোর ","Your score: ")+bn(score)+tr(" পয়েন্ট"," points"),last?tr("আবার খেলি","Play again"):tr("পরের হরফ →","Next letter"),last?returnHome:()=>{stage++;begin()});
 if(last)showScore();const bloom=el('bloom'),glyph=document.createElement('b');glyph.textContent=c;bloom.append(glyph);
 const saved=traits.filter(t=>t.l.includes(c));saved.forEach((t,i)=>{const angle=i*2*Math.PI/saved.length-Math.PI/2,p=document.createElement('span');p.textContent=t.n;p.style.left=(50+34*Math.cos(angle))+'%';p.style.top=(50+37*Math.sin(angle))+'%';bloom.append(p)});if(last)shareButton()
 });}
}
menu()

el('aboutOpen').onclick=()=>{
 if(mode==='play')pause();
 el('aboutDialog').showModal();
};
el('aboutClose').onclick=()=>el('aboutDialog').close();

