// Capstone Project-Snake Game
// Jennifer Li
// December 4, 2026

// - describe what you did to take this project "above and beyond"
let player1; let player2;
let colsNum = 25;
let rowsNum = 25;
let bean = [];
let startTime = 0; let player1Count = 0; let player2Count = 0;


async function setup() {
  createCanvas(1000, 1000);
  //snakes
  player1 = new Snake(0, width / colsNum, 300, "red", 1);
  player2 = new Snake(0, (width / colsNum) * 5, 300, "blue", 1);
  //beans
  for (let i = 0; i < 30; i++) {
    let beanCol = floor(random(0, colsNum)); //use floor() to eliminate decimal numbers
    let beanRow = floor(random(0, rowsNum)); // I actually used AI to look for a way and I learned how this function works
    bean.push(new Bean(
      beanCol * (width / colsNum), // make it fit in each gridcell
      beanRow * (height / rowsNum)
    ));
  }
}

function collision() {
  for (let i = bean.length - 1; i >= 0; i--) {
    //collision ditection
    if (player1.x === bean[i].x && player1.y === bean[i].y) {
      bean.splice(i, 1);
      player1Count++;
    }
    if (player2.x === bean[i].x && player2.y === bean[i].y) {
      bean.splice(i, 1);
      player2Count++;
    }

  }
  textSize(60);
  textAlign(CENTER);
  text(player1Count, 100, 200);
  text(player2Count, 100, 400);
}

function draw() {
  background(255); drawGrid();

  //snake display and movewwww
  player1.display(); player1.move();
  player2.display(); player2.move();
  for (let i = 0; i < bean.length; i++) {
    bean[i].display();
  }
  collision();
}

function timer() {

}

function drawGrid() {
  //draws grid
  let tileWidth = width / colsNum;
  let tileHeight = height / rowsNum;
  noFill(); stroke(200);

  for (let c = 0; c < colsNum; c++) {
    for (let r = 0; r < rowsNum; r++) {
      let gridCellX = tileWidth * c;
      let gridCellY = tileHeight * r;
      rect(gridCellX, gridCellY, tileWidth, tileHeight);
    }
  }
}

function keyPressed() {
  //player 1: WSAD
  if (key === "w") player1.changeDirection(0, -1);
  if (key === "s") player1.changeDirection(0, 1);
  if (key === "a") player1.changeDirection(-1, 0);
  if (key === "d") player1.changeDirection(1, 0);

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
    // this.color = color;
  }

  display() {
    fill(this.color);
    rect(this.x, this.y, (width / colsNum), (height / rowsNum));
  }
}