// Capstone Project-Snake Game
// Jennifer Li
// December 4, 2026

// - describe what you did to take this project "above and beyond"
let player1; let player2;
let colsNum = 25;
let rowsNum = 25;
let beans;

async function setup() {
  createCanvas(1000, 1000);
  player1 = new Snake(0, width / colsNum, 300, "red", 1);
  player2 = new Snake(0, (width / colsNum) * 5, 300, "blue", 1);
  beans = new Bean(random(0, width), random(0, height));
}

function draw() {
  background(0);  drawGrid();

  //snake display and move
  player1.display(); player1.move();
  player2.display(); player2.move();
}

function drawGrid(){
  //draws grid
  let tileWidth = width / colsNum;
  let tileHeight = height / rowsNum;
  for (let c = 0; c < colsNum; c ++){
    for (let r = 0; r < rowsNum; r ++){
      let x = tileWidth * c;
      let y = tileHeight * r;
      stroke(200);
      rect(x, y, tileWidth, tileHeight);
    }
  }
}

class Snake {
  constructor(x, y, length, color, direction) {
    this.x = x; this.y = y;
    this.color = color; this.length = length;
    this.direction = direction;

    this.xTime = 5;
  }
  display(){ //rough draft until i figure out how to create tiles
    fill(this.color);
    square(this.x, this.y, height / rowsNum);
    fill(255);
    circle(this.x +height / rowsNum, this.y, this.length/10);
    circle(this.x+height / rowsNum, this.y+this.length/10, this.length/10);
    fill(0);
    circle(this.x+height / rowsNum, this.y, this.length/20);
    circle(this.x+height / rowsNum, this.y+this.length/10, this.length/20);
  }

  move(){
    let xSpeed = this.xTime;
    this.x += xSpeed;
  }

  changeDirection(){

  }
}

class Bean {
  constructor(x, y){
    this.x = x;
    this.y = y;
  
  }

  display(){
    fill(color(random(50, 160), 
      random(80, 220), 
      random(150, 255)));
    square(this.x, this.y, width / colsNum);
  }
}

function snakeMove() {

}
