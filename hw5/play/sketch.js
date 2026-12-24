// 월별 뮤지컬 티켓 예매수
let data;
let rows = [];
let year = 2025;
let month = 8;
let progress = 0;
let spotX = 594;
let mood = 1;
let level = 1;
let reaction = 0;

function preload() {
  data = loadJSON('musicalData.json');
}

function setup() {
  // 레티나 화면에서도 선과 글씨가 흐리지 않게 설정
  pixelDensity(Math.min(3, Math.max(2, window.devicePixelRatio || 1)));
  const c = createCanvas(1000, 780);
  c.style('display', 'block');
  c.style('max-width', '100%');
  c.style('height', 'auto');
  textFont('sans-serif');
  rows = data.records;
}

function draw() {
  background('#fffcf4');
  progress = min(1, progress + 0.035);
  reaction = max(0, reaction - 0.035);

  if(mouseX>=178 && mouseX<844 && mouseY>=280 && mouseY<=540) {
    const next=floor((mouseX-178)/55.5)+1;
    if(next!==month){month=next;reaction=1;}
  }
  const current=rows.find(r=>r.year===year && r.month===month);
  const values=rows.filter(r=>r.year===year).map(r=>r.tickets);
  level=map(current.tickets,min(values),max(values),0,1);
  mood+=(level-mood)*.07;
  spotX+=(178+(month-.5)*55.5-spotX)*.12;

  drawTheatre();
  drawChart(current);
  drawCurtains();
  drawTitle();
  drawYears();
  drawWallet();
  drawDialogue();
  label('KOPIS · 공연일 기준 티켓 예매수 / 지갑은 예매수에 따른 코믹 연출',500,754,11,'#a69884');
  cursor(mouseY>=25 && mouseY<=58 && mouseX>=414 && mouseX<=586?HAND:ARROW);
}

function label(s,x,y,size,ink='#415e60',bold=false,align=CENTER) {
  noStroke();fill(ink);textStyle(bold?BOLD:NORMAL);textSize(size);
  textAlign(align,BASELINE);text(String(s),x,y);
}

function drawTheatre() {
  noStroke();fill('#eee0c6');rect(43,85,914,646,29);
  fill('#fffdf6');stroke('#dfcfb1');strokeWeight(2);
  rect(36,77,928,644,29);
  noStroke();fill('#fff9ec');rect(65,116,870,590,15);
  fill(255,228,153,32+mood*38);
  triangle(500,179,spotX-43,510,spotX+43,510);
  fill('#f1e0be');rect(65,510,870,196,0,0,12,12);
  stroke('#d8c298');strokeWeight(1);line(65,510,935,510);
  stroke('#e7d2aa');line(65,548,935,548);line(65,698,935,698);
}

function drawCurtains() {
  for(let side=0;side<2;side++) {
    push();if(side===1){translate(1000,0);scale(-1,1);}
    noStroke();fill('#406568');
    beginShape();vertex(65,143);vertex(159-mood*16,143);
    bezierVertex(143,227,107,288,106,357);
    bezierVertex(109,443,126,556,134,699);
    vertex(65,699);endShape(CLOSE);
    stroke('#587b7b');strokeWeight(1.3);noFill();
    bezier(80,183,76,337,80,520,86,681);
    bezier(101,194,90,339,98,520,111,681);
    noStroke();fill('#e0bd77');rect(65,352,43,9,4);
    pop();
  }
  noStroke();fill('#31575a');rect(65,116,870,36);
  fill('#406568');for(let i=0;i<12;i++)ellipse(100+i*73,150,75,37);
}

function drawTitle() {
  stroke('#d9be8c');strokeWeight(1.5);fill('#fff4d9');
  rect(328,85,344,86,17);
  noStroke();fill('#406568');circle(328,128,12);circle(672,128,12);
  label('월별 뮤지컬 티켓 예매수',500,128,24,'#3e6061',true);
  label('관객은 즐겁고, 지갑은 바쁘다',500,152,12,'#a58a61');
}

function drawChart(current) {
  label(year+'년 · 공연일 기준',500,210,13,'#a99375');
  label(month+'월 · '+current.tickets.toLocaleString('ko-KR')+'매',500,251,23,'#b57756',true);
  const bottom=510,plotHeight=220;
  for(let i=0;i<3;i++) {
    const y=bottom-i*plotHeight/2;
    stroke('#e8ddc7');strokeWeight(1);line(178,y,844,y);
    label(['0','50만','100만'][i],161,y+4,12,'#ac9a7f',false,RIGHT);
  }
  const eased=1-pow(1-progress,3);
  for(let i=0;i<12;i++) {
    const row=rows.find(r=>r.year===year && r.month===i+1);
    const h=map(row.tickets,0,1000000,0,plotHeight)*eased;
    const x=190.75+i*55.5;
    noStroke();fill(i+1===month?'#e9a16e':'#b8d2c6');
    rect(x,bottom-h,30,h,8,8,0,0);
    label(i+1+'월',x+15,536,13,i+1===month?'#ac714c':'#a28b6b',i+1===month);
  }
}

