const $ = selector => document.querySelector(selector);
const paths = {
  quiz:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20M9 9a3 3 0 1 1 4 2.83q-1 .4-1 2.17M12 17h.01',
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-5 8-5t8 5v2',
  people:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-2q0-4 7-4t7 4v2M17 4q6 4 0 8m1 3q4 0 4 5',
  building:'M5 21V3h14v18M2 21h20M9 7h1m4 0h1M9 11h1m4 0h1M11 21v-5h2v5',
  cup:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 6 4 6M18 5h4q0 6-4 6M12 15v6m-5 0h10',
  bell:'M3 17h18q-3-3-3-8a6 6 0 0 0-12 0q0 5-3 8M10 20q2 3 4 0M12 3V1',
  right:'m9 6 6 6-6 6',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
  filter:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4v6h4V4zM13 14v6h4v-6z',
  pin:'m14 2 8 8-3 1-5 5v4L4 10h4l5-5zM9 15l-7 7',
  save:'M5 3h14v18l-7-5-7 5z',
  like:'M7 10v11H3V10h4l4-5V2q6 0 3 8h6q2 0 1 4l-2 7H7',
  comment:'M21 11a9 9 0 0 1-13 8l-6 2 2-6a9 9 0 1 1 17-4z',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  tasks:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
  file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4',
  download:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5'
};
function icon(name,fill=false){
  return `<i><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[name]}"/></svg></i>`;
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));

// Draw the traces and four banks of pins in the same projection as the chip.
const range = n=>Array.from({length:n},(_,i)=>i);
const diamond = 'M0 -66 112 0 0 66 -112 0Z';
$('#chip').innerHTML = `<defs>
<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#fff5"/></pattern>
<linearGradient id="top" x2=".8" y2="1"><stop stop-color="#a4eaff"/><stop offset="1" stop-color="#5688ff"/></linearGradient>
</defs><rect width="100%" height="100%" fill="url(#grid)"/>
<g transform="translate(312 131)">
${[-1,1].map(x=>[-1,1].map(y=>`<g transform="scale(${x} ${y})" stroke="#94deff" fill="none">
${range(8).map(i=>{
 const a=26+i*11, b=69-i*6.45, d=45+(i%3)*21;
 return `<path opacity=".65" d="M${a} ${b}l${d} ${d*.59}h${60+i*8}l82 48"/><circle cx="${a+d+60+i*8}" cy="${b+d*.59}" r="3" fill="#c6f6ff"/>`;
}).join('')}</g>`).join('')).join('')}
<path d="${diamond}" transform="scale(1.32)" fill="#1335a788" stroke="#75dfff"/>
<path d="${diamond}" transform="scale(1.16)" fill="#112e91"/>
${[-1,1].map(x=>[-1,1].map(y=>`<g transform="scale(${x} ${y})">${range(9).map(i=>`<path d="M${12+11*i} ${53-6.5*i}l20 12" stroke="#ffdb82" stroke-width="6"/>`).join('')}</g>`).join('')).join('')}
<path d="M-112 -28H112V0L0 66 -112 0Z" fill="#102b84"/>
<path d="M0 38 112 -28V0L0 66Z" fill="#1945b7"/>
<g transform="translate(0 -28)">
<path d="${diamond}" fill="url(#top)" stroke="#dbf9ff" stroke-width="2"/>
<path d="${diamond}" transform="scale(.8)" fill="#2255da" stroke="#cbf5ff"/>
<path d="M-52 2H-27L-17 -17 -4 22 9 -8 18 2H50" stroke="white" stroke-width="5" fill="none" stroke-linejoin="round"/>
</g></g>`;

