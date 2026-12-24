'use strict';
const $=q=>document.querySelector(q),R=Recap,canvas=$('#art'),g=canvas.getContext('2d'),stage=$('#stage'),modal=$('#overlay'),nova=new Image();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,id=-1,hour=22,program=-1,wide=false,w,h,topEdge,area,ratio,age=0,clock=0,last=0,frame=0,spin=0,px=0,py=0,dx=0,dy=0,transition=null,ready=false;
const santa=$('#santa');
const christmasCard=document.createElement('a');
christmasCard.className='ring';
christmasCard.download='InvertisPrep-Christmas-2026.png';
christmasCard.textContent='Download Christmas card';
christmasCard.hidden=true;
$('#thanks').append(christmasCard);

let christmas=false,winter=false,unlocked=false,cocoa=false,flurryUntil=0,noticeTimer;
function updateSeason(){
  const now=Date.now();
  const active=now>=Date.parse('2026-12-20T00:00:00+05:30') && now<Date.parse('2027-01-06T00:00:00+05:30');
  const festive=active && now<Date.parse('2026-12-27T00:00:00+05:30');
  if(winter===active && christmas===festive)return;
  winter=active;
  christmas=festive;
  if(!christmas)unlocked=false;
  updateHat();
  $('#surprise').textContent='';
  updateCard();
  setHour();
  measure();
}

function updateCard(){
  christmasCard.hidden=true;
  if(id!==8 || !unlocked || !ready)return;
  if(!christmasCard.hasAttribute('href')){
    // Canvas export can be blocked when the recap is opened from a local file.
    // Keep chapter navigation and the regular share action usable in that case.
    try{
      const card=document.createElement('canvas');
      card.width=1080;
      card.height=1350;
      R.draw(card.getContext('2d'),{
        id:0,w:card.width,h:card.height,poster:true,img:nova,
        hat:true,card:true,frost:true
      });
      const png=card.toDataURL('image/png');
      if(!png.startsWith('data:image/png'))return;
      christmasCard.href=png;
    }catch(error){
      console.warn('Christmas card export failed',error);
      return;
    }
  }
  christmasCard.hidden=false;
}

function updateHat(){
  santa.hidden=!christmas || id!==0 || !ready || !nova.naturalWidth;
}

function positionHat(transform){
  const point=transform.transformPoint({x:20,y:-35});
  const scale=Math.hypot(transform.a,transform.b)/ratio;
  santa.style.width=Math.max(44,scale*302)+'px';
  santa.style.height=Math.max(44,scale*145)+'px';
  santa.style.left=point.x/ratio+'px';
  santa.style.top=point.y/ratio+'px';
}

