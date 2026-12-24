/* One artwork engine. The poster is the settled portrait frame of each scene. */
const Recap=(()=>{
const ink='#100d20', milk='#fffbee', lime='#dafe00', blue='#2834ff', pink='#ff68bc', lavender='#c1adff', orange='#ff6438';
const hours=[217,132,77,42,39,49,72,116,181,273,460,462,365,370,424,393,323,402,552,576,509,516,578,389];
const programs=[
['B.Tech',['Mathematics I',395],['Formal Language & Automata Theory',215],['Physics',210]],
['BCA',['MERN Full Stack – Backend',187],['Artificial Intelligence',165],['DBMS',158]],
['BBA',['Financial Management',192],['Business Policy',127],['Principles of Economics',96]]];
const chapters=[
['The 10 PM Club','InvertisPrep Wrapped 2026. A collective recap of exam season.'],
['The group chat','6,958 accounts and 1,024 active previous year question papers as of 23 December.'],
['The paper chase','19,050 paper views and 7,517 paper downloads.'],
['After hours','10 PM was the busiest hour with 578 downloads. Explore the 24 hours in Indian Standard Time.'],
['A close call','10 PM beat 7 PM by just two downloads. 578 versus 576.'],
['Weekend plans','1,009 downloads over 28 and 29 November. Sunday was the busiest day with 513.'],
['On repeat','The most downloaded subjects for B.Tech, BCA and BBA.'],
['The request line','Students submitted 1,479 paper requests.'],
['Roll credits','Thank you, Invertis. Send this to the friend who always had the link.']];
const palette=[['#2210b6',milk,lime],[pink,ink,blue],[lime,ink,blue],['#161141',milk,lime],[lavender,ink,blue],[orange,ink,milk],['#2423ce',milk,lime],[pink,ink,blue],['#15094c',milk,lime]];
const format=n=>Math.round(n).toLocaleString('en-US');
const hr=n=>(n%12||12)+(n<12?' AM':' PM');
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-Math.pow(1-clamp(x),3);
function draw(g,options){
const {id,w,h,wide=false,poster=false,age=4,t=0,img,hour=22,program=-1,px=0,py=0,leave=0,spin=0}=options;
const [bg,fg,ac]=palette[id],W=wide?1680:1080,H=wide?730:1120, PI=Math.PI, tau=PI*2;
let scale=Math.min(w/W,h/(poster?1350:H)),ox=(w-W*scale)/2,oy=(h-H*scale)/2;
const phase=(start=0,len=.72)=>ease((age-start)/len);
const box=(x,y,a,b,col,r=0)=>{g.fillStyle=col;if(!r)g.fillRect(x,y,a,b);else {g.beginPath();g.roundRect(x,y,a,b,r);g.fill()}};
const local=(x,y,angle,scale,fn)=>{g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);fn();g.restore()};
function line(x,y,X,Y,c,d=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=d;g.strokeStyle=c;g.stroke()}
function oval(x,y,a,b,c,angle=0,width=0){g.beginPath();g.ellipse(x,y,a,b,angle,0,tau);if(width){g.lineWidth=width;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}}
function star(x,y,r,c,arms=4,angle=0){g.beginPath();for(let j=0;j<arms*2;j++){let a=angle+j*PI/arms,R=r*(j%2?(arms===4?.25:.63):1);g.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R)}g.closePath();g.fillStyle=c;g.fill()}
function word(txt,x,y,width,height,col=fg,font='bold',align='left',delay=0,stretch=true){
if(!txt)return;let v=phase(delay,.58);if(v<=0)return;g.save();g.globalAlpha*=v;g.translate(x,y+(1-v)*51);g.font='100px '+({bold:'Grotesk',mono:'DeckMono',big:'Headline'}[font]);g.letterSpacing=font==='bold'?'-4px':font==='big'?'-1px':'0px';
let m=g.measureText(String(txt)),a=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,b=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
if(!a||!b){g.restore();return}
let sy=height/b,sx=stretch?width/a:Math.min(width/a,sy);
g.scale(sx,sy);let X=m.actualBoundingBoxLeft-(align==='center'?a/2:align==='right'?a:0),Y=m.actualBoundingBoxAscent;
g.fillStyle=col;g.fillText(String(txt),X,Y);g.restore()}
const big=(s,x,y,a,b,col=fg,d=0,al='left')=>word(s,x,y,a,b,col,'big',al,d);
const small=(s,x,y,a,b,col=fg,d=.22,al='left')=>word(s,x,y,a,b,col,'bold',al,d,false);
const mono=(s,x,y,a,b,col=fg,al='left')=>word(s,x,y,a,b,col,'mono',al,.12,false);
const count=(n,delay=.12)=>format(n*(.11+.89*phase(delay,1.06)));
function stamp(s,x,y,width,angle,col=lime,txt=ink){local(x,y,angle+.025*Math.sin(t*1.6),phase(.32,.52),()=>{box(-width/2,-41,width,82,col,45);word(s,0,-18,width-62,36,txt,'bold','center',0)})}
function nova(x,y,r,angle){
  const a=phase(.08,.95);
  if(!img||!a)return;
  local(x+px*20,y+py*14+Math.sin(t*1.65)*14,angle+.053*Math.sin(t*1.1)+spin-.45*(1-a),a*(1+.022*Math.sin(t*1.9)),()=>{
    g.drawImage(img,-r/2,-r/2,r,r);
    if(options.hat) local(0,-r*.32,-.13,r/500,()=>{
      g.fillStyle='#ff183c';
      g.beginPath();
      g.moveTo(-119,0);
      g.quadraticCurveTo(-21,-211,152,-58);
      g.quadraticCurveTo(112,-72,104,1);
      g.fill();
      box(-130,-22,251,51,milk,25);
      oval(151,-55,30,30,milk);
      // The accessible tap target follows the exact animated canvas transform.
      if(options.onHat) options.onHat(g.getTransform());
    });
  });
}
function orbital(x,y,a,b,col){for(let j=0;j<3;j++){let rot=-.45+j*.16+.08*Math.sin(t+j);oval(x,y,a,b+j*15,col,rot,2.6);let angle=t*.4+j*3.5;local(x,y,rot,1,()=>oval(Math.cos(angle)*a,Math.sin(angle)*(b+j*15),9,9,j===1?lime:milk))}}
function note(x,y,rad,angle,color,detail){local(x,y,angle,rad,()=>{box(-145,-170,290,340,color,8);box(-116,-131,58,58,detail);for(let j=0;j<5;j++)box(-116,-40+j*32,j===4?129:228,9,detail);star(92,-105,28,detail,8)})}
function glow(x,y,r,c){let grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,grad)}
g.save();let top=options.above||0, height=options.fullH||h;g.save();g.translate(0,-top);box(0,0,w,height,bg);
if([0,3,6,8].includes(id)){
glow(w*(.85+.08*Math.sin(t*.51)),height*.64,Math.max(w,height)*.58,id===3?'#5826ed':'#9d30ff');
glow(w*(.5+.13*Math.sin(t*.46)),height*1.12,Math.max(w,height)*.5,'#ff46af');
glow(.15*w,.03*height,.75*Math.max(w,height),id===3?'#181462':'#143bff');
for(let i=0;i<116;i++){let a=i*4.753;oval((Math.sin(a)*.5+.5)*w,(Math.cos(i*7.633)*.5+.5)*height,(1+i%3)*scale,(1+i%3)*scale,'#ffffff55')}}
if(options.frost){
  const flakes=options.burst?110:42;
  const ice=fg===ink?'#26125755':'#e3faffbb';
  for(let i=0;i<flakes;i++){
    const x=(.5+.47*Math.cos(i*9.7)+.025*Math.sin(t+i))*w;
    const y=((i*.618+t*(.07+i%4*.014))%1)*height;
    if(i%6===0)star(x,y,10*scale,ice,6,t*.3+i);
    else oval(x,y,(2+i%4)*scale,(2+i%4)*scale,ice);
  }
}
g.restore();
g.translate(ox,oy);g.scale(scale,scale);
if(poster){word('INVERTISPREP',56,-65,293,30,fg);mono(options.card?'WRAPPED 2026   /   CHRISTMAS EDITION':'WRAPPED 2026     0'+(id+1)+' / 09',1024,-65,590,25,fg,'right');
let foot=['SWIPE TO JOIN','SNAPSHOT  /  23 DEC 2026','11 OCT – 23 DEC 2026','11 OCT – 23 DEC 2026   /   IST','11 OCT – 23 DEC 2026   /   IST','28–29 NOV 2026   /   IST','11 OCT – 23 DEC 2026','SNAPSHOT  /  23 DEC 2026','INVERTISPREP.IN'][id];
mono(options.card?'INVERTISPREP.IN':foot,56,1155,860,26);if(id!==8&&!options.card){line(941,1168,1022,1168,fg,7);line(996,1143,1022,1168,fg,7);line(996,1193,1022,1168,fg,7)}else star(997,1160,32,lime,10,t)}
g.translate(W/2,H/2);g.scale(1+.08*leave,1+.08*leave);g.translate(-W/2,-H/2-85*leave);g.globalAlpha=1-leave*.9;
let L=wide?85:58,C=W/2,R=W-L;
switch(id){
case 0:{
let x=wide?1245:547,y=wide?352:767;
orbital(x,y,wide?496:669,wide?163:149,'#eee4ff9c');
big(options.card?'MERRY':'WRAPPED',L,wide?76:25,options.card?570:wide?815:964,wide?236:228,milk);
big(options.card?'CHRISTMAS,':'2026',L,wide?331:277,options.card?964:wide?635:576,options.card?204:wide?265:224,lime,.11);
if(options.card)star(857,130,100,pink,12);
else star(wide?812:866,wide?393:340,wide?77:100,pink,12,t*.28);
star(wide?1539:955,wide?96:567,52,milk,4,.27+t*.18);
if(options.hat&&wide)nova(x,378,600,.11);
else nova(x,y,wide?676:552,.11);
star(wide?927:207,wide?547:799,47,lime,4,t*.35);
if(options.hat&&!wide)stamp('THE 10 PM CLUB',237,543,358,-.14,pink);
else stamp('THE 10 PM CLUB',wide?777:807,wide?561:484,wide?416:398,-.14,pink);
small(options.card?'From Nova, with love and hot chocolate.':'One campus. One very close call.',L,wide?643:1056,wide?795:952,wide?37:44,milk,.48);
break}
case 1:{
const x=wide?1240:521,y=wide?338:804;
for(let j=7;j>=0;j--)local(x+10*j,y+10*j,-.12+.015*j+.032*Math.sin(t),phase(.12+j*.018)*(wide?.96:.76),()=>{
box(-300,-151,600,302,j%2?ink:milk,106);
g.beginPath();g.moveTo(-196,140);g.lineTo(-221,207);g.lineTo(-78,141);g.fill();
if(j===0){word('“Bhai, PYQ hai?”',0,-88,510,66,ink,'bold','center',.42);for(let k=0;k<3;k++)oval(-42+k*45,56+7*Math.sin(t*4-k),14,14,ink)}});
star(x+(wide?287:232),y-(wide?145:105),89,lime,12,t*.2);
small('The group chat got big.',L,wide?73:46,900,wide?59:66);
big(count(6958),L,wide?181:161,wide?770:951,wide?280:301,ink,.06);
big('REGISTERED ACCOUNTS',L,wide?486:480,wide?770:958,wide?88:95);
small('1,024 PYQs in the library.',L,wide?635:1034,913,52,ink,.4);break}
case 2:{
const x=wide?1301:679,y=wide?363:860;
for(let i=11;i>=0;i--)note(x-i*(wide?10:13),y+i*3,(wide?1.28:.72)*phase(.03*i,.7),.33-i*.106+.05*Math.sin(t*1.8+i*.22),[milk,blue,ink][i%3],[ink,lime,milk][i%3]);
star(x+(wide?215:179),y-(wide?145:83),85,pink,10,t*.25);
big(count(19050),L,wide?35:33,wide?752:959,wide?208:215,blue);
small('PYQ views',L,wide?267:267,603,58);
big(count(7517,.36),L,wide?374:362,wide?755:883,wide?214:187,ink,.31);
small('PYQ downloads',L,wide?614:606,wide?731:773,59,ink,.55);
small('Bas ek aur PDF.',L,wide?697:1048,753,wide?30:45,ink,.62);break}
case 3:{
small(poster?'Welcome to the':'Downloads by hour',L,wide?80:37,917,wide?52:66);
big(hr(hour),L,wide?184:149,wide?663:948,wide?233:268,lime,.06);
small(poster?'Club.':'',L,wide?445:455,344,67);
let msg=format(hours[hour])+' downloads';
small(msg,L,wide?467:poster?572:485,wide?699:939,wide?56:64,milk,.28);
small(options.cocoa?'Who’s still awake?':hour===22?'Our busiest hour.':'Across the full tracking window.',L,wide?556:poster?675:604,wide?657:931,wide?37:44,milk,.33);
if(options.cocoa){
  local(wide?708:930,wide?525:528,-.12,1,()=>{
    oval(47,0,26,24,milk,0,12);
    box(-48,-32,98,82,pink,16);
    oval(1,-30,49,12,milk);
    oval(1,-30,43,8,'#652a21');
    star(0,8,18,milk,4);
    for(let i=-1;i<=1;i++){
      g.beginPath();g.moveTo(i*22,-52);
      g.bezierCurveTo(i*22+20,-70,i*22-20,-80,i*22+5*Math.sin(t*4),-101);
      g.strokeStyle=milk;g.lineWidth=5;g.stroke();
    }
  });
}
let x=wide?824:L,base=wide?552:1011,delta=(R-x)/24;
for(let j=0;j<24;j++){let height=hours[j]/578*(wide?418:poster?245:327)*phase(.12+j*.018,.65);box(x+j*delta,base-height,delta*.74,height,j===hour?lime:j===19?pink:'#ffffff99',delta*.33)}
for(let j of [0,6,12,18,23])mono(['12A','6A','12P','6P','11P'][[0,6,12,18,23].indexOf(j)],x+j*delta+(j===23?delta*.68:0),base+30,90,25,milk,j===23?'right':'left');
break}
case 4:{
small('10 PM beat 7 PM by',L,wide?50:38,wide?817:929,wide?66:77);
big('JUST 2',L,wide?170:177,wide?760:960,wide?273:295,blue,.18);
big('DOWNLOADS.',L,wide?469:495,wide?754:955,wide?135:149,ink,.33);
let x=wide?938:L,y=wide?215:746;
for(let k=0;k<2;k++){let y1=y+161*k;
small(k?'7 PM':'10 PM',x,y1,285,54,ink);word(count(k?576:578,.2),R,y1,143,56,ink,'bold','right',.2);
box(x,y1+79,(R-x)*(k?576/578:1)*phase(.15+k*.04,1.1),40,k?milk:blue,20)}
star(wide?1517:928,wide?88:744,wide?67:0,lime,13,t*.23);
small('That was close.',L,wide?651:1054,751,42,ink,.56);break}
case 5:{
small('Weekend plans?',L,wide?74:34,905,74);
big(count(1009),L,wide?193:158,wide?751:957,wide?252:300,milk);
small('PYQ downloads in two days.',L,wide?493:490,wide?779:946,wide?56:62);
const x=wide?1244:529,y=wide?329:812;
for(let j=0;j<2;j++)local(x+(j?1:-1)*(wide?157:184),y+(j?31:-33),(j?.12:-.14)+Math.sin(t+j)*.034,phase(.2+j*.11)*(wide?1:1.02),()=>{
box(-173,-172,346,344,j?ink:milk,26);const col=j?milk:ink;
for(let i=0;i<3;i++)box(-111+i*98,-201,25,62,blue,12);
word(j?'SUN 29 NOV':'SAT 28 NOV',0,-96,273,37,col,'mono','center',.3);big(count(j?513:496,.35),0,-25,254,139,j?lime:blue,.3,'center')});
star(x+(wide?292:343),y-114,73,lime,12,t*.3);
small('Sunday set the record.',L,wide?639:1055,951,44,ink,.49);break}
case 6:{
let x=wide?740:L, y=wide?95:328,sep=wide?182:225;
big('ON REPEAT',L,wide?97:27,wide?585:952,wide?176:180);
small(program<0?'Top subject by course':'Top 3 in '+programs[program][0],L,wide?325:242,wide?586:895,wide?52:53,lime);
if(wide){orbital(352,523,226,52,'#ffffff77');nova(369,512,238,-.06)}
for(let j=0;j<3;j++){
let a=program<0?programs[j]:programs[program],item=a[program<0?1:j+1],Y=y+j*sep,bar=(R-x)*item[1]/(program<0?395:a[1][1]);
mono(program<0?a[0].toUpperCase():'RANK 0'+(j+1),x,Y,262,29,lime);
word(count(item[1],.23+j*.11),R,Y,131,43,fg,'bold','right',.17);
small(item[0],x,Y+61,R-x,wide?44:54,fg,.18+j*.11);
box(x,Y+(wide?130:151),R-x,15,'#ffffff44',9);box(x,Y+(wide?130:151),bar*phase(.23+j*.085),15,[lime,pink,milk][j],9)}
small('Ranked by PYQ downloads.',wide?x:L,wide?656:1044,886,wide?32:40,fg,.5);break}
case 7:{
small('“Ye wala paper milega?”',L,wide?85:47,wide?795:961,wide?59:68);
big(count(1479),L,wide?204:165,wide?797:950,wide?265:312,blue);
big('PYQ REQUESTS',L,wide?507:505,wide?794:957,wide?121:136);
let x=wide?1307:550,y=wide?332:821;
local(x+Math.sin(t)*20,y+Math.cos(t)*12,-.23+.07*Math.sin(t),phase(.16)*(wide?.90:.61),()=>{
for(let j=6;j>=0;j--){let l=j*18;box(-273-l,-175+l,562,351,j%2?ink:milk,16)}
line(-269,-164,8,42,ink,10);line(284,-165,8,42,ink,10);
star(7,31,95,lime,13,t*.2);word('?',7,-20,56,94,ink,'bold','center');
star(264,-158,88,blue,4,t*.27)});
small('You told us what was missing.',L,wide?676:1058,wide?837:955,41,ink,.39);break}
case 8:{
const x=wide?1253:C,y=wide?364:730;
orbital(x,y,wide?467:645,157,'#ffffff88');
big('THANK YOU,',L,wide?60:35,wide?817:954,wide?191:186);
big('INVERTIS.',L,wide?276:237,wide?817:954,wide?216:203,lime,.14);
nova(x,y,wide?660:527,-.18);star(x+201,y-210,63,pink,12,t*.23);
stamp('INVERTISPREP',x+75,y+(wide?246:204),420,-.12,pink);
if(wide){small('Send this to the friend',L,553,784,48,milk,.39);small('who always had the link.',L,622,795,48,milk,.45)}
else small('Tag the friend who always had the link.',L,1044,964,48,fg,.47);break}
}
g.restore()
}
return {draw,chapters,hours,programs,hr,palette}
})();
if(typeof module!=='undefined')module.exports=Recap;
