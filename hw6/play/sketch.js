// 오늘도 무사 관극 · 관크 대응 의자 · p5.js 1.x
// 무작위 관크가 계속 나타나는 픽셀 게임입니다.
let play,clock=0,fx=[],bolts=[];
const C={ink:'#5d4c40',paper:'#f7ebce',edge:'#80654c',shadow:'#ddc79d',gold:'#eac47a'};
const tools=[['휴대폰','분쇄 주먹'],['자동','마스크'],['등받이','고정 집게'],['간식','회수 집게']];
function freshPlay(){return {phase:0,elapsed:0,running:false,handled:0,lastPhase:0,wait:0,duration:0,cooldown:0,lift:0,target:0,auto:false,
 done:false,hold:0,action:null,mask:false,locked:false,snackTaken:false,phoneBroken:false,
 dead:false,gunTime:-1,lastShot:0,ending:null};}
function setup(){
 pixelDensity(2);const c=createCanvas(1000,540);
 c.style('display','block');c.style('max-width','100%');c.style('height','auto');c.style('touch-action','none');
 textFont('sans-serif');noStroke();play=freshPlay();
}
function draw(){
 const dt=min(deltaTime/1000,.05);clock+=dt;updatePlay(dt);
 background('#e5dbc0');drawHeader();drawRoom();drawCabinet();drawEffects();
 if(play.ending)drawEnding();
 cursor(pointerOverButton()?HAND:ARROW);
}
function updatePlay(dt){
 play.lift+=(play.target-play.lift)*min(1,dt*6);
 for(let i=fx.length-1;i>=0;i--){const p=fx[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.gravity*dt;if(p.life<=0)fx.splice(i,1);}
 if(play.gunTime>=0){updateGun(dt);return;}
 if(!play.running||play.ending)return;
 if(play.phase===9){
  play.wait-=dt;if(play.wait<=0)nextNuisance();return;
 }
 play.elapsed+=dt;
 if(play.done){
  play.cooldown-=dt;if(play.cooldown<=0)quiet(random(2,4.5));return;
 }
 if(play.auto&&!play.action&&!play.done&&play.elapsed>1.8&&play.phase>=2&&play.phase<=5&&!toolResolved(play.phase-2))dispatch(play.phase-2);
 if(play.action){
  const a=play.action;a.t+=dt;
  if(a.t>=.58&&!a.hit){
   a.hit=true;
   if(a.kind===0){play.phoneBroken=true;burst(449,342,'#7f9ea3',15);burst(449,342,'#4b5354',10);}
   if(a.kind===1){play.mask=true;burst(386,355,'#e8edd4',9);}
   if(a.kind===2){play.locked=true;burst(418,390,'#d8d9a0',9);}
   if(a.kind===3){play.snackTaken=true;burst(430,391,'#ddbc77',8);}
  }
  if(a.t>=1.25)play.action=null;
 }
 let ok=false;
 if(play.phase===1)ok=play.lift>60&&!blocked();
 if(play.phase===2)ok=play.phoneBroken;
 if(play.phase===3)ok=play.mask;
 if(play.phase===4)ok=play.locked;
 if(play.phase===5)ok=play.snackTaken;
 play.hold=ok&&!play.action?play.hold+dt:0;
 if(play.hold>.35){play.done=true;play.handled++;play.cooldown=1.7;burst(690,145,C.gold,12);}
 else if(!ok&&play.elapsed>=play.duration&&!play.action)quiet(random(.9,2.2));
}
function startPerformance(){play=freshPlay();play.running=true;quiet(random(1.2,2.2));fx=[];bolts=[];}
function quiet(seconds){play.phase=9;play.wait=seconds;play.elapsed=0;play.done=false;play.hold=0;play.action=null;}
function nextNuisance(){
 const pool=[1,2,3,4,5].filter(n=>n!==play.lastPhase);
 beginNuisance(pool[floor(random(pool.length))]);
}
function beginNuisance(kind){
 play.phase=kind;play.lastPhase=kind;play.elapsed=0;play.done=false;play.hold=0;play.action=null;play.duration=random(8,12);
 if(kind===2)play.phoneBroken=false;
 if(kind===3)play.mask=false;
 if(kind===4)play.locked=false;
 if(kind===5)play.snackTaken=false;
}
function finishPerformance(){
 if(play.gunTime>=0||play.ending)return;
 if(play.action)return;
 play.running=false;play.phase=9;play.done=false;play.ending='good';
}
function toolResolved(k){return [play.phoneBroken,play.mask,play.locked,play.snackTaken][k];}
function dispatch(k){
 if(play.ending||play.dead||play.gunTime>=0||play.action)return;
 if(play.phase!==k+2||play.done||toolResolved(k)||play.elapsed<1.35)return;
 play.action={kind:k,t:0,hit:false};
}
function adjustHeight(direction){
 if(play.gunTime>=0||play.ending)return;
 play.target=constrain(play.target+direction*24,0,120);
}
function startGun(){
 if(play.ending||play.gunTime>=0)return;
 if(!play.running)return;
 play.gunTime=0;play.lastShot=0;play.action=null;play.auto=false;
 play.done=false;bolts=[];
}
function updateGun(dt){
 play.gunTime+=dt;
 if(play.gunTime<1.2&&play.gunTime-play.lastShot>.13){play.lastShot=play.gunTime;bolts.push({x:562,y:384+random(-3,3)});}
 for(let i=bolts.length-1;i>=0;i--){
  bolts[i].x-=680*dt;
  if(bolts[i].x<409){
   if(!play.dead){play.dead=true;burst(386,384,'#f0d995',16);}
   bolts.splice(i,1);
  }
 }
 if(play.gunTime>3.8){play.running=false;play.ending='police';}
}
function blocked(){
 const top=410-37*2.4-(play.phase===1?40:0),bottom=410-17*2.4-(play.phase===1?40:0);
 const y=288+((410-play.lift-27*2.4)-288)*(386-164)/(615-164);
 return y>=top&&y<=bottom;
}
function finished(){return play.handled;}
function burst(x,y,c,n=12){for(let i=0;i<n;i++)fx.push({x,y,c,vx:random(-45,45),vy:random(-65,-12),life:random(.7,1.6),gravity:55});}
function phonePoint(){const t=constrain((play.elapsed-.6)/.7,0,1);return {x:418+24*t,y:399-68*t};}
function drawHeader(){
 R(0,0,1000,92,'#f5ebd1');R(0,89,1000,4,'#c8b68f');T('THE SECRET SEAT',30,13,10,'#a08761',true);
 T('오늘도 무사 관극',28,35,28,'#50694f',true);
 button(578,25,154,45,play.running?'관람 마치기':play.phase===0?'공연 시작':'다시 입장',false,14);
 panel(768,25,206,45);T('대응 성공  '+finished()+'회',871,41,14,C.ink,true,CENTER);
}
function drawRoom(){
 panel(22,105,710,413,'#43574c');R(30,114,694,302,'#43574c');
 for(let k=0;k<5;k++){const x=293+k*86;R(x,148,68,222,'#3b4e46');R(x+4,152,60,210,'#4d6153');R(x+12,162,44,3,'#778061');R(x+12,348,44,3,'#778061');}
 R(30,374,694,42,'#705f4c');R(30,375,694,5,'#c0a371');for(let x=38;x<720;x+=29)R(x,386,3,25,'#89714f');
 R(30,416,694,94,'#aa8b64');
 for(let row=0;row<5;row++)for(let col=0;col<13;col++){const x=34+col*56+(row%2)*18;if(x<720)R(x,420+row*18,min(43,720-x),2,'#bd9f74');}
 R(30,505,694,5,'#81694d');T('달빛극장 · 평화로운 관람을 꿈꾸며',43,125,12,'#e5d5ad');
 T(play.running?(play.phase===9?'잠깐의 평온':'돌발 관크'):play.phase===0?'공연 시작 전':'관람 종료',702,126,11,'#decba3',true,RIGHT);
 sconce(305,186);sconce(696,187);stage(53,169,210,229);
 chair(386,410,0,'#806966',false);
 const bob=play.phase===4&&!play.locked&&!play.dead?sin(clock*5)*13:0;
 const tall=play.phase===1?40:0;
 if(play.dead){push();translate(386,410);rotate(-HALF_PI*min(1,(play.gunTime-.2)*2));person(0,0,2.4,1,{dead:true,mask:play.mask},tall);pop();}
 else person(386+bob,410,2.4,1,{mask:play.mask,talk:play.phase===3&&!play.mask},tall);
 if(play.locked){R(405,376,27,9,'#9eae88');R(405,385,7,25,'#9eae88');R(425,385,7,25,'#9eae88');R(410,379,18,3,'#e3dab0');}
 if(!play.dead)drawNuisance(bob);
 if(play.phoneBroken){R(420,455,9,4,'#4f5a58');R(435,460,6,4,'#9aadb0');R(443,454,4,5,'#4f5a58');}
 const y=410-play.lift;chair(615,y,play.lift,'#75958a',true);drawSong(y);person(615,y,2.4,0,{});
 R(639,y+12,25,21,'#886f51');R(641,y+12,21,5,'#d3b681');if(play.snackTaken&&(!play.action||play.action.kind!==3))snack(646,y+6,.7);
 if(play.auto)drawShield(615,y-30);
 if(play.phase===1&&!play.dead)drawSightline(y);
 if(play.action)drawAction(y);
 if(play.gunTime>=0)drawGunScene(y);
}
function drawNuisance(bob){
 if(play.phase===2&&!play.phoneBroken){
  const p=phonePoint();R(406,382,13,7,'#d7a176');R(414,min(382,p.y+13),6,abs(382-p.y-13)+6,'#d7a176');R(418,p.y+12,p.x-418+5,6,'#d7a176');
  R(p.x,p.y,15,27,'#48534f');R(p.x+3,p.y+3,9,18,'#fff1ad');R(p.x+5,p.y+23,5,2,'#aebdb0');
  if(play.elapsed>1.2)for(let k=0;k<8;k++){const x=p.x+18+k*18;if(x<(play.auto?546:606))R(x,p.y-3-k,18,25+k*2,'#fff0a31c');}
 }
 if(play.phase===3&&!play.mask){
  const s=floor(clock*1.1)%2===0?'이 배우 어제는 말이야…':'오늘 끝나고 뭐 먹지?';
  panel(309,245,175,35,'#e6ddc5');T(s,396,257,11,'#716a58',false,CENTER);
  R(380,280,8,14,'#e6ddc5');
  for(let k=0;k<2;k++){const t=(clock*.42+k*.5)%1;const x=play.auto?445+abs(sin(t*PI))*78:437+t*148;T('소곤',x,318+k*22,11,'#d5c6a7');}
 }
 if(play.phase===4&&!play.locked){T('들썩',386+bob,284,12,'#d8cbad',true,CENTER);R(343+bob,330,3,18,'#d8cbad');R(430+bob,334,3,18,'#d8cbad');}
 if(play.phase===5&&!play.snackTaken){snack(421+sin(clock*12)*2,385,1);T('바스락',430,342,12,'#ead3a5',true,CENTER);}
 if(play.phoneBroken&&play.phase===2)T('…?!',386,284,17,'#e2d2b0',true,CENTER);
}
function drawAction(seatY){
 const a=play.action,go=constrain(a.t/.58,0,1),back=constrain((a.t-.58)/.67,0,1);
 const t=a.t<.58?go:1-back,base={x:578,y:seatY-22};
 if(a.kind===0){
  const p=phonePoint(),x=base.x+(p.x+12-base.x)*t,y=base.y+(p.y+12-base.y)*t;
  arm(base.x,base.y,x,y);fist(x-15,y-10,1);
  if(a.t>.53&&a.t<.78){T('쾅!',452,306,17,'#efd39a',true,CENTER);R(439,324,4,8,'#ffe8a5');R(462,333,8,4,'#ffe8a5');}
 }
 if(a.kind===1&&!a.hit){const x=base.x+(386-base.x)*go,y=base.y+(355-base.y)*go-sin(go*PI)*78;maskIcon(x-17,y-8,1);}
 if(a.kind===2){const x=base.x+(418-base.x)*t,y=base.y+(390-base.y)*t;arm(base.x,base.y,x,y);claw(x,y,1,a.t>.52);}
 if(a.kind===3){
  const x=base.x+(430-base.x)*t,y=base.y+(391-base.y)*t;arm(base.x,base.y,x,y);claw(x,y,1,a.t>.52);
  if(a.hit&&a.t<1.22)snack(x-9,y+1,.85);
 }
}
function arm(x0,y0,x,y){R(min(x0,x),y0,abs(x0-x)+5,7,'#a58f6a');R(x-3,min(y0,y),7,abs(y-y0)+7,'#d8bc84');R(x0-6,y0-5,13,16,'#927d5d');}
function fist(x,y,s=1){push();translate(x,y);scale(s);R(1,4,29,23,'#9b8261');R(-3,5,22,19,'#edc995');R(-5,10,5,11,'#f4d8ab');for(let i=0;i<3;i++)R(-1+i*7,1,6,7,'#ffe0ad');R(7,17,13,3,'#c99f70');pop();}
function maskIcon(x,y,s=1){push();translate(x,y);scale(s);R(-4,4,5,10,'#b8c7bc');R(33,4,5,10,'#b8c7bc');R(0,0,34,18,'#f6f1dc');R(3,5,28,2,'#ced8c7');R(3,11,28,2,'#ced8c7');pop();}
function claw(x,y,s=1,closed=false){push();translate(x,y);scale(s);const gap=closed?5:13;R(-8,-7,16,10,'#a4b49a');R(-gap-4,2,5,18,'#d5d3a1');R(gap,2,5,18,'#d5d3a1');R(-gap,16,7,4,'#e8dfb0');R(gap-3,16,7,4,'#e8dfb0');pop();}
function snack(x,y,s=1){push();translate(x,y);scale(s);R(0,0,24,29,'#bb9261');R(3,4,18,21,'#e2bd7a');R(3,0,18,4,'#f3d998');R(6,9,12,7,'#ae7b51');R(9,11,6,3,'#f0d18b');pop();}
function drawGunScene(seatY){
 arm(578,seatY-22,568,382);R(550,371,45,19,'#4b5653');R(529,376,26,10,'#818a75');R(530,378,22,4,'#b5b596');R(581,385,21,14,'#65705e');
 if(play.gunTime<1.2&&floor(play.gunTime*25)%3===0){R(516,376,13,10,'#f0d17e');R(509,379,10,4,'#fff0ad');}
 for(const b of bolts)R(b.x,b.y,12,3,'#f7d98d');
 if(play.gunTime>1.4){
  const red=floor(clock*6)%2===0;R(44,149,682,4,red?'#d18b83':'#91adc1');
  T('삐뽀 삐뽀',557,169,12,red?'#edb3a4':'#bcd5df',true,CENTER);
  const t=constrain((play.gunTime-1.5)/1.6,0,1);
  for(let i=0;i<2;i++){const x=820-t*(160-i*28);if(x<707)person(x,440+i*9,2,3,{});}
 }
}
function drawEffects(){for(const p of fx)R(p.x,p.y,4,4,p.c);}
function drawSightline(y){
 const eye=y-27*2.4,c=blocked()?'#d59b87':'#ebd98b';
 for(let i=0;i<38;i++)if(i%2===0){const t=i/38;R(164+(615-164)*t,288+(eye-288)*t,5,3,c);}
 T(blocked()?'시야 가림':'시야 확보',480,166,12,c,true,CENTER);
}
function drawSong(y){for(let k=0;k<3;k++){const t=(clock*.12+k*.33)%1;note(242+t*355,292+(y-60-292)*t+sin(t*9+k)*9,'#dec77a');}}

function drawCabinet(){
 panel(754,105,222,413);T('의자 비밀 수납함',774,124,17,'#61734f',true);
 button(768,154,194,35,play.auto?'자동 대응 ON':'자동 대응 OFF',play.auto,14);
 for(let k=0;k<4;k++){
  const x=768+(k%2)*100,y=203+floor(k/2)*90,on=play.action?.kind===k;
  panel(x,y,94,84,on?'#e2e7bd':C.paper);
  if(k===0)fist(x+33,y+14,.85);
  if(k===1)maskIcon(x+30,y+15,.9);
  if(k===2)claw(x+47,y+20,.9,true);
  if(k===3){snack(x+34,y+12,.7);claw(x+48,y+11,.65,false);}
  T(tools[k][0],x+47,y+46,10,'#ad8f67',false,CENTER);T(tools[k][1],x+47,y+61,12,C.ink,true,CENTER);
  T(k+1,x+81,y+8,9,'#b5a078');
 }
 button(768,390,94,36,'높이 +',false,13);button(868,390,94,36,'높이 -',false,13);
 panel(768,443,194,58,'#e4b6a4');T('최후의 수단',866,451,10,'#96665b',true,CENTER);
 R(785,473,37,14,'#58615a');R(775,477,15,7,'#859076');R(810,484,16,10,'#697360');
 T('기관총',884,473,18,'#814f46',true,CENTER);
}
function drawEnding(){
 const bad=play.ending==='police';fill(31,43,36,185);rect(0,0,width,height);panel(247,80,506,380,bad?'#f0dcc1':C.paper);
 if(bad){person(450,238,2.8,3,{});person(545,238,2.8,0,{});R(590,148,22,10,floor(clock*4)%2?'#b8817b':'#8daabd');}
 else{person(500,238,3.1,0,{});for(let i=0;i<5;i++)tinyFlower(412+i*39,236,'#ecd08b');}
 T(bad?'경찰 엔딩':'오늘도 무사 관극!',500,272,30,bad?'#a26458':'#607b50',true,CENTER);
 T(bad?'휴대폰만 부수면 됐는데…':'관크 '+play.handled+'회를 해결했어요.',500,318,17,C.ink,false,CENTER);
 T(bad?'커튼콜 대신 경찰서에 가게 됐어요.':'오늘의 관람 기록을 남겼어요.',500,347,14,'#a08762',false,CENTER);
 button(283,400,210,37,'처음부터 다시',false,13);button(507,400,210,37,bad?'입장 전으로':'여운 즐기기',true,13);
}
function inside(x,y,w,h){return mouseX>=x&&mouseX<=x+w&&mouseY>=y&&mouseY<=y+h;}
function pointerOverButton(){
 if(play.ending)return inside(283,400,210,37)||inside(507,400,210,37);
 if(play.gunTime>=0)return false;
 if(inside(578,25,154,45)||inside(768,154,194,35)||inside(768,443,194,58))return true;
 if(inside(768,390,94,36)||inside(868,390,94,36))return true;
 for(let k=0;k<4;k++)if(inside(768+(k%2)*100,203+floor(k/2)*90,94,84))return true;
 return false;
}
function mousePressed(){
 if(play.ending){
  if(inside(283,400,210,37))startPerformance();
  else if(inside(507,400,210,37)){if(play.ending==='police')play=freshPlay();else play.ending=null;fx=[];bolts=[];}
  return false;
 }
 if(play.gunTime>=0)return false;
 if(inside(578,25,154,45)){if(play.running)finishPerformance();else startPerformance();return false;}
 if(inside(768,154,194,35)){play.auto=!play.auto;return false;}
 for(let k=0;k<4;k++)if(inside(768+(k%2)*100,203+floor(k/2)*90,94,84)){dispatch(k);return false;}
 if(inside(768,443,194,58)){startGun();return false;}
 if(inside(768,390,94,36))adjustHeight(1);if(inside(868,390,94,36))adjustHeight(-1);
 return false;
}
function keyPressed(e){
 if(e&&(e.ctrlKey||e.metaKey))return;if(play.ending||play.gunTime>=0)return;
 if(key>='1'&&key<='4'){dispatch(Number(key)-1);return false;}
 const k=String(key).toLowerCase();
 if(k==='a'){play.auto=!play.auto;return false;}if(k==='9'){startGun();return false;}
 if(k==='+'||k==='='){adjustHeight(1);return false;}if(k==='-'){adjustHeight(-1);return false;}
 if(keyCode===ENTER&&!play.running){startPerformance();return false;}
}

function person(x,y,s,type=0,pose={},tall=0){
 const skin=type===1?'#d7a176':'#f2cfaa',hair=type===1?'#42434a':'#6b4939';
 const shirt=['#88a47f','#8da7b8','#c4857f','#6b8494'][type];
 push();translate(x,y);scale(s);const off=tall/s;
 if(type===0||type===2)R(-9,-33-off,18,31+off,hair);
 R(-6,-19-off,12,18+off,shirt);R(-8,-6,16,8,shirt);
 R(-5,-17-off,2,10,'#edddb3');R(3,-17-off,2,10,'#edddb3');
 R(-9,-15,4,13,skin);R(6,-15,4,13,skin);R(-8,2,6,6,skin);R(2,2,6,6,skin);
 R(-11,7,9,4,'#635446');R(-1,7,9,4,'#635446');
 R(-7,-37-off,14,19,hair);R(-9,-34-off,18,12,hair);R(-7,-32-off,14,12,skin);R(-5,-34-off,10,16,skin);
 R(-7,-34-off,14,5,hair);R(-7,-31-off,4,4,hair);R(5,-31-off,2,5,hair);R(-5,-36-off,8,1,'#936a50');
 if(pose.dead){
  for(const ex of [-4,3]){R(ex,-29-off,1,1,'#4d3a31');R(ex+1,-28-off,1,1,'#4d3a31');R(ex,-27-off,1,1,'#4d3a31');R(ex+2,-29-off,1,1,'#4d3a31');R(ex+2,-27-off,1,1,'#4d3a31');}
 }else{
  const eh=sin(clock*1.8+x*.03)>.985?1:2;R(-4,-28-off,2,eh,'#4d3a31');R(3,-28-off,2,eh,'#4d3a31');
 }
 R(-6,-24-off,3,1,'#d98f84');R(4,-24-off,3,1,'#d98f84');
 R(-1,-22-off,3,pose.talk&&sin(clock*11)>0?3:1,'#b97f65');
 if(pose.mask){R(-7,-25-off,14,7,'#f7f0d9');R(-6,-23-off,12,1,'#c8d2c3');R(-8,-24-off,2,4,'#c8d2c3');R(7,-24-off,2,4,'#c8d2c3');}
 if(type===3){R(-10,-39-off,20,7,'#465969');R(-8,-42-off,16,6,'#6b8494');R(-7,-33-off,14,2,'#dec680');R(-1,-39-off,3,4,'#edcd79');R(3,-13,3,4,'#edcd79');R(-6,-4,12,2,'#465969');}
 pop();
}
function stage(x,y,w,h){
 R(x+6,y+8,w-12,h,'#2d3d39');R(x,y,w,12,'#b99a64');R(x+8,y+3,w-16,4,'#f0cf8a');
 R(x+9,y+12,w-18,h-26,'#697362');
 for(let k=0;k<11;k++)R(x+w/2-8-k*5,y+30+k*12,16+k*10,12,'#f7dda915');
 R(x,y+12,25,h-20,'#9b5c5c');R(x+25,y+12,10,h-28,'#b6786b');R(x+w-25,y+12,25,h-20,'#9b5c5c');R(x+w-35,y+12,10,h-28,'#b6786b');
 for(let k=0;k<6;k++)R(x+8+k*32,y+12,31,16+(k%2)*6,'#8c5355');
 R(x+2,y+h-16,w-4,15,'#c09d66');R(x-7,y+h-1,w+14,9,'#85684c');
 person(x+w/2,y+157,1.4,2,{});
 if(play.ending==='good')for(let i=0;i<4;i++)tinyFlower(x+45+i*38,y+h-22,'#efd298');
}

function R(x,y,w,h,c){fill(c);rect(round(x/2)*2,round(y/2)*2,w,h);}
function T(s,x,y,size=14,c=C.ink,bold=false,align=LEFT){
  noStroke();fill(c);textSize(size);textStyle(bold?BOLD:NORMAL);textAlign(align,TOP);text(s,x,y);
}
function panel(x,y,w,h,c=C.paper){
  R(x+4,y,w-8,h,C.edge);R(x,y+4,w,h-8,C.edge);R(x+4,y+4,w-8,h-8,c);
  R(x+8,y+8,w-16,3,'#fff6df');R(x+8,y+h-8,w-16,3,C.shadow);
}
function button(x,y,w,h,label,on=false,size=14){
  panel(x,y,w,h,on?'#e2e7bd':C.paper);T(label,x+w/2,y+(h-size)/2-1,size,C.ink,on,CENTER);
}
function sconce(x,y){
  for(let j=4;j>0;j--)R(x-j*5,y-j*7,j*10,24+j*9,'#e7c8810c');
  R(x-3,y+4,6,24,'#b59a64');R(x-12,y+24,24,5,'#c2a575');
  R(x-9,y-7,18,21,'#f3d78f');R(x-5,y-4,10,16,'#fff0b4');
}
function chair(x,y,lift,col,mine){
  R(x-32,465,70,6,'#876e50');
  if(mine){
    R(x-11,y+5,22,460-y,'#8e7959');R(x-7,y+8,14,452-y,'#c1a36d');R(x-4,y+9,5,448-y,'#efcf91');
    for(let yy=y+32;yy<457;yy+=25){R(x-13,yy,26,5,'#9d855e');R(x-10,yy,20,2,'#e5c58a');}
    R(x-16,y+18,32,7,'#8f7957');R(x-23,y+28,44,6,'#b99b6b');
  }else{R(x-24,y+6,7,52,'#80694d');R(x+23,y+6,7,52,'#80694d');}
  R(x+19,y-73,17,85,'#705a49');R(x+17,y-70,16,72,col);R(x+20,y-68,5,63,'#e9d6ab33');
  R(x-36,y-5,70,15,'#765b49');R(x-32,y-8,64,12,col);R(x-27,y-6,52,3,'#edc9b633');
  R(x-40,y-25,80,7,'#92744f');R(x-39,y-28,76,5,'#d5b67d');
  R(x+20,y-78,12,7,'#dfbd79');
}
function note(x,y,c){R(x,y,3,12,c);R(x+3,y,7,3,c);R(x-4,y+10,7,4,c);}
function drawShield(x,y){
  for(let k=0;k<70;k++){
    const a=TWO_PI*k/70;R(x+cos(a)*64,y+sin(a)*94,4,5,k%3?'#a9cebf':'#e3ebc6');
  }
  R(x-51,y-51,7,3,'#f4f4d4');R(x-46,y-58,3,9,'#f4f4d4');
}
function tinyFlower(x,y,c){R(x,y,3,11,'#879266');R(x-4,y-4,11,7,c);R(x,y-1,3,3,'#fff1b8');}
