// 0: 평소 / 1: 토스터 안 / 2: 번아웃
let state = 0;
let overButton = false;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(255, 248, 237);
  noStroke();

  // 식빵과 토스터를 포함한 버튼 영역
  overButton = mouseX > 75 && mouseX < 350 && mouseY > 90 && mouseY < 345;

  // 바닥 그림자
  fill(234, 220, 205);
  ellipse(203, 342, 282, 24);

  // 토스터 발
  fill(105, 85, 72);
  rect(114, 326, 25, 18);
  rect(261, 326, 25, 18);

  // 빵이 들어가는 구멍
  fill(102, 77, 64);
  ellipse(200, 232, 181, 19);

  // 상태가 1이면 빵이 안에 있으므로 그리지 않음
  if (state != 1) {
    let breadY = 90;
    let faceY = 171;

    // 번아웃이면 빵 윗부분과 얼굴이 내려가 납작해짐
    if (state == 2) {
      breadY = 132;
      faceY = 195;
    }

    // 식빵 윤곽
    fill(105, 77, 55);
    rect(152, breadY, 96, 234 - breadY);
    rect(128, breadY + 24, 144, 186 - breadY);
    ellipse(152, breadY + 24, 48, 48);
    ellipse(248, breadY + 24, 48, 48);
    ellipse(152, 210, 48, 48);
    ellipse(248, 210, 48, 48);

    // 빵 껍질 색
    if (state == 2) {
      fill(125, 92, 71);
    } else {
      fill(234, 184, 127);
    }

    rect(152, breadY + 2, 96, 230 - breadY);
    rect(130, breadY + 24, 140, 186 - breadY);
    ellipse(152, breadY + 24, 44, 44);
    ellipse(248, breadY + 24, 44, 44);
    ellipse(152, 210, 44, 44);
    ellipse(248, 210, 44, 44);

    // 빵 안쪽 색
    if (state == 2) {
      fill(204, 168, 130);
    } else {
      fill(255, 232, 193);
    }

    rect(154, breadY + 13, 92, 215 - breadY);
    rect(136, breadY + 31, 128, 179 - breadY);
    ellipse(154, breadY + 31, 36, 36);
    ellipse(246, breadY + 31, 36, 36);
    ellipse(154, 210, 36, 36);
    ellipse(246, 210, 36, 36);

    // 식빵 표정
    if (state == 2) {
      // 지친 눈과 입
      fill(82, 63, 52);
      ellipse(180, faceY, 10, 3);
      ellipse(220, faceY, 10, 3);
      ellipse(200, faceY + 15, 7, 4);

      // 땀 한 방울
      fill(221, 235, 234);
      ellipse(241, faceY - 15, 6, 11);

    } else {
      // 마우스를 올리면 볼이 더 분홍색으로 변함
      if (overButton) {
        fill(237, 158, 142);
      } else {
        fill(247, 202, 174);
      }

      ellipse(159, faceY + 13, 20, 10);
      ellipse(241, faceY + 13, 20, 10);

      // 평소의 눈과 입
      fill(100, 72, 51);
      ellipse(180, faceY, 6, 8);
      ellipse(220, faceY, 6, 8);
      ellipse(200, faceY + 14, 8, 5);
    }
  }

  // 토스터 본체 윤곽
  fill(105, 85, 72);
  rect(102, 228, 196, 109);
  rect(78, 252, 244, 61);
  ellipse(102, 252, 48, 48);
  ellipse(298, 252, 48, 48);
  ellipse(102, 313, 48, 48);
  ellipse(298, 313, 48, 48);

  // 토스터 본체 색
  fill(235, 185, 175);
  rect(102, 230, 196, 105);
  rect(80, 252, 240, 61);
  ellipse(102, 252, 44, 44);
  ellipse(298, 252, 44, 44);
  ellipse(102, 313, 44, 44);
  ellipse(298, 313, 44, 44);

  // 토스터의 밝은 장식선
  fill(255, 227, 213);
  rect(106, 252, 188, 3);

  // 동그란 조절 손잡이
  stroke(105, 85, 72);
  fill(255, 247, 231);
  ellipse(277, 290, 28, 28);
  line(277, 290, 283, 284);

  // 빵이 안에 있을 때 작동 표시등 켜기
  if (state == 1) {
    fill(246, 158, 69);
  } else {
    fill(255, 237, 214);
  }

  ellipse(119, 290, 11, 11);

  // 빵이 들어가면 옆 손잡이가 내려감
  fill(255, 247, 231);

  if (state == 1) {
    line(322, 309, 341, 309);
    ellipse(341, 309, 19, 12);
  } else {
    line(322, 264, 341, 264);
    ellipse(341, 264, 19, 12);
  }

  // 식빵의 하얀 손
  if (state == 0) {
    if (overButton) {
      // 마우스를 올리면 손 들기
      ellipse(129, 177, 17, 20);
      ellipse(271, 177, 17, 20);
    } else {
      ellipse(129, 213, 17, 18);
      ellipse(271, 213, 17, 18);
    }

  } else if (state == 2) {
    // 번아웃이면 토스터 위에 손을 축 늘어뜨림
    ellipse(138, 229, 20, 12);
    ellipse(262, 229, 20, 12);
  }
}

function mousePressed() {
  // 식빵이나 토스터 영역을 클릭했을 때
  if (mouseX > 75 && mouseX < 350 && mouseY > 90 && mouseY < 345) {
    if (state == 0) {
      // 첫 클릭: 토스터 안으로 들어감
      state = 1;
    } else if (state == 1) {
      // 두 번째 클릭: 번아웃 상태로 나옴
      state = 2;
    }
  }
}

function keyPressed() {
  // 처음 상태로 초기화
  state = 0;
  overButton = false;
}