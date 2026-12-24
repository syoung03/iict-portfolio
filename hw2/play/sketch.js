let topping;
let toppingX;
let toppingY;
let toppingSize;

function setup() {
  createCanvas(400, 400);

  // 배경
  background(255, 246, 239);

  noStroke();

  // 접시 그림자
  fill(235, 218, 202);
  ellipse(207, 213, 330, 330);

  // 하얀 접시
  fill(255, 252, 247);
  ellipse(200, 200, 330, 330);

  // 피자 빵 부분
  fill(216, 142, 72);
  ellipse(200, 200, 292, 292);

  // 토마토소스 부분
  fill(237, 126, 91);
  ellipse(200, 200, 270, 270);

  // 치즈 부분
  fill(255, 213, 111);
  ellipse(200, 200, 248, 248);
}

function draw() {
}

function mousePressed() {
  // 1~4 중 랜덤으로 토핑 고르기
  topping = int(random(1, 5));

  // 토핑 위치와 크기를 랜덤으로 정하기
  toppingX = random(115, 285);
  toppingY = random(115, 285);
  toppingSize = random(12, 18);

  // 1번: 페퍼로니
  if (topping == 1) {
    fill(random(211, 230), random(67, 85), random(58, 72));
    ellipse(toppingX, toppingY, toppingSize + 7, toppingSize + 7);

    fill(245, 155, 130);
    ellipse(toppingX - 4, toppingY - 3, 3, 3);
    ellipse(toppingX + 4, toppingY + 4, 3, 3);
  }

  // 2번: 올리브
  if (topping == 2) {
    fill(82, 67, 49);
    ellipse(toppingX, toppingY, toppingSize, toppingSize - 2);

    fill(177, 140, 87);
    ellipse(toppingX - 3, toppingY - 3, 3, 3);
  }

  // 3번: 바질 잎
  if (topping == 3) {
    fill(random(48, 72), random(132, 158), random(63, 88));
    ellipse(toppingX - 4, toppingY, toppingSize - 3, toppingSize + 5);
    ellipse(toppingX + 4, toppingY - 3, toppingSize - 3, toppingSize + 5);
  }

  // 4번: 버섯
  if (topping == 4) {
    fill(255, 228, 188);
    ellipse(toppingX, toppingY - 3, toppingSize + 7, toppingSize);

    fill(220, 184, 140);
    rect(toppingX - 3, toppingY, 6, toppingSize / 2);
  }
}

function keyPressed() {
  // 아무 키나 누르면 빈 피자로 초기화
  background(255, 246, 239);

  noStroke();

  fill(235, 218, 202);
  ellipse(207, 213, 330, 330);

  fill(255, 252, 247);
  ellipse(200, 200, 330, 330);

  fill(216, 142, 72);
  ellipse(200, 200, 292, 292);

  fill(237, 126, 91);
  ellipse(200, 200, 270, 270);

  fill(255, 213, 111);
  ellipse(200, 200, 248, 248);
}