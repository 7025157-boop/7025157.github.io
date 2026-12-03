// Image Manipulation Exercise
// Jennifer
// November 16
let chip; let race;

async function loadAssets() {
  chip = await loadImage("/assets/chip.jpg");
  hand = await loadImage("/assets/hand.jpg");
  nuit = await loadImage("/assets/nuit.jpg");
  race = await loadImage("/assets/race.jpg");
}

async function setup() {
  await loadAssets();
  createCanvas(chip.width + race.width, chip.height + nuit.height);
}

function draw() {
  background(220);
  //commentable lines to change effects
  image(chip, 0, 0);
  image(race, chip.width, 0);
  image(nuit, 0, chip.height);
  image(hand, width / 2, height / 2);

  // load pixels 
  loadPixels();

  //commentable lines to change effects
  // majorityColor();
  noGreenRightSide();
  fiveColorPosterize();
  horizontalMirror();
  

  //update pixels
  updatePixels();
}

function majorityColor() {
  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    if (r >= g && r >= b) {
      setPixelOneD(i, 255, 0, 0);
    }

    else if (g > r && g > b) {
      setPixelOneD(i, 0, 255, 0);
    }

    else if (b > g && b > r) {
      setPixelOneD(i, 0, 0, 255);
    }
  }


}

function noGreenRightSide() {
  let x = 0;
  let y = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    let r = pixels[i];
    let g = pixels[i + 1];
    let b = pixels[i + 2];

    if (x >= width - width / 4 && y < height / 2) {// restrict x to only the right half of the image
      g = 0;
    } x++;
    setPixelOneD(i, r, g, b);


    if (x >= width) { // restrict y to the top right corner
      x = 0;
      y++;
    }


  }
}


function fiveColorPosterize() { // changing colors based on each pxixel's average intensity
  for (let x = 0; x < width / 2; x++) {
    for (let y = height / 2; y < height; y++) {
      let i = (y * width + x) * 4;

      let r = pixels[i];
      let g = pixels[i + 1];
      let b = pixels[i + 2];
      let avg = getAvg(x, y);
      //set 5 colors
      if (avg > 205) {
        r = 170; g = 230; b = 220;
      }
      else if (avg > 155) {
        r = 105; g = 150; b = 210;
      }
      else if (avg > 105) {
        r = 120; g = 180; b = 60;
      }
      else if (avg > 55) {
        r = 130; g = 30; b = 130;
      }
      else if (avg > 0) {
        r = 90; g = 10; b = 50;
      }
      setPixelOneD(i, r, g, b);

    }

  }
}

function horizontalMirror() {
  for (let x = width - width / 4; x < width; x++) {
    for (let y = height / 2; y < height; y++) {
      push();
      scale(-1, 1);
      pop();
    }
  }
}


function getAvg(x, y) { //using x y position
  let index = (y * width + x) * 4;
  let r = pixels[index];
  let g = pixels[index + 1];
  let b = pixels[index + 2];
  return int((r + g + b) / 3);
}

function setPixelOneD(pos, r, g, b) {
  //pos - 1D lication of pixel's red component
  //r, g, b: new color values 0-255
  pixels[pos] = r;
  pixels[pos + 1] = g;
  pixels[pos + 2] = b;
}