const posts = [
 ['Dr Harimurugan','DH','2 hours ago','Please review the two-port network notes before our next class. We’ll work through the examples together.','Announcements'],
 ['Mudit Golchha','MG','Yesterday','Here are the notes from today’s class on two-port networks.','Materials','Two-Port Networks','A two-port network has an input port and an output port.\n\nImpedance equations\nV1 = Z11 I1 + Z12 I2\nV2 = Z21 I1 + Z22 I2\n\nWith the output open, I2 = 0, so Z11 = V1 / I1.'],
 ['Dr Harimurugan','DH','3 days ago','Practice these problems before the quiz.','Materials','Circuit practice','1. Find the current through a 4 ohm resistor connected to 12 V.\n2. Find the equivalent resistance of two 10 ohm resistors in parallel.\n\nAnswers: 3 A and 5 ohms.']
];
const tasks = [
 ['Network analysis','Quiz','Dec 15 · 10:00 AM','Which parameter relates voltage to current in an open-circuit impedance model?'],
 ['Circuit analysis','Assignment','Dec 17 · 11:59 PM','Find the voltage drop across each resistor in a series circuit with a 12 V source and resistances of 2 Ω and 4 Ω.'],
 ['Two-port networks','Reading','Dec 19 · 9:00 AM','Review the impedance equations in the class notes.']
];
const members=['Dr Harimurugan','Mudit Golchha','Aarav Shah','Diya Rao','Neha Singh','Rohan Das'];
const tabs=['Stream','Materials','Assignments','Quizzes','Grades','People','Saved'];
let section='Stream',filter='All posts',state={};
try{ state=JSON.parse(localStorage.getItem('fe-v1'))||{}; }catch{}
function save(){
  try{localStorage.setItem('fe-v1',JSON.stringify(state));}catch{}
}

// Complete the last part of the scroll without changing document height.
const hero=$('.hero');
const classNav=$('nav');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const cutoff=.7;
let returning=false,previousY=0,finish=null,frame=0,progress=0,lastTime=0;
function positionHero(){
 if(!frame)frame=requestAnimationFrame(moveHero);
}
function moveHero(now){
 frame=0;
 const y=Math.max(0,scrollY);
 const height=hero.offsetHeight;
 const end=hero.offsetTop+height-$('header').offsetHeight;
 const trigger=height*cutoff;
 const reduce=reducedMotion.matches;
 if(reduce||y<previousY||y>=end)finish=null;
 else if(previousY<trigger&&y>=trigger)finish={from:y,start:now};
 previousY=y;

 // Follow the wheel or finger first. Reversing direction cancels the snap.
 if(finish){
   const t=Math.min(1,(now-finish.start)/340);
   const next=finish.from+(end-finish.from)*(1-(1-t)**3);
   if(next>y)window.scrollTo(0,next);
   if(t===1)finish=null;
 }
 const target=reduce?0:Math.min(1,y<trigger?y/height:cutoff+(1-cutoff)*(y-trigger)/(end-trigger));
 const elapsed=Math.min(50,now-lastTime);
 lastTime=now;
 if(progress===1&&target<1)returning=true;
 // Time-based smoothing keeps wheel steps soft at different refresh rates.
 progress+=(target-progress)*(1-Math.exp(-elapsed/52));
 if(reduce||Math.abs(target-progress)<.001)progress=target;
 if(progress===0)returning=false;
 const x=progress*(innerWidth-hero.offsetLeft+1)*(returning?-1:1);
 hero.style.transform=progress?'translate3d('+x+'px,0,0)':'';
 hero.style.opacity=Math.min(1,(1-progress)/(1-cutoff));
 hero.inert=progress===1;
 classNav.classList.toggle('floating',y>=end-1);
 if(finish||progress!==target)positionHero();
}
window.addEventListener('scroll',positionHero,{passive:true});
window.addEventListener('resize',positionHero);
reducedMotion.addEventListener('change',positionHero);
new ResizeObserver(positionHero).observe(document.body);

