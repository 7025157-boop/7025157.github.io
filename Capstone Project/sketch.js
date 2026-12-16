// Capstone Project-Snake Game
// Jennifer Li
// December 4, 2026

// - describe what you did to take this project "above and beyond"
let player1; let player2;
let colsNum = 25;
let rowsNum = 25;
let bean = [];
let startTime = 0; let player1Count = 1; let player2Count = 1;
let width = 1000; let height = 1000;
let tileWidth = width / colsNum;
let tileHeight = height / rowsNum;


async function setup() {
  createCanvas(width, height);
  //snakes
  player1 = new Snake(width, tileHeight, 300, "yellow", 1);
  player2 = new Snake(width, tileHeight * 5, 300, "pink", 1);
  //beans
  for (let i = 0; i < 30; i++) {
    let beanCol = floor(random(0, colsNum)); //use floor() to eliminate decimal numbers
    let beanRow = floor(random(0, rowsNum)); // I actually used AI to look for a way and I learned how this function works
    bean.push(new Bean(
      beanCol * tileWidth, // make it fit in each gridcell
      beanRow * tileHeight
    ));
  }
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

function collision() {
  for (let i = bean.length - 1; i >= 0; i--) {
    //collision ditection
    if (player1.x === bean[i].x && player1.y === bean[i].y) {
      bean.splice(i, 1);
      player1Count++;
      player1.squares++;
    }
    if (player2.x === bean[i].x && player2.y === bean[i].y) {
      bean.splice(i, 1);
      player2Count++;
      player2.squares++;
    }

  }
  textSize(30);
  fill(0);
  text("Length:"+player1Count, 10, 40);
  text("Length:"+player2Count, 10, 80);
}

function timer() {

}

function drawGrid() {
  //draws grid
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

  if (key === UP_ARROW) player2.changeDirection(0, -1);
  if (key === DOWN_ARROW) player1.changeDirection(0, 1);
  if (key === LEFT_ARROW) player1.changeDirection(-1, 0);
  if (key === RIGHT_ARROW) player1.changeDirection(1, 0);
}

class Snake {
  constructor(x, y, length, color, direction) {
    this.x = x; this.y = y;
    this.color = color;
    this.length = length;
    this.direction = direction;
    this.xTime = 5; this.squares = 1;

    this.pos = createVector(500, 500);

  }

  display() {
    fill(this.color);
    //draw snake body; length will be added
    for (let i = 0; i < this.squares; i++) {
      rect(this.x + i * tileWidth + tileWidth, this.y, tileWidth, tileHeight);
    }
    //draw eyes
    fill(255);
    circle(this.x + tileHeight, this.y, this.length / 10);
    circle(this.x + tileHeight, this.y + this.length / 10, this.length / 10);
    fill(0);
    circle(this.x + tileHeight, this.y, this.length / 20);
    circle(this.x + tileHeight, this.y + this.length / 10, this.length / 20);
  }

  update() {

  }

  move() {
    let xSpeed = this.xTime;
    this.x -= xSpeed;
    //restrict the snake not going away for now; temporary, before the elimination thing.
    if (this.x < 0) {
      this.x = 0;
    }
    if (this.y > height - tileWidth) {
      this.y = height - tileWidth;
    }
  }

  changeDirection() {
    //change direction: up, down, left, right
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
    rect(this.x, this.y, tileWidth, tileHeight);
  }
}