function drawYears() {
  for(let i=0;i<2;i++) {
    const yy=2024+i,x=414+i*90;
    noStroke();fill(year===yy?'#406568':'#eee6d5');rect(x,25,82,33,16);
    label(yy,x+41,47,13,year===yy?'#fff9e9':'#a79579',true);
  }
}

function drawWallet() {
  const happy=constrain((.4-mood)/.4,0,1);
  const broke=constrain((mood-.55)/.45,0,1);
  const bounce=max(0,sin((1-reaction)*TWO_PI))*happy*5;
  noStroke();fill('#d6c29d');ellipse(182,695,119,13);
  push();translate(182,638-bounce+broke*3);rotate(-broke*.08);

  // 지갑 뒤쪽에서 나오는 돈 또는 길어진 티켓 영수증
  if(mood<.32) {
    banknote(-27,-47,-.16);
    banknote(5,-52+sin(frameCount*.035)*2,.12);
  }
  if(mood>.68) {
    stroke('#a68b69');strokeWeight(1.5);fill('#fffdf3');
    beginShape();vertex(-41,-28);vertex(-41,-95);vertex(-3,-95);
    vertex(-3,-26);vertex(-10,-31);vertex(-17,-26);
    vertex(-24,-31);vertex(-31,-26);endShape(CLOSE);
    label('티켓',-22,-75,10,'#b19779',true);
    stroke('#d8cbb5');line(-33,-63,-12,-63);line(-33,-55,-12,-55);
    line(-33,-47,-19,-47);
  }

  // 팔과 다리
  stroke('#947253');strokeWeight(3);noFill();
  line(-51,8,-73,22-happy*17);line(52,8,71,21-happy*13);
  line(-26,36,-30,51);line(23,36,29,51);
  fill('#a78259');noStroke();ellipse(-33,52,22,9);ellipse(32,52,22,9);

  // 둥근 지갑 몸통
  stroke('#947253');strokeWeight(2.3);fill('#e7bd82');rect(-58,-35,116,75,16);
  stroke('#c69b65');strokeWeight(1);noFill();rect(-50,-27,100,59,11);
  stroke('#947253');strokeWeight(2);fill('#d5a76d');rect(35,-7,29,24,9);
  noStroke();fill('#fff0b3');circle(49,5,7);

  // 눈, 입, 땀방울
  const eye='#66513e';
  if(mood<.32) {
    stroke(eye);strokeWeight(2.5);noFill();
    arc(-17,1,12,9,PI,TWO_PI);arc(12,1,12,9,PI,TWO_PI);
    arc(-3,12,22,17,0,PI);
  } else if(mood>.68) {
    noStroke();fill(eye);ellipse(-17,1,5,6);ellipse(12,1,5,6);
    stroke(eye);strokeWeight(2);noFill();
    line(-24,-10,-12,-14);line(7,-14,19,-10);
    arc(-3,25,19,13,PI,TWO_PI);
    noStroke();fill('#a9cad0');ellipse(24,15,5,9);
  } else {
    noStroke();fill(eye);ellipse(-17,1,5,7);ellipse(12,1,5,7);
    stroke(eye);strokeWeight(2);noFill();arc(-3,13,12,7,0,PI);
  }
  noStroke();fill('#edac86');ellipse(-31,12,12,6);ellipse(25,12,11,6);
  pop();

  if(mood>.68) {
    // 텅 빈 지갑에서 나오는 작은 나방
    const x=260+sin(frameCount*.035)*4,y=591+cos(frameCount*.045)*3;
    stroke('#b6a785');strokeWeight(1);fill('#fff7de');
    ellipse(x-5,y-2,12,8);ellipse(x+5,y-2,12,8);
    noStroke();fill('#9e947a');ellipse(x,y+1,4,9);
    label('텅',x+25,y+4,11,'#a18d6e');
  }
}

function banknote(x,y,angle) {
  push();translate(x,y);rotate(angle);
  stroke('#7f9b6f');strokeWeight(1.5);fill('#c6d9a6');rect(-21,-24,42,40,4);
  noFill();stroke('#a0b98c');rect(-16,-19,32,30,2);ellipse(0,-4,15,19);
  pop();
}

function drawDialogue() {
  let saying='이번이 마지막 관람… 다음 캐스팅만 보고.';
  let tag='예매량 보통 · 관객의 다짐';
  if(level<.32){saying='이번 달은 참았다. 내 통장도 기립박수!';tag='예매량 적은 달 · 관객의 절약';}
  if(level>.68){saying='박수는 내가 쳤는데, 맞은 건 내 통장.';tag='예매량 많은 달 · 관객의 현실';}
  noStroke();fill('#fffaf0');stroke('#dcc9a5');strokeWeight(1.4);
  rect(304,586,481,79,18);
  fill('#fffaf0');noStroke();triangle(305,622,281,646,309,644);
  label(tag,545,610,12,'#ad9773');
  label(saying,545,643,18,'#53655a',true);
}

function mousePressed() {
  if(mouseY<25||mouseY>58)return;
  let next=year;
  if(mouseX>=414&&mouseX<=496)next=2024;
  if(mouseX>=504&&mouseX<=586)next=2025;
  if(next!==year){year=next;progress=0;reaction=1;}
}