const notices=[
 {id:'network-quiz',type:'quiz',text:'Network analysis quiz · Dec 15 at 10:00 AM'},
 {id:'pinned-review',type:'message',text:'Dr Harimurugan pinned an announcement.'},
 {id:'shared-notes',type:'message',text:'Mudit Golchha shared Two-Port Networks.'}
];
const bell=$('.bell');
const preview=$('.preview');
let previewTimer;
function refreshNotifications(){
 clearTimeout(previewTimer);
 preview.classList.remove('open');
 const unread=notices.filter(n=>!state.readNotices?.includes(n.id));
 bell.classList.toggle('read',!unread.length);
 bell.setAttribute('aria-label','Notifications');
 if(!unread.length)return;
 const labels=[];
 preview.innerHTML=['quiz','message'].map(type=>{
   const count=unread.filter(n=>n.type===type).length;
   if(!count)return '';
   const label=count+' '+(count===1?type:type==='quiz'?'quizzes':'messages');
   labels.push(label);
   return '<span title="'+label+'">'+count+icon(type==='quiz'?'quiz':'comment')+'</span>';
 }).join('');
 bell.setAttribute('aria-label','Notifications, unread: '+labels.join(', '));
 if(section==='Stream'){
   preview.classList.add('open');
   previewTimer=setTimeout(()=>preview.classList.remove('open'),3000);
 }
}
function openNotifications(){
 show('Notifications',notices.map(n=>
   '<div class="notice '+n.type+'">'+icon(n.type==='quiz'?'quiz':'comment')+n.text+'</div>'
 ).join(''));
 state.readNotices=notices.map(n=>n.id);
 refreshNotifications();
}
const escapeText = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
function task(row,i){
  return `<button class="task" data-action="task${i}"><i class="tile t${i}">${icon(['tasks','file','book'][i])}</i><span>${row[0]}<time>${state['done'+i]?'Completed':row[1]+' · '+row[2]}</time></span>${icon('right')}</button>`;
}
function post([author,initials,date,message,,file],i){
 const comments=state['comments'+i]||[],saved=state['save'+i],liked=state['like'+i];
 return `<article class="card">
 <div class="author"><span class="avatar a${i}">${initials}</span>
 <div><strong>${author}</strong><time>${date}</time></div>
 ${i===0?'<span class="pin">'+icon('pin')+'Pinned</span>':''}
 <button aria-label="Save post" aria-pressed="${!!saved}" data-action="save${i}" class="${saved?'selected':'muted'}">${icon('save',saved)}</button></div>
 <p>${message}</p>
 ${file?`<button class="file" data-action="download${i}"><i class="tile">${icon('file')}</i><span>${file}.txt<time>Class notes</time></span>${icon('download')}</button>`:''}
 <div class="row actions"><button class="${liked?'selected':''}" data-action="like${i}">${icon('like')}${liked?'Liked':'Like'}</button>
 <button data-action="comment${i}">${icon('comment')}Comment ${comments.length||''}</button></div>
 ${comments.map(c=>'<p><strong>You</strong> '+escapeText(c)+'</p>').join('')}</article>`;
}
function render(){
 classNav.innerHTML=tabs.map(t=>`<button data-tab="${t}" ${t===section?'class="active" aria-current="page"':''}>${t}</button>`).join('');
 $('#tasks').innerHTML=tasks.map(task).join('');
 $('.toolbar').style.display=['Stream','Materials','Saved'].includes(section)?'flex':'none';
 $('#filter').style.display=section==='Stream'?'flex':'none';
 $('#filter').innerHTML=icon('filter')+(filter==='All posts'?'Filter':filter);
 const query=$('input').value.toLowerCase().trim();
 let html=posts.map((p,i)=>{
   if(!p.join(' ').toLowerCase().includes(query))return '';
   if(section==='Saved'&&!state['save'+i])return '';
   if(section==='Materials'&&!p[5])return '';
   if(section==='Stream'&&filter!=='All posts'&&filter!==p[4])return '';
   return post(p,i);
 }).join('');
 if(section==='People')html=panel(members.map(m=>'<p>'+m+'</p>').join(''));
 if(section==='Grades')html=panel(state.score||'No grades posted yet.');
 if(section==='Assignments')html=panel(task(tasks[1],1));
 if(section==='Quizzes')html=panel(task(tasks[0],0));
 $('#feed').innerHTML=html||panel(section==='Saved'&&!query?'Use the bookmark on a post to save it here.':'No matching posts.');
}
function panel(content){return '<section class="card"><h2>'+section+'</h2>'+content+'</section>'}
function change(tab){
 const top=hero.offsetTop+hero.offsetHeight-$('header').offsetHeight;
 const wasFloating=scrollY>=top-1;
 section=tab;filter='All posts';$('input').value='';render();
 refreshNotifications();
 if(wasFloating)window.scrollTo(0,top);
 const active=classNav.querySelector('.active');
 classNav.scrollTo({
   left:active.offsetLeft+(active.offsetWidth-classNav.clientWidth)/2,
   behavior:reducedMotion.matches?'instant':'smooth'
 });
}
const dialog=$('dialog');
function show(title,content){
 $('#title').textContent=title;
 $('#detail').innerHTML=content;
 if(!dialog.open)dialog.showModal();
}
function choice(name,action){return `<button class="primary" data-action="${action}">${name}</button>`}
function editor(value,submit){
 $('#detail').innerHTML+='<form><textarea required maxlength="2000" rows="4" aria-label="Response"></textarea><button class="primary">Save</button></form>';
 $('textarea').value=value;
 $('textarea').focus();
 $('form').onsubmit=e=>{
   e.preventDefault();
   const text=$('textarea').value.trim();
   if(text){submit(text);save();render();dialog.close()}
 };
}
let leavingTask=null;
async function openTask(button,i){
 if(leavingTask)return;
 if(!reducedMotion.matches){
   leavingTask=button.animate([
     {transform:'translateX(0)',opacity:1},
     {transform:'translateX(75%)',opacity:0}
   ],{duration:230,easing:'cubic-bezier(.45,0,.8,.45)',fill:'forwards'});
   await leavingTask.finished;
   leavingTask.cancel();
   leavingTask=null;
   if(!button.isConnected||button.closest('dialog:not([open])'))return;
 }
 const [name,type,date,body]=tasks[i];
 show(name,'<p class="muted">'+type+' · '+date+'</p><p>'+body+'</p>');
 if(i===0)$('#detail').innerHTML+=choice('Z parameter','correct')+choice('Y parameter','wrong');
 if(i===1)editor(state.answer||'',v=>{state.answer=v;state.done1=true});
 if(i===2)$('#detail').innerHTML+=choice('Download notes','download1')+choice(state.done2?'Mark unread':'Mark complete','read');
 if(!reducedMotion.matches){
   dialog.animate([
     {opacity:0,transform:'translateY(16px) scale(.88)'},
     {opacity:1,transform:'translateY(-2px) scale(1.025)',offset:.72},
     {opacity:1,transform:'none'}
   ],{duration:300,easing:'ease-out'});
   if(button.isConnected)button.animate([{opacity:0},{opacity:1}],{delay:180,duration:180,fill:'backwards'});
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const {tab,action:a}=button.dataset;
 if(tab)return change(tab);
 if(button.id==='filter')return show('Filter stream',['All posts','Announcements','Materials'].map(t=>choice(t,'filter'+t)).join(''));
 if(!a)return;
 const i=Number(a.slice(-1));
 if(a.startsWith('filter')){filter=a.slice(6);dialog.close()}
 if(a.startsWith('like')||a.startsWith('save'))state[a]=!state[a];
 if(a.startsWith('comment')){
   show('Add comment','<p>'+posts[i][3]+'</p>');
   editor('',text=>(state['comments'+i]??=[]).push(text));
 }
 if(a.startsWith('download')){
   const link=document.createElement('a');
   link.download=posts[i][5]+'.txt';
   link.href='data:text/plain;charset=utf-8,'+encodeURIComponent(posts[i][6]);link.click();
 }
 if(a==='People')return change(a);
 if(a==='Profile')show('Aarav Shah','<p>Student · Section A5</p>'+choice('Saved posts','bookmarks'));
 if(a==='bookmarks'){dialog.close();return change('Saved')}
 if(a==='Leaderboard')show(a,['Mudit Golchha · 98','Diya Rao · 94','Aarav Shah · 90'].map((m,j)=>'<p>'+(j+1)+'. '+m+' points</p>').join(''));
 if(a==='Notifications')openNotifications();
 if(a==='All tasks')show(a,tasks.map(task).join(''));
 if(a.startsWith('task'))return openTask(button,i);
 if(a==='correct'||a==='wrong'){
   state.done0=true;state.score='Network analysis · '+(a==='correct'?'1/1':'0/1');
   show(state.score,'<p>Z parameters express voltages in terms of currents.</p>');
 }
 if(a==='read'){state.done2=!state.done2;dialog.close()}
 save();render();
});
$('input').oninput=render;
render();
window.addEventListener('pageshow',()=>{
 positionHero();
 refreshNotifications();
});