santa.onclick=()=>{
  unlocked=true;
  if(!paused){spin=Math.PI*2;flurryUntil=clock+3}
  $('#surprise').textContent='Christmas card unlocked! See chapter 9.';
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$('#surprise').textContent='',3500);
  refresh();
};
const p2=n=>String(n).padStart(2,'0');
function button(parent,text,fn){let b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b}
R.chapters.forEach(([name],i)=>{
$('#scroll').append(document.createElement('div'));
button($('nav'),'',()=>go(i)).setAttribute('aria-label',name)});
function go(i){modal.close();let n=Math.max(0,Math.min(8,i));scrollTo({top:$('#scroll').children[n].offsetTop,behavior:'instant'});enter(n)}
function say(){let s=R.chapters[id];$('#spoken').textContent=s.join('. ')+(id===6?' '+(program<0?R.programs.map(a=>a[0]+', '+a[1].join(', ')).join('. '):R.programs[program][0]+'. '+R.programs[program].slice(1).map(row=>row.join(', ')).join('. ')):'')}
function measure(){
let rect=stage.getBoundingClientRect();w=rect.width;h=rect.height;ratio=Math.min(2,devicePixelRatio||1,2400/Math.max(w,h));
if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);transition=null}
wide=w/h>1.08||(w>850&&w/h>.95);
topEdge=$('header').getBoundingClientRect().bottom+6;
let base=$('footer').getBoundingClientRect().top-6;
if([3,6,8].includes(id))base=Math.min(base,$('#actions').getBoundingClientRect().top-7);
area=Math.max(100,base-topEdge);refresh()}
function enter(i){
if(i===id)return;
if(id>=0&&ready&&!paused){let old=document.createElement('canvas');old.width=canvas.width;old.height=canvas.height;old.getContext('2d').drawImage(canvas,0,0);transition={old,dir:i>id?1:-1}}
id=i;age=0;spin=0;hour=22;program=-1;
updateHat();
$('#surprise').textContent='';
updateCard();
let [bg,fg]=R.palette[i];stage.style.setProperty('--fg',fg);stage.style.setProperty('--bg',bg);stage.style.background=bg;
$('#go').hidden=i!==0;$('#back').hidden=$('#forward').hidden=i===0;$('#forward').textContent=i===8?'Replay':'Next';
$('#scrub').hidden=i!==3;$('#courses').hidden=i!==6;$('#thanks').hidden=i!==8;
$('#page').textContent=p2(i+1)+' / 09';
Array.from($('nav').children).forEach((b,k)=>{b.classList.toggle('done',k<=i);b.setAttribute('aria-current',k===i?'step':'false')});
$('#time').value=hour;setHour();selectCourse(-1);measure()}
function refresh(){if(ready&&!frame&&!modal.open)frame=requestAnimationFrame(paint)}
function paint(now){
frame=0;if(modal.open)return;
if(!paused&&now-last<1000/48){refresh();return}let dt=Math.min(.05,(now-last)/1000);last=now;
if(!paused){clock+=dt;age+=dt;spin*=Math.exp(-dt*6);px+=(dx-px)*.12;py+=(dy-py)*.12}
g.setTransform(ratio,0,0,ratio,0,0);g.save();g.translate(0,topEdge);
R.draw(g,{id,w,h:area,wide,img:nova.naturalWidth?nova:null,t:clock,age:paused?4:age,px,py,hour,program,spin,fullH:h,above:topEdge,
  hat:christmas&&(id===0||unlocked),onHat:id===0?positionHat:null,
  frost:winter&&(!christmas||unlocked),burst:unlocked&&clock<flurryUntil&&!paused,
  cocoa});
g.restore();
if(transition&&!paused){
let u=Math.min(1,age/.44),v=u*u*(3-2*u),s=transition.dir;
g.save();let edge=s===1?h*(1-v):h*v;g.beginPath();g.moveTo(0,edge);g.quadraticCurveTo(w*.5,edge+s*h*.21*Math.sin(u*Math.PI),w,edge);g.lineTo(w,s===1?0:h);g.lineTo(0,s===1?0:h);g.closePath();g.clip();g.drawImage(transition.old,-.025*w*v,-s*v*60-.025*h*v,w*(1+.05*v),h*(1+.05*v));g.restore();if(u===1)transition=null}
if(!paused)refresh()}
function pauseState(){
$('#symbol').setAttribute('d',paused?'M5 3L21 12 5 21Z':'M5 4h5v16H5zM14 4h5v16h-5z');$('#pause').title=paused?'Play motion':'Pause motion';$('#pause').setAttribute('aria-label',$('#pause').title);if(paused){age=4;transition=null;spin=0}refresh()}
function setHour(interactive=false){
  hour=Number($('#time').value);
  cocoa=interactive&&winter&&id===3&&hour===22;
  const text=R.hr(hour)+' · '+R.hours[hour];
  $('#read').value=text;
  const surprise=cocoa?' Who’s still awake? Hot chocolate is ready.':'';
  $('#time').setAttribute('aria-valuetext',text+' downloads.'+surprise);
  refresh();
}
function selectCourse(i){program=i;Array.from($('#courses').children).forEach((b,k)=>b.setAttribute('aria-pressed',k===i+1));if(id===6){age=i<0&&transition?0:.22;say()}else say();refresh()}
['All','B.Tech','BCA','BBA'].forEach((s,k)=>button($('#courses'),s,()=>selectCourse(k-1)));
$('#time').oninput=$('#time').onclick=()=>setHour(true);
$('#pause').onclick=()=>{paused=!paused;pauseState()};
reduced.onchange=()=>{paused=reduced.matches;pauseState()};
const soundtrack=$('#soundtrack'),music=$('#music'),musicStatus=$('#music-status');
let musicChosen=false;
soundtrack.volume=.32;
function musicState(){const on=!soundtrack.paused&&!soundtrack.error;music.setAttribute('aria-pressed',String(on));music.title=on?'Pause music':'Play music'}
function musicError(){musicState();musicStatus.textContent='Music couldn’t play. Tap the speaker to retry.';musicStatus.hidden=false}
async function playMusic(){musicStatus.hidden=true;if(soundtrack.error)soundtrack.load();try{await soundtrack.play()}catch(error){if(error.name!=='AbortError')musicError()}}
soundtrack.onplaying=()=>{musicStatus.hidden=true;musicState()};soundtrack.onpause=musicState;soundtrack.onerror=musicError;
music.onclick=()=>{musicChosen=true;if(soundtrack.paused||soundtrack.error)playMusic();else soundtrack.pause()};
$('#home').onclick=()=>go(0);$('#go').onclick=()=>{if(!musicChosen){musicChosen=true;playMusic()}go(1)};$('#back').onclick=()=>go(id-1);$('#forward').onclick=()=>go((id+1)%9);
function dialog(name,html=''){$('#title').textContent=name;$('#contents').innerHTML=html;modal.showModal();$('#close').focus();return $('#contents')}
$('#menu').onclick=()=>{let d=dialog('Chapters');R.chapters.forEach(([s],k)=>{let b=button(d,s,()=>go(k));b.insertAdjacentHTML('beforeend','<span>'+p2(k+1)+'</span>');if(k===id)b.className='current'})};
$('#source').onclick=()=>dialog('About the data','<p>One campus recap, shared by everyone. These numbers come from the InvertisPrep export taken on 23 December 2026 at 9:44 PM IST.</p><p>Accounts, active paper listings and requests are totals in that snapshot. A request does not imply fulfilment.</p><p>Activity runs from 11 October at 4:18 PM through 23 December at 9:44 PM IST. Views and downloads count events, including repeats. Syllabus files are excluded. Hours combine events from the same time of day across all dates.</p><p>Course charts group papers by programme and combine identical titles with different capitalisation, spacing or punctuation. The three featured programmes had the most PYQ downloads. We did not measure grades or time spent studying.</p>');
$('#share').onclick=()=>{
  const contents=dialog('Share the recap');
  const preview=new Image();
  const download=document.createElement('a');
  contents.append(preview,download);
  let festive=!christmasCard.hidden;

  function showCard(){
    preview.src=download.href=festive?christmasCard.href:'card.png';
    preview.alt=festive?'Merry Christmas, 10 PM Club':'The 10 PM Club, InvertisPrep Wrapped 2026';
    download.download=festive?christmasCard.download:'InvertisPrep-Wrapped-2026.png';
    download.textContent=festive?'Download Christmas card':'Download the card';
  }
  showCard();
  if(navigator.share&&navigator.canShare)button(contents,'Share the image',async event=>{
    const action=event.currentTarget;
    try{
      const blob=await (await fetch(download.href)).blob();
      const file=new File([blob],download.download,{type:'image/png'});
      if(!navigator.canShare({files:[file]}))throw Error();
      await navigator.share({files:[file],title:'InvertisPrep Wrapped 2026'});
    }catch(error){
      if(error.name!=='AbortError')action.replaceWith('Use the download link to share this card.');
    }
  });
  if(festive)button(contents,'Use regular card',event=>{
    festive=!festive;
    event.currentTarget.textContent=festive?'Use regular card':'Use Christmas card';
    showCard();
  });
};
$('#close').onclick=()=>modal.close();modal.onclose=()=>{last=performance.now();refresh()};modal.onclick=e=>{let r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
window.addEventListener('keydown',e=>{if(modal.open||e.target.tagName==='INPUT'||e.ctrlKey||e.altKey||e.metaKey)return;
let k=e.key;if(k===' '&&e.target.tagName==='BUTTON')return;let n=['ArrowDown','ArrowRight','PageDown',' '].includes(k)?id+1:['ArrowUp','ArrowLeft','PageUp'].includes(k)?id-1:k==='Home'?0:k==='End'?8:null;if(n!==null){e.preventDefault();go(n)}});
window.addEventListener('scroll',()=>{if(!modal.open)enter(Math.min(8,Math.max(0,Math.round(scrollY/$('#scroll').firstChild.getBoundingClientRect().height))))},{passive:true});
window.addEventListener('resize',measure);canvas.onpointermove=e=>{dx=2*e.clientX/w-1;dy=2*e.clientY/h-1};
canvas.onclick=e=>{
  if(id===3){
    const scale=Math.min(w/(wide?1680:1080),area/(wide?730:1120));
    const x=(e.clientX-w/2)/scale+(wide?840:540);
    $('#time').value=Math.max(0,Math.min(23,Math.floor((x-(wide?824:58))*24/(wide?771:964))));
    setHour(true);
  }else if([0,6,8].includes(id)&&!paused)spin=Math.PI*2;
  else if(!paused){age=0;refresh()}
};
let start=null;canvas.ontouchstart=e=>{let p=e.touches[0];start=[p.clientX,p.clientY]};canvas.ontouchend=e=>{if(!start)return;let p=e.changedTouches[0],d=p.clientX-start[0];if(Math.abs(d)>64&&Math.abs(d)>Math.abs(p.clientY-start[1])*1.5)go(id-Math.sign(d));start=null};
history.scrollRestoration='manual';scrollTo(0,0);enter(0);pauseState();
updateSeason();
setInterval(updateSeason,60000);
nova.src='nova.webp';
Promise.allSettled([nova.decode(),...['Headline','Grotesk','DeckMono'].map(f=>document.fonts.load('100px '+f))]).then(()=>{
  ready=true;
  updateHat();
  updateCard();
  measure();
});
