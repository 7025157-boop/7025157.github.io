// Capstone Project-Snake Game
// Jennifer Li
// December 4, 2026

// - describe what you did to take this project "above and beyond"
let player1; let player2;
let colsNum = 25;
let rowsNum = 25;
let bean;

async function setup() {
  createCanvas(1000, 1000);
  player1 = new Snake(0, width / colsNum, 300, "red", 1);
  player2 = new Snake(0, (width / colsNum) * 5, 300, "blue", 1);

  // bean.push(new Bean(
  //   random(0, colsNum) * (width / colsNum),
  //   random(0, rowsNum) * (height / rowsNum)
  // ));
  bean = new Bean(random(0, colsNum) * (width / colsNum),
    random(0, rowsNum) * (height / rowsNum));
}

function draw() {
  background(0); drawGrid();

  //snake display and movewwww
  player1.display(); player1.move();
  player2.display(); player2.move();
  bean.display();
}

function drawGrid() {
  //draws grid
  let tileWidth = width / colsNum;
  let tileHeight = height / rowsNum;
  for (let c = 0; c < colsNum; c++) {
    for (let r = 0; r < rowsNum; r++) {
      let x = tileWidth * c;
      let y = tileHeight * r;
      stroke(200);
      rect(x, y, tileWidth, tileHeight);
    }
  }
}

function keyPressed() {
  //player 1: WSAD
  if (key === "W") player1.changeDirection(0, -1);
  if (key === "S") player1.changeDirection(0, 1);
  if (key === "A") player1.changeDirection(-1, 0);
  if (key === "D") player1.changeDirection(1, 0);

  //player 2: arrows
  // if (key === UP_ARROW) player
}

class Snake {
  constructor(x, y, length, color, direction) {
    this.x = x; this.y = y;
    this.color = color; this.length = length;
    this.direction = direction;

    this.xTime = 5;
  }
  display() { //rough draft until i figure out how to create tiles
    fill(this.color);
    //draw snake appearance
    square(this.x, this.y, height / rowsNum);
    fill(255);
    circle(this.x + height / rowsNum, this.y, this.length / 10);
    circle(this.x + height / rowsNum, this.y + this.length / 10, this.length / 10);
    fill(0);
    circle(this.x + height / rowsNum, this.y, this.length / 20);
    circle(this.x + height / rowsNum, this.y + this.length / 10, this.length / 20);
  }

  update() {
    if (frameCount % this.xTime) {
      this.x += this.direction * width / colsNum;
      this.y += this.direction * height / rowsNum;
    }
  }

  move() {
    let xSpeed = this.xTime;
    this.x += xSpeed;
    //restrict the snake not going away for now; temporary, before the elimination thing.
    if (this.x > width - width / colsNum) {
      this.x = width - width / colsNum;
    }
    if (this.y > height - height / rowsNum) {
      this.y = height - height / rowsNum;
    }
  }

  changeDirection() {

  }
}

class Bean {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.color = color(random(50, 160),
      random(80, 220),
      random(150, 255));
  }

  display() {
    fill(this.color);
    rect(this.x, this.y, width / colsNum, height / rowsNum);
  }
